import React from 'react';
import { Client } from '../types';

interface ClientManagerProps {
  clients: Client[];
  onEdit: (client: Client) => void;
  onDelete: (id: string) => void;
}

const ClientManager: React.FC<ClientManagerProps> = ({ clients, onEdit, onDelete }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm">
      <ul className="divide-y divide-gray-100">
        {clients.length === 0 ? (
          <li className="px-4 py-12 text-center text-gray-500">No clients found.</li>
        ) : (
          clients.map(client => (
            <li key={client.id} className="px-4 py-4 flex justify-between items-center">
              <div className="flex-1 min-w-0 space-y-1">
                <p className="font-semibold text-gray-900 truncate">{client.name}</p>
                <p className="text-sm text-gray-500">{client.email}</p>
                <p className="text-sm text-gray-500">{client.address}</p>
                <p className="text-sm text-gray-500">{client.contactNumber}</p>
              </div>
              <div className="flex items-center space-x-4 ml-4">
                <button onClick={() => onEdit(client)} className="text-primary-600 text-sm font-semibold hover:text-primary-800">Edit</button>
                <button onClick={() => onDelete(client.id)} className="text-red-500 text-sm font-semibold hover:text-red-700">Delete</button>
              </div>
            </li>
          ))
        )}
      </ul>
    </div>
  );
};

export default ClientManager;