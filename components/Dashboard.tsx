import React from 'react';
import { Invoice } from '../types';
import InvoiceList from './InvoiceList';

interface DashboardProps {
  invoices: Invoice[];
  onCreateInvoice: () => void;
  onEditInvoice: (invoice: Invoice) => void;
  onDownloadInvoice: (invoice: Invoice) => void;
}

interface StatCardProps {
  title: string;
  value: string;
  icon: React.ReactNode;
}

const StatCard: React.FC<StatCardProps> = ({ title, value, icon }) => (
    <div className="bg-white p-4 rounded-xl flex items-center space-x-4">
        <div className="bg-primary-100 text-primary-600 rounded-lg p-3">
            {icon}
        </div>
        <div>
            <p className="text-sm text-gray-500">{title}</p>
            <p className="text-2xl font-bold text-gray-800">{value}</p>
        </div>
    </div>
);


const Dashboard: React.FC<DashboardProps> = ({ invoices, onEditInvoice, onDownloadInvoice }) => {
  const totalInvoiced = invoices.reduce((sum, inv) => sum + inv.total, 0);
  const totalInvoicesCount = invoices.length;

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'NPR' }).format(amount);
  };

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <StatCard 
            title="Total Invoiced" 
            value={formatCurrency(totalInvoiced)}
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="12" y1="1" x2="12" y2="23"></line><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"></path></svg>}
        />
        <StatCard 
            title="Total Invoices" 
            value={String(totalInvoicesCount)}
            icon={<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"></path><polyline points="14 2 14 8 20 8"></polyline><line x1="16" y1="13" x2="8" y2="13"></line></svg>}
        />
      </div>

      <div className="space-y-3">
        <h2 className="text-xl font-bold text-gray-900 px-1">Recent Invoices</h2>
        <InvoiceList invoices={invoices.slice(0, 5)} onEdit={onEditInvoice} onDownload={onDownloadInvoice} showHeader={false} />
      </div>

    </div>
  );
};

export default Dashboard;