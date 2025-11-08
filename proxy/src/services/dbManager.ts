import { Connection, IDatabaseService } from '../types';
import { MongoService } from './mongoService';
import { SupabaseService } from './supabaseService';

export function getConnectionService(connection: Connection): IDatabaseService {
  switch (connection.type) {
    case 'mongodb':
      return new MongoService(connection.credentials as any);
    case 'supabase':
      return new SupabaseService(connection.credentials as any);
    default:
      throw new Error(`Unsupported database type: ${connection.type}`);
  }
}
