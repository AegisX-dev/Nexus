'use client';

import { Connection } from '@/lib/types';

interface SidebarProps {
  connections: Connection[];
  activeConnectionId: string | null;
  onSelectConnection: (id: string) => void;
  onAddConnection: () => void;
}

export default function Sidebar({
  connections,
  activeConnectionId,
  onSelectConnection,
  onAddConnection,
}: SidebarProps) {
  return (
    <aside className="w-64 bg-dark-800 border-r border-dark-700 flex flex-col">
      {/* Header */}
      <div className="p-6 border-b border-dark-700">
        <h1 className="text-2xl font-bold text-accent-500">Nexus</h1>
        <p className="text-sm text-light-200 mt-1">Database Dashboard</p>
      </div>

      {/* Connections List */}
      <div className="flex-1 overflow-y-auto p-4">
        <h2 className="text-xs font-semibold text-light-200 uppercase mb-3">
          Connections
        </h2>
        <div className="space-y-2">
          {connections.map((conn) => (
            <button
              key={conn.id}
              onClick={() => onSelectConnection(conn.id)}
              className={`w-full p-3 rounded-lg text-left transition-all ${
                activeConnectionId === conn.id
                  ? 'bg-accent-500 text-dark-900 font-semibold'
                  : 'bg-dark-700 text-light-100 hover:bg-dark-600'
              }`}
            >
              <div className="font-medium truncate">{conn.name}</div>
              <div className="text-xs opacity-75 mt-1 capitalize">{conn.type}</div>
            </button>
          ))}
        </div>
      </div>

      {/* Add Connection Button */}
      <div className="p-4 border-t border-dark-700">
        <button
          onClick={onAddConnection}
          className="w-full py-3 px-4 bg-accent-500 text-dark-900 rounded-lg font-semibold hover:bg-accent-600 transition-colors"
        >
          + Add Connection
        </button>
      </div>
    </aside>
  );
}
