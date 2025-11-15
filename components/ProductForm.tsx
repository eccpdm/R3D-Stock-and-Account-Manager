import React, { useState, useEffect } from 'react';
import { Product } from '../types';

interface ProductFormProps {
  onClose: () => void;
  onSave: (product: Omit<Product, 'id'>) => void;
  initialData?: Product | null;
}

const ProductForm: React.FC<ProductFormProps> = ({ onClose, onSave, initialData }) => {
  const [name, setName] = useState('');
  const [purchasePrice, setPurchasePrice] = useState('');
  const [sellingPrice, setSellingPrice] = useState('');

  const formInputStyle = "w-full bg-gray-50 border border-gray-200 rounded-md px-2 py-1.5 text-sm focus:outline-none focus:ring-1 focus:ring-primary focus:border-primary";
  
  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setPurchasePrice(String(initialData.purchasePrice));
      setSellingPrice(String(initialData.sellingPrice));
    } else {
      setName('');
      setPurchasePrice('');
      setSellingPrice('');
    }
  }, [initialData]);
  
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const purchaseP = parseFloat(purchasePrice);
    const sellingP = parseFloat(sellingPrice);
    if (name && !isNaN(purchaseP) && purchaseP >= 0 && !isNaN(sellingP) && sellingP >= 0) {
      const productData = { name, purchasePrice: purchaseP, sellingPrice: sellingP };
      onSave(productData);
    }
  };
  
  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex justify-center items-center p-0 md:p-4" onClick={onClose}>
      <div className="bg-white w-full h-full md:rounded-2xl md:shadow-2xl md:max-w-lg flex flex-col" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit} className="flex flex-col h-full">
          <div className="p-4 border-b flex justify-between items-center" style={{paddingTop: 'calc(env(safe-area-inset-top) + 1rem)'}}>
            <h2 className="text-lg font-semibold">{initialData ? 'Edit Product' : 'New Product'}</h2>
            <button type="button" onClick={onClose} className="text-primary-600 font-semibold text-sm">Cancel</button>
          </div>
          <div className="p-6 space-y-6 overflow-y-auto scroll-touch">
            <div>
              <label htmlFor="productName" className="block text-sm font-medium text-gray-700 mb-1">Product Name</label>
              <input type="text" id="productName" value={name} onChange={(e) => setName(e.target.value)} className={formInputStyle} required />
            </div>
            <div>
              <label htmlFor="purchasePrice" className="block text-sm font-medium text-gray-700 mb-1">Purchase Price per Kg (NPR)</label>
              <input type="number" id="purchasePrice" value={purchasePrice} onChange={(e) => setPurchasePrice(e.target.value)} className={formInputStyle} min="0" required />
            </div>
            <div>
              <label htmlFor="sellingPrice" className="block text-sm font-medium text-gray-700 mb-1">Selling Price per Kg (NPR)</label>
              <input type="number" id="sellingPrice" value={sellingPrice} onChange={(e) => setSellingPrice(e.target.value)} className={formInputStyle} min="0" required />
            </div>
          </div>
          <div className="px-6 mt-auto" style={{paddingBottom: 'calc(env(safe-area-inset-bottom) + 1rem)'}}>
            <button type="submit" className="w-full bg-primary text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
              Save Product
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;