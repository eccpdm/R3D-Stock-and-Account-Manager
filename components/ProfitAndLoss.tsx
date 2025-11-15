import React from 'react';
import { Invoice } from '../types';

interface ProfitAndLossProps {
  invoices: Invoice[];
}

const ProfitAndLoss: React.FC<ProfitAndLossProps> = ({ invoices }) => {
  const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'NPR' }).format(amount);

  const calculateMetrics = () => {
    let totalRevenue = 0;
    let totalCostOfGoods = 0;

    invoices.forEach(invoice => {
      totalRevenue += invoice.total;
      invoice.items.forEach(item => {
        const cost = (item.quantityInGrams / 1000) * (item.purchasePricePerKg || 0);
        totalCostOfGoods += cost;
      });
    });
    
    const grossProfit = totalRevenue - totalCostOfGoods;
    const profitMargin = totalRevenue > 0 ? (grossProfit / totalRevenue) * 100 : 0;

    return { totalRevenue, totalCostOfGoods, grossProfit, profitMargin };
  };

  const { totalRevenue, totalCostOfGoods, grossProfit, profitMargin } = calculateMetrics();

  return (
    <div className="bg-white rounded-xl shadow-sm p-6 space-y-6">
        <h2 className="text-xl font-bold text-gray-900">Profit & Loss Summary</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-800">{formatCurrency(totalRevenue)}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Total Cost of Goods Sold (COGS)</p>
                <p className="text-2xl font-bold text-gray-800">{formatCurrency(totalCostOfGoods)}</p>
            </div>
            <div className="p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-500">Gross Profit</p>
                <p className={`text-2xl font-bold ${grossProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                    {formatCurrency(grossProfit)}
                </p>
                <p className={`text-sm font-medium ${grossProfit >= 0 ? 'text-green-500' : 'text-red-500'}`}>
                    {profitMargin.toFixed(2)}% Margin
                </p>
            </div>
        </div>
        <div>
            <h3 className="text-lg font-semibold text-gray-800 mb-3">Invoice Breakdown</h3>
            {invoices.length > 0 ? (
                 <ul className="divide-y divide-gray-100 max-h-96 overflow-y-auto border rounded-lg">
                 {invoices.map(invoice => {
                     const invoiceRevenue = invoice.total;
                     const invoiceCost = invoice.items.reduce((sum, item) => {
                         return sum + ((item.quantityInGrams / 1000) * (item.purchasePricePerKg || 0));
                     }, 0);
                     const invoiceProfit = invoiceRevenue - invoiceCost;
                     
                     return (
                         <li key={invoice.id} className="py-3 px-4 flex justify-between items-center hover:bg-gray-50">
                             <div>
                                 <p className="font-semibold text-gray-800">{invoice.client.name}</p>
                                 <p className="text-sm text-gray-500">ID: {invoice.id.substring(0,8)}... - {invoice.issueDate}</p>
                             </div>
                             <div className="text-right">
                                 <p className={`font-semibold ${invoiceProfit >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                                     {formatCurrency(invoiceProfit)}
                                 </p>
                                 <p className="text-sm text-gray-500">Revenue: {formatCurrency(invoiceRevenue)}</p>
                             </div>
                         </li>
                     )
                 })}
             </ul>
            ): (
                <div className="text-center py-12 text-gray-500">
                    <p>No invoices to analyze.</p>
                </div>
            )}
           
        </div>
    </div>
  );
};

export default ProfitAndLoss;
