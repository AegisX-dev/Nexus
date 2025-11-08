import { Connection, Schema, DataResponse } from './types';

const API_BASE_URL = 'http://localhost:4001';

export async function getConnections(): Promise<Connection[]> {
  const response = await fetch(`${API_BASE_URL}/api/connections`);
  if (!response.ok) {
    throw new Error('Failed to fetch connections');
  }
  return response.json();
}

export async function addConnection(connectionData: any): Promise<Response> {
  const response = await fetch(`${API_BASE_URL}/api/connections`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(connectionData),
  });
  return response;
}

export async function getSchemas(connectionId: string): Promise<Schema[]> {
  const response = await fetch(`${API_BASE_URL}/api/data/${connectionId}/schemas`);
  if (!response.ok) {
    throw new Error('Failed to fetch schemas');
  }
  const data = await response.json();
  return data.schemas;
}

export async function getData(
  connectionId: string,
  schemaName: string,
  page: number,
  limit: number
): Promise<DataResponse> {
  const response = await fetch(
    `${API_BASE_URL}/api/data/${connectionId}/schemas/${schemaName}/data?page=${page}&limit=${limit}`
  );
  if (!response.ok) {
    throw new Error('Failed to fetch data');
  }
  const data = await response.json();
  return {
    data: data.data,
    total: data.pagination.total,
    page: data.pagination.page,
    limit: data.pagination.limit,
  };
}
