import express from 'express';
import cors from 'cors';
import connectionRoutes from './routes/connectionRoutes';
import dataRoutes from './routes/dataRoutes';

const app = express();
const PORT = 4001;

// CRITICAL: Configure CORS to only accept requests from the frontend
app.use(cors({
  origin: 'http://localhost:3000'
}));

// Parse JSON bodies
app.use(express.json());

// Routes
app.use('/api/connections', connectionRoutes);
app.use('/api/data', dataRoutes);

// Health check endpoint
app.get('/health', (req, res) => {
  res.json({ status: 'ok', message: 'Nexus proxy server is running' });
});

// Start server
app.listen(PORT, () => {
  console.log(`🚀 Nexus proxy server running on http://localhost:${PORT}`);
  console.log(`📊 Ready to accept connections from http://localhost:3000`);
});
