'use client';

import { useState, useEffect } from 'react';
import { Connection, Schema, DataResponse } from '@/lib/types';
import { getConnections, getSchemas, getData } from '@/lib/api';
import Sidebar from '@/components/Sidebar';
import DataTable from '@/components/DataTable';
import ConnectionForm from '@/components/ConnectionForm';

export default function Home() {
  const [connections, setConnections] = useState<Connection[]>([]);
  const [schemas, setSchemas] = useState<Schema[]>([]);
  const [activeConnectionId, setActiveConnectionId] = useState<string | null>(null);
  const [activeSchemaName, setActiveSchemaName] = useState<string | null>(null);
  const [data, setData] = useState<DataResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [showConnectionForm, setShowConnectionForm] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);

  // Load connections on mount
  useEffect(() => {
    loadConnections();
  }, []);

  // Load schemas when connection is selected
  useEffect(() => {
    if (activeConnectionId) {
      loadSchemas(activeConnectionId);
      setActiveSchemaName(null);
      setData(null);
    }
  }, [activeConnectionId]);

  // Load data when schema is selected
  useEffect(() => {
    if (activeConnectionId && activeSchemaName) {
      loadData(activeConnectionId, activeSchemaName, currentPage);
    }
  }, [activeConnectionId, activeSchemaName, currentPage]);

  const loadConnections = async () => {
    try {
      const conns = await getConnections();
      setConnections(conns);
    } catch (error) {
      console.error('Error loading connections:', error);
    }
  };

  const loadSchemas = async (connectionId: string) => {
    try {
      setLoading(true);
      const fetchedSchemas = await getSchemas(connectionId);
      setSchemas(fetchedSchemas);
    } catch (error) {
      console.error('Error loading schemas:', error);
    } finally {
      setLoading(false);
    }
  };

  const loadData = async (connectionId: string, schemaName: string, page: number) => {
    try {
      setLoading(true);
      const fetchedData = await getData(connectionId, schemaName, page, 20);
      setData(fetchedData);
    } catch (error) {
      console.error('Error loading data:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleSelectConnection = (id: string) => {
    setActiveConnectionId(id);
    setCurrentPage(1);
  };

  const handleSelectSchema = (schemaName: string) => {
    setActiveSchemaName(schemaName);
    setCurrentPage(1);
  };

  const handleConnectionAdded = () => {
    setShowConnectionForm(false);
    loadConnections();
  };

  return (
    <div className="flex h-screen">
      {/* Sidebar */}
      <Sidebar
        connections={connections}
        activeConnectionId={activeConnectionId}
        onSelectConnection={handleSelectConnection}
        onAddConnection={() => setShowConnectionForm(true)}
      />

      {/* Main Content */}
      <main className="flex-1 p-6 overflow-auto">
        {showConnectionForm ? (
          <div className="max-w-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-accent-500">Add New Connection</h2>
              <button
                onClick={() => setShowConnectionForm(false)}
                className="px-4 py-2 bg-dark-700 rounded hover:bg-dark-600"
              >
                Cancel
              </button>
            </div>
            <ConnectionForm onSuccess={handleConnectionAdded} />
          </div>
        ) : activeConnectionId ? (
          <div>
            {/* Schema List */}
            {!activeSchemaName && (
              <div>
                <h2 className="text-2xl font-bold mb-6 text-accent-500">
                  Tables / Collections
                </h2>
                {loading ? (
                  <p className="text-light-200">Loading schemas...</p>
                ) : schemas.length > 0 ? (
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {schemas.map((schema) => (
                      <button
                        key={schema.name}
                        onClick={() => handleSelectSchema(schema.name)}
                        className="p-4 bg-dark-800 rounded-lg hover:bg-dark-700 text-left border border-dark-700 hover:border-accent-500 transition-colors"
                      >
                        <h3 className="font-semibold text-light-100">{schema.name}</h3>
                      </button>
                    ))}
                  </div>
                ) : (
                  <p className="text-light-200">No schemas found.</p>
                )}
              </div>
            )}

            {/* Data Table */}
            {activeSchemaName && data && (
              <div>
                <div className="flex justify-between items-center mb-6">
                  <h2 className="text-2xl font-bold text-accent-500">{activeSchemaName}</h2>
                  <button
                    onClick={() => setActiveSchemaName(null)}
                    className="px-4 py-2 bg-dark-700 rounded hover:bg-dark-600"
                  >
                    Back to Schemas
                  </button>
                </div>
                {loading ? (
                  <p className="text-light-200">Loading data...</p>
                ) : (
                  <DataTable
                    dataResponse={data}
                    onPageChange={setCurrentPage}
                  />
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center h-full text-center">
            <h1 className="text-4xl font-bold mb-4 text-accent-500">Welcome to Nexus</h1>
            <p className="text-light-200 text-lg mb-8">
              Your local-first database dashboard for MongoDB and Supabase
            </p>
            {connections.length === 0 && (
              <button
                onClick={() => setShowConnectionForm(true)}
                className="px-6 py-3 bg-accent-500 text-dark-900 rounded-lg font-semibold hover:bg-accent-600"
              >
                Add Your First Connection
              </button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}

