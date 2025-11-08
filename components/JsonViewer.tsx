'use client';

interface JsonViewerProps {
  jsonData: any;
  onClose: () => void;
}

export default function JsonViewer({ jsonData, onClose }: JsonViewerProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-dark-800 rounded-lg max-w-4xl w-full max-h-[80vh] flex flex-col">
        {/* Header */}
        <div className="flex justify-between items-center p-6 border-b border-dark-700">
          <h3 className="text-xl font-bold text-accent-500">JSON Data</h3>
          <button
            onClick={onClose}
            className="text-light-100 hover:text-accent-500 text-2xl"
          >
            ×
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-auto p-6">
          <pre className="text-light-100 text-sm bg-dark-900 p-4 rounded border border-dark-700 overflow-auto">
            {JSON.stringify(jsonData, null, 2)}
          </pre>
        </div>

        {/* Footer */}
        <div className="p-6 border-t border-dark-700">
          <button
            onClick={onClose}
            className="px-6 py-2 bg-accent-500 text-dark-900 rounded font-semibold hover:bg-accent-600"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
