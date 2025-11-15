import React from 'react';
import { Invoice, CompanyDetails } from '../types';

interface InvoiceViewProps {
  invoice: Invoice;
  companyDetails: CompanyDetails;
}

const InvoiceView = React.forwardRef<HTMLDivElement, InvoiceViewProps>(({ invoice, companyDetails }, ref) => {
    const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'NPR' }).format(amount);
    const quantityInKg = (grams: number) => (grams / 1000).toFixed(2);

    return (
        <div ref={ref} className="bg-white p-12" style={{ width: '800px', fontFamily: 'sans-serif' }}>
            {/* Header */}
            <div className="flex justify-between items-start mb-10">
                <div>
                    <h1 className="text-4xl font-bold text-gray-800">INVOICE</h1>
                    <p className="text-gray-500">Invoice #: {invoice.id}</p>
                    <p className="text-gray-500">Date: {invoice.issueDate}</p>
                </div>
                <div className="text-right">
                    <h2 className="text-2xl font-semibold text-gray-700">{companyDetails.name}</h2>
                    <p className="text-gray-500">{companyDetails.address}</p>
                    <p className="text-gray-500">{companyDetails.email}</p>
                </div>
            </div>

            {/* Client Info */}
            <div className="mb-10">
                <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-2">Bill To</h3>
                <p className="font-bold text-gray-800">{invoice.client.name}</p>
                <p className="text-gray-600">{invoice.client.address}</p>
                <p className="text-gray-600">{invoice.client.email}</p>
                <p className="text-gray-600">{invoice.client.contactNumber}</p>
            </div>

            {/* Items Table */}
            <table className="w-full text-left mb-10">
                <thead>
                    <tr className="bg-gray-100 border-b border-gray-300">
                        <th className="p-3 text-sm font-semibold text-gray-600 uppercase">Description</th>
                        <th className="p-3 text-sm font-semibold text-gray-600 uppercase text-right">Quantity (kg)</th>
                        <th className="p-3 text-sm font-semibold text-gray-600 uppercase text-right">Rate (/kg)</th>
                        <th className="p-3 text-sm font-semibold text-gray-600 uppercase text-right">Amount</th>
                    </tr>
                </thead>
                <tbody>
                    {invoice.items.map(item => (
                        <tr key={item.id} className="border-b border-gray-200">
                        <td className="p-3">{item.description}</td>
                        <td className="p-3 text-right">{quantityInKg(item.quantityInGrams)}</td>
                        <td className="p-3 text-right">{formatCurrency(item.pricePerKg)}</td>
                        <td className="p-3 text-right">{formatCurrency(item.quantityInGrams / 1000 * item.pricePerKg)}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {/* Total */}
            <div className="flex justify-end">
                <div className="w-1/3">
                    <div className="flex justify-between items-center bg-gray-100 p-4 rounded-lg">
                        <span className="text-lg font-semibold text-gray-800 uppercase">Total</span>
                        <span className="text-2xl font-bold text-gray-900">{formatCurrency(invoice.total)}</span>
                    </div>
                </div>
            </div>
            <div className="text-center text-gray-400 text-sm mt-12">
                <p>Thank you for your business!</p>
            </div>
        </div>
    );
});

export default InvoiceView;