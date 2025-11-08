export type DatabaseType = 'mongodb' | 'supabase';

export interface MongoCredentials {
  connectionString: string;
}

export interface SupabaseCredentials {
  apiUrl: string;
  anonKey: string;
}

export type ConnectionCredentials = MongoCredentials | SupabaseCredentials;

export interface Connection {
  id: string;
  name: string;
  type: DatabaseType;
  credentials: ConnectionCredentials;
}

export interface IDatabaseService {
  getSchemas(): Promise<{ name: string }[]>;
  getData(schemaName: string, page: number, limit: number): Promise<{ data: any[], total: number }>;
  testConnection(): Promise<boolean>;
}
