'use client';

import { useState } from 'react';
import { addConnection } from '@/lib/api';

interface ConnectionFormProps {
  onSuccess: () => void;
}

export default function ConnectionForm({ onSuccess }: ConnectionFormProps) {
  const [name, setName] = useState('');
  const [type, setType] = useState<'mongodb' | 'supabase'>('mongodb');
  const [connectionString, setConnectionString] = useState('');
  const [apiUrl, setApiUrl] = useState('');
  const [anonKey, setAnonKey] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    try {
      const credentials =
        type === 'mongodb'
          ? { connectionString }
          : { apiUrl, anonKey };

      const response = await addConnection({
        name,
        type,
        credentials,
      });

      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.error || 'Failed to add connection');
      }

      onSuccess();
    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="bg-dark-800 p-6 rounded-lg border border-dark-700">
      {error && (
        <div className="mb-4 p-4 bg-red-900 bg-opacity-20 border border-red-500 rounded text-red-400">
          {error}
        </div>
      )}

      {/* Connection Name */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-light-100 mb-2">
          Connection Name
        </label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
          className="w-full px-4 py-2 bg-dark-700 border border-dark-700 rounded text-light-100 focus:outline-none focus:border-accent-500"
          placeholder="e.g., My Production DB"
          required
        />
      </div>

      {/* Database Type */}
      <div className="mb-4">
        <label className="block text-sm font-medium text-light-100 mb-2">
          Database Type
        </label>
        <select
          value={type}
          onChange={(e) => setType(e.target.value as 'mongodb' | 'supabase')}
          className="w-full px-4 py-2 bg-dark-700 border border-dark-700 rounded text-light-100 focus:outline-none focus:border-accent-500"
        >
          <option value="mongodb">MongoDB</option>
          <option value="supabase">Supabase (PostgreSQL)</option>
        </select>
      </div>

      {/* Conditional Fields */}
      {type === 'mongodb' ? (
        <div className="mb-4">
          <label className="block text-sm font-medium text-light-100 mb-2">
            Connection String
          </label>
          <input
            type="text"
            value={connectionString}
            onChange={(e) => setConnectionString(e.target.value)}
            className="w-full px-4 py-2 bg-dark-700 border border-dark-700 rounded text-light-100 focus:outline-none focus:border-accent-500"
            placeholder="mongodb+srv://..."
            required
          />
          <p className="text-xs text-light-200 mt-1">
            MongoDB connection string (including credentials)
          </p>
        </div>
      ) : (
        <>
          <div className="mb-4">
            <label className="block text-sm font-medium text-light-100 mb-2">
              API URL
            </label>
            <input
              type="url"
              value={apiUrl}
              onChange={(e) => setApiUrl(e.target.value)}
              className="w-full px-4 py-2 bg-dark-700 border border-dark-700 rounded text-light-100 focus:outline-none focus:border-accent-500"
              placeholder="https://your-project.supabase.co"
              required
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium text-light-100 mb-2">
              Anon Key
            </label>
            <input
              type="text"
              value={anonKey}
              onChange={(e) => setAnonKey(e.target.value)}
              className="w-full px-4 py-2 bg-dark-700 border border-dark-700 rounded text-light-100 focus:outline-none focus:border-accent-500"
              placeholder="Your Supabase anon/public key"
              required
            />
          </div>
        </>
      )}

      {/* Submit Button */}
      <button
        type="submit"
        disabled={loading}
        className={`w-full py-3 px-4 rounded font-semibold transition-colors ${
          loading
            ? 'bg-dark-600 text-light-200 cursor-not-allowed'
            : 'bg-accent-500 text-dark-900 hover:bg-accent-600'
        }`}
      >
        {loading ? 'Testing Connection...' : 'Add Connection'}
      </button>
    </form>
  );
}
