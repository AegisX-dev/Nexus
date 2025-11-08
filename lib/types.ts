export type DatabaseType = 'mongodb' | 'supabase';

export interface Connection {
  id: string;
  name: string;
  type: DatabaseType;
}

export interface Schema {
  name: string;
}

export interface DataResponse {
  data: any[];
  total: number;
  page: number;
  limit: number;
}
