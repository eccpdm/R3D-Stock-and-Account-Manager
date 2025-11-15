
import React, { useState, useEffect } from 'react';
import { Invoice, Client, Product, InvoiceItem } from '../types';

interface InvoiceFormProps {
  onClose: () => void;
  // FIX: Correctly type the onSave prop to accept items without an id.
  onSave: (invoice: { clientId: string; issueDate: string; dueDate: string; items: Omit<InvoiceItem, 'id'>[] }) => void;
  initialData?: Invoice | null;
  clients: Client[];
  products: Product[];
}

const InvoiceForm: React.FC<InvoiceFormProps> = ({ onClose, onSave, initialData, clients, products }) => {
  const [clientId, setClientId] = useState<string>('');
  const [issueDate, setIssueDate] = useState(new Date().toISOString().split('T')[0]);
  const [dueDate, setDueDate] = useState('');
  // FIX: Correctly type the items state. Each item is an InvoiceItem without an 'id'.
  const [items, setItems] = useState<Omit<InvoiceItem, 'id'>[]>([]);

  useEffect(() => {
    if (initialData) {
      setClientId(initialData.client.id);
      setIssueDate(initialData.issueDate);
      setDueDate(initialData.dueDate);
      setItems(initialData.items.map(({ id, ...rest }) => rest));
    } else {
      resetForm();
    }
  }, [initialData]);

  const resetForm = () => {
    setClientId('');
    setIssueDate(new Date().toISOString().split('T')[0]);
    setDueDate('');
    setItems([]);
  };

  const handleAddItem = () => {
    // FIX: Add a valid item object that matches the new state type.
    setItems([...items, { productId: '', description: '', quantityInGrams: 0, pricePerKg: 0 }]);
  };

  // FIX: Correctly type the 'field' parameter to be a key of the form item type.
  const handleItemChange = (index: number, field: keyof Omit<InvoiceItem, 'id'>, value: string | number) => {
    const newItems = [...items];
    const item = { ...newItems[index] };

    // FIX: This logic now works because `item` is correctly typed and has a `productId`.
    if (field === 'productId' && typeof value === 'string') {
        const product = products.find(p => p.id === value);
        if (product) {
            item.productId = value;
            item.description = product.name;
            item.pricePerKg = product.sellingPrice;
        }
    } else if (field === 'quantityInGrams' || field === 'pricePerKg') {
        (item as any)[field] = parseFloat(value as string) || 0;
    } else if (field === 'description') {
        (item as any)[field] = value as string;
    }

    newItems[index] = item;
    setItems(newItems);
  };
  
  const handleRemoveItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index));
  };
  
  const calculateTotal = () => {
    return items.reduce((sum, item) => sum + (item.quantityInGrams / 1000) * item.pricePerKg, 0);
  };

  // FIX: Simplify the onSave call, as the `items` state now has the correct shape.
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (clientId && items.length > 0) {
      onSave({
        clientId,
        issueDate,
        dueDate,
        items
      });
      onClose();
    }
  };

  const formInputStyle = "w-full bg-gray-50 border border-gray-200 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary";

  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex justify-center items-center md:items-start p-0 md:p-4" onClick={onClose}>
      <div className="bg-white w-full h-full md:rounded-2xl md:shadow-2xl md:max-w-3xl md:h-[90vh] flex flex-col" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit} className="flex flex-col h-full">
            <div className="p-4 border-b flex justify-between items-center" style={{paddingTop: 'calc(env(safe-area-inset-top) + 1rem)'}}>
              <h2 className="text-lg font-semibold">{initialData ? 'Edit Invoice' : 'New Invoice'}</h2>
              <button type="button" onClick={onClose} className="text-primary-600 font-semibold text-sm">Cancel</button>
            </div>
            <div className="p-6 space-y-6 overflow-y-auto scroll-touch">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                        <label htmlFor="client" className="block text-sm font-medium text-gray-700 mb-1">Client</label>
                        <select id="client" value={clientId} onChange={e => setClientId(e.target.value)} className={formInputStyle} required>
                            <option value="" disabled>Select a client</option>
                            {clients.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="issueDate" className="block text-sm font-medium text-gray-700 mb-1">Issue Date</label>
                        <input type="date" id="issueDate" value={issueDate} onChange={e => setIssueDate(e.target.value)} className={formInputStyle} required/>
                    </div>
                    <div>
                        <label htmlFor="dueDate" className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                        <input type="date" id="dueDate" value={dueDate} onChange={e => setDueDate(e.target.value)} className={formInputStyle} />
                    </div>
                </div>

                <div className="space-y-3">
                    <h3 className="text-md font-semibold text-gray-800 border-b pb-2">Items</h3>
                    {items.map((item, index) => (
                        <div key={index} className="grid grid-cols-12 gap-2 items-center">
                             <div className="col-span-4">
                                {/* FIX: `item.productId` is now accessible due to correct state typing. */}
                                <select value={item.productId} onChange={e => handleItemChange(index, 'productId', e.target.value)} className={formInputStyle}>
                                    <option value="" disabled>Select a product</option>
                                    {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
                                </select>
                            </div>
                            <div className="col-span-3">
                                <input type="number" placeholder="Qty (g)" value={item.quantityInGrams} onChange={e => handleItemChange(index, 'quantityInGrams', e.target.value)} className={formInputStyle} min="0" />
                            </div>
                            <div className="col-span-3">
                                {/* FIX: Correct typo from `formInputstyle` to `formInputStyle`. */}
                                <input type="number" placeholder="Price/kg" value={item.pricePerKg} onChange={e => handleItemChange(index, 'pricePerKg', e.target.value)} className={formInputStyle} min="0" />
                            </div>
                            <div className="col-span-1">
                                <p className="text-sm text-gray-700 text-right font-medium">
                                    {new Intl.NumberFormat('en-IN').format((item.quantityInGrams / 1000) * item.pricePerKg)}
                                </p>
                            </div>
                            <div className="col-span-1 text-right">
                                <button type="button" onClick={() => handleRemoveItem(index)} className="text-red-500 hover:text-red-700 text-2xl leading-none">&times;</button>
                            </div>
                        </div>
                    ))}
                    <button type="button" onClick={handleAddItem} className="text-sm font-semibold text-primary-600 hover:text-primary-800">+ Add Item</button>
                </div>
                
                <div className="flex justify-end pt-4">
                    <div className="w-full md:w-1/3 space-y-2">
                        <div className="flex justify-between items-center">
                            <span className="text-md font-semibold text-gray-600">Total</span>
                            <span className="text-xl font-bold text-gray-800">
                                {new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'NPR' }).format(calculateTotal())}
                            </span>
                        </div>
                    </div>
                </div>
            </div>
            <div className="px-6 mt-auto" style={{paddingBottom: 'calc(env(safe-area-inset-bottom) + 1rem)'}}>
                <button type="submit" className="w-full bg-primary text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
                    {initialData ? 'Update Invoice' : 'Save Invoice'}
                </button>
            </div>
        </form>
      </div>
    </div>
  );
};

export default InvoiceForm;
