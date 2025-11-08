import express, { Request, Response } from 'express';
import { v4 as uuidv4 } from 'uuid';
import { Connection } from '../types';
import { readConnections, writeConnections } from '../utils/fileStore';
import { getConnectionService } from '../services/dbManager';

const router = express.Router();

// GET all connections (without credentials)
router.get('/', async (req: Request, res: Response) => {
  try {
    const connections = await readConnections();
    
    // Strip credentials before sending response
    const safeConnections = connections.map(({ id, name, type }) => ({
      id,
      name,
      type
    }));

    res.json(safeConnections);
  } catch (error) {
    console.error('Error reading connections:', error);
    res.status(500).json({ error: 'Failed to read connections' });
  }
});

// POST new connection
router.post('/', async (req: Request, res: Response) => {
  try {
    const { name, type, credentials } = req.body;

    if (!name || !type || !credentials) {
      return res.status(400).json({ error: 'Missing required fields: name, type, credentials' });
    }

    // Create new connection object with UUID
    const newConnection: Connection = {
      id: uuidv4(),
      name,
      type,
      credentials
    };

    // Test the connection before saving
    const service = getConnectionService(newConnection);
    const isValid = await service.testConnection();

    if (!isValid) {
      return res.status(400).json({ error: 'Failed to connect with provided credentials' });
    }

    // Read existing connections
    const connections = await readConnections();
    
    // Add new connection
    connections.push(newConnection);
    
    // Write back to file
    await writeConnections(connections);

    // Return connection without credentials
    res.status(201).json({
      id: newConnection.id,
      name: newConnection.name,
      type: newConnection.type
    });
  } catch (error) {
    console.error('Error adding connection:', error);
    res.status(500).json({ error: 'Failed to add connection' });
  }
});

export default router;
