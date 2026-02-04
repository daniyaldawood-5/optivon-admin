import React from 'react';

const STATUS_OPTIONS = ['new', 'in progress', 'done', 'rejected'];

export function BookingTable({ data, type, onStatusChange, onDelete, updating }: { data: any[]; type: string; onStatusChange: (id: string, status: string) => void; onDelete: (id: string) => void; updating: boolean }) {
  return (
    <div className="overflow-x-auto rounded-lg shadow-lg bg-white dark:bg-gray-800">
      <table className="min-w-full">
        <thead className="bg-gray-50 dark:bg-gray-700">
          <tr>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Name</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Contact</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Service</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Status</th>
            <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Created At</th>
            {type === 'meetings' && <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Details</th>}
            <th className="px-6 py-3 text-right text-xs font-medium text-gray-500 dark:text-gray-300 uppercase tracking-wider">Actions</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
          {data.map((b) => (
            <tr key={b._id} className="hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors">
              <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-white">{b.name}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">
                <div>{b.email}</div>
                {b.phone && <div>{b.phone}</div>}
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{b.service}</td>
              <td className="px-6 py-4 whitespace-nowrap text-sm">
                <select
                  value={b.status}
                  onChange={(e) => onStatusChange(b._id, e.target.value)}
                  className="rounded-md border-gray-300 shadow-sm focus:border-indigo-300 focus:ring focus:ring-indigo-200 focus:ring-opacity-50 dark:bg-gray-700 dark:border-gray-600 dark:text-white"
                  disabled={updating}
                >
                  {STATUS_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt.charAt(0).toUpperCase() + opt.slice(1)}
                    </option>
                  ))}
                </select>
              </td>
              <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-500 dark:text-gray-300">{b.createdAt ? new Date(b.createdAt).toLocaleDateString() : ''}</td>
              {type === 'meetings' && (
                <td className="px-6 py-4 text-sm text-gray-500 dark:text-gray-300">
                  {b.bookingDate && <div className="whitespace-nowrap font-semibold">{new Date(b.bookingDate).toLocaleDateString()}</div>}
                  <div className="min-w-[200px] max-w-xs truncate" title={b.message}>{b.message}</div>
                </td>
              )}
              <td className="px-6 py-4 whitespace-nowrap text-right text-sm font-medium">
                <button onClick={() => onDelete(b._id)} className="text-red-600 hover:text-red-900 dark:text-red-400 dark:hover:text-red-200">
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}