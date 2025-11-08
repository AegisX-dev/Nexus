import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { SupabaseCredentials, IDatabaseService } from '../types';

export class SupabaseService implements IDatabaseService {
  private client: SupabaseClient;
  private apiUrl: string;
  private anonKey: string;

  constructor(credentials: SupabaseCredentials) {
    this.apiUrl = credentials.apiUrl;
    this.anonKey = credentials.anonKey;
    this.client = createClient(credentials.apiUrl, credentials.anonKey);
  }

  async testConnection(): Promise<boolean> {
    try {
      // Use the REST API to check if we can access the API
      const response = await fetch(`${this.apiUrl}/rest/v1/`, {
        method: 'GET',
        headers: {
          'apikey': this.anonKey,
          'Authorization': `Bearer ${this.anonKey}`
        }
      });
      
      // A 200 response or even 404 means the API is accessible
      // 401/403 would indicate authentication issues
      return response.status !== 401 && response.status !== 403;
    } catch (error) {
      console.error('Supabase connection test failed:', error);
      return false;
    }
  }

  async getSchemas(): Promise<{ name: string }[]> {
    try {
      // Use the PostgREST introspection endpoint to get available tables
      const response = await fetch(`${this.apiUrl}/rest/v1/`, {
        method: 'GET',
        headers: {
          'apikey': this.anonKey,
          'Authorization': `Bearer ${this.anonKey}`,
          'Accept': 'application/openapi+json'
        }
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch schemas: ${response.status} ${response.statusText}`);
      }

      const openApiSpec = await response.json() as any;
      
      // Extract table names from the OpenAPI specification
      const tables: { name: string }[] = [];
      
      if (openApiSpec.paths) {
        for (const path in openApiSpec.paths) {
          // Paths are in format "/{table_name}"
          const match = path.match(/^\/([^/]+)$/);
          if (match && match[1]) {
            const tableName = match[1];
            // Filter out RPC functions and only include actual tables
            if (!tableName.startsWith('rpc/') && tableName !== '') {
              tables.push({ name: tableName });
            }
          }
        }
      }

      // Remove duplicates and sort
      const uniqueTables = Array.from(new Set(tables.map(t => t.name)))
        .sort()
        .map(name => ({ name }));

      return uniqueTables;
    } catch (error) {
      console.error('Error fetching Supabase schemas:', error);
      throw error;
    }
  }

  async getData(schemaName: string, page: number, limit: number): Promise<{ data: any[], total: number }> {
    try {
      const from = (page - 1) * limit;
      const to = from + limit - 1;

      const { data, error, count } = await this.client
        .from(schemaName)
        .select('*', { count: 'exact' })
        .range(from, to);

      if (error) {
        console.error('Error fetching Supabase data:', error);
        throw error;
      }

      return {
        data: data || [],
        total: count || 0
      };
    } catch (error) {
      console.error('Error fetching Supabase data:', error);
      throw error;
    }
  }
}
