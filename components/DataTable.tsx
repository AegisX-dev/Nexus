'use client';

import { useState } from 'react';
import { DataResponse } from '@/lib/types';
import JsonViewer from './JsonViewer';

interface DataTableProps {
  dataResponse: DataResponse;
  onPageChange: (page: number) => void;
}

export default function DataTable({ dataResponse, onPageChange }: DataTableProps) {
  const [selectedJson, setSelectedJson] = useState<any | null>(null);

  const { data, total, page, limit } = dataResponse;

  // Calculate pagination
  const totalPages = Math.ceil(total / limit);
  const hasNext = page < totalPages;
  const hasPrev = page > 1;

  // Get column names from first row
  const columns = data.length > 0 ? Object.keys(data[0]) : [];

  return (
    <div>
      {/* Table */}
      <div className="overflow-x-auto bg-dark-800 rounded-lg border border-dark-700">
        <table className="w-full">
          <thead className="bg-dark-700">
            <tr>
              {columns.map((col) => (
                <th
                  key={col}
                  className="px-6 py-3 text-left text-xs font-semibold text-light-100 uppercase tracking-wider"
                >
                  {col}
                </th>
              ))}
              <th className="px-6 py-3 text-right text-xs font-semibold text-light-100 uppercase tracking-wider">
                Actions
              </th>
            </tr>
          </thead>
          <tbody className="divide-y divide-dark-700">
            {data.map((row, idx) => (
              <tr key={idx} className="hover:bg-dark-700 transition-colors">
                {columns.map((col) => (
                  <td key={col} className="px-6 py-4 text-sm text-light-100">
                    <div className="max-w-xs truncate">
                      {typeof row[col] === 'object'
                        ? JSON.stringify(row[col])
                        : String(row[col] ?? '')}
                    </div>
                  </td>
                ))}
                <td className="px-6 py-4 text-right">
                  <button
                    onClick={() => setSelectedJson(row)}
                    className="text-accent-500 hover:text-accent-600 font-medium text-sm"
                  >
                    View JSON
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Pagination */}
      <div className="flex items-center justify-between mt-4">
        <div className="text-sm text-light-200">
          Showing {(page - 1) * limit + 1} to {Math.min(page * limit, total)} of {total} entries
        </div>
        <div className="flex gap-2">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={!hasPrev}
            className={`px-4 py-2 rounded ${
              hasPrev
                ? 'bg-accent-500 text-dark-900 hover:bg-accent-600'
                : 'bg-dark-700 text-light-200 cursor-not-allowed opacity-50'
            }`}
          >
            Previous
          </button>
          <div className="px-4 py-2 bg-dark-700 rounded text-light-100">
            Page {page} of {totalPages}
          </div>
          <button
            onClick={() => onPageChange(page + 1)}
            disabled={!hasNext}
            className={`px-4 py-2 rounded ${
              hasNext
                ? 'bg-accent-500 text-dark-900 hover:bg-accent-600'
                : 'bg-dark-700 text-light-200 cursor-not-allowed opacity-50'
            }`}
          >
            Next
          </button>
        </div>
      </div>

      {/* JSON Viewer Modal */}
      {selectedJson && (
        <JsonViewer jsonData={selectedJson} onClose={() => setSelectedJson(null)} />
      )}
    </div>
  );
}
