import fs from 'fs/promises';
import path from 'path';
import { Connection } from '../types';

const CONNECTIONS_FILE = path.join(__dirname, '../../connections.json');

export async function readConnections(): Promise<Connection[]> {
  try {
    const data = await fs.readFile(CONNECTIONS_FILE, 'utf-8');
    return JSON.parse(data);
  } catch (error) {
    // If file doesn't exist or is empty, return empty array
    return [];
  }
}

export async function writeConnections(connections: Connection[]): Promise<void> {
  await fs.writeFile(CONNECTIONS_FILE, JSON.stringify(connections, null, 2), 'utf-8');
}
