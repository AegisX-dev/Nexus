# Nexus Proxy Server

This is the local proxy server for the Nexus database dashboard. It handles all database connections and serves as the backend API for the frontend.

## Setup

1. Install dependencies:

```bash
npm install
```

2. Start the development server:

```bash
npm run dev
```

The server will run on `http://localhost:4001`.

## Configuration

Database connections are stored in `connections.json` (automatically created). This file is gitignored for security.

## API Endpoints

### Connections

- `GET /api/connections` - List all connections (without credentials)
- `POST /api/connections` - Add a new connection

### Data

- `GET /api/data/:id/schemas` - Get schemas for a connection
- `GET /api/data/:id/schemas/:schemaName/data` - Get paginated data from a schema

## Environment

The proxy accepts requests only from `http://localhost:3000` (configured via CORS).
