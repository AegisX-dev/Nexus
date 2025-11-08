import express, { Request, Response } from 'express';
import { readConnections } from '../utils/fileStore';
import { getConnectionService } from '../services/dbManager';

const router = express.Router();

// GET schemas for a specific connection
router.get('/:id/schemas', async (req: Request, res: Response) => {
  try {
    const { id } = req.params;
    
    // Find the connection
    const connections = await readConnections();
    const connection = connections.find(conn => conn.id === id);

    if (!connection) {
      return res.status(404).json({ error: 'Connection not found' });
    }

    // Get the appropriate service and fetch schemas
    const service = getConnectionService(connection);
    const schemas = await service.getSchemas();

    res.json({ schemas });
  } catch (error) {
    console.error('Error fetching schemas:', error);
    res.status(500).json({ error: 'Failed to fetch schemas' });
  }
});

// GET data from a specific schema
router.get('/:id/schemas/:schemaName/data', async (req: Request, res: Response) => {
  try {
    const { id, schemaName } = req.params;
    const page = parseInt(req.query.page as string) || 1;
    const limit = parseInt(req.query.limit as string) || 20;

    // Find the connection
    const connections = await readConnections();
    const connection = connections.find(conn => conn.id === id);

    if (!connection) {
      return res.status(404).json({ error: 'Connection not found' });
    }

    // Get the appropriate service and fetch data
    const service = getConnectionService(connection);
    const result = await service.getData(schemaName, page, limit);

    res.json({
      name: schemaName,
      data: result.data,
      pagination: {
        total: result.total,
        page,
        limit
      }
    });
  } catch (error) {
    console.error('Error fetching data:', error);
    res.status(500).json({ error: 'Failed to fetch data' });
  }
});

export default router;
