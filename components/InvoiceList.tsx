import React from 'react';
import { Invoice } from '../types';

interface InvoiceListProps {
  invoices: Invoice[];
  onEdit?: (invoice: Invoice) => void;
  onDelete?: (id: string) => void;
  onDownload?: (invoice: Invoice) => void;
  showHeader?: boolean;
}

const InvoiceList: React.FC<InvoiceListProps> = ({ invoices, onEdit, onDelete, onDownload, showHeader = true }) => {
  const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'NPR' }).format(amount);

  return (
    <div className="space-y-4">
      <div className="bg-white rounded-xl shadow-sm">
        <ul className="divide-y divide-gray-100">
            {invoices.length === 0 ? (
              <li className="px-4 py-12 text-center text-gray-500">No invoices found.</li>
            ) : invoices.map((invoice) => (
                <li key={invoice.id} className="px-4 py-3 flex justify-between items-center hover:bg-gray-50">
                    <div className="flex-1 min-w-0">
                        <p className="font-semibold text-gray-900 truncate">{invoice.client.name}</p>
                        <p className="text-sm text-gray-500">Issued: {invoice.issueDate}</p>
                    </div>
                    <div className="text-right mx-4">
                        <p className="font-medium text-gray-800">{formatCurrency(invoice.total)}</p>
                    </div>
                    {(onEdit || onDownload || onDelete) && (
                        <div className="flex items-center space-x-3">
                            {onEdit && <button onClick={() => onEdit(invoice)} className="text-primary-600 text-sm font-semibold hover:text-primary-800">Edit</button>}
                            {onDownload && <button onClick={() => onDownload(invoice)} className="text-green-600 text-sm font-semibold hover:text-green-800">JPG</button>}
                            {onDelete && <button onClick={() => onDelete(invoice.id)} className="text-red-500 text-sm font-semibold hover:text-red-700">Delete</button>}
                        </div>
                    )}
                </li>
            ))}
        </ul>
      </div>
    </div>
  );
};

export default InvoiceList;