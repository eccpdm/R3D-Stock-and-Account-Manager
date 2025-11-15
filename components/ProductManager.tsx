import React from 'react';
import { Product } from '../types';

interface ProductManagerProps {
  products: Product[];
  onEdit: (product: Product) => void;
  onDelete: (id: string) => void;
}

const ProductManager: React.FC<ProductManagerProps> = ({ products, onEdit, onDelete }) => {
  const formatCurrency = (amount: number) => new Intl.NumberFormat('en-IN', { style: 'currency', currency: 'NPR' }).format(amount);

  return (
    <div className="bg-white rounded-xl shadow-sm">
      <ul className="divide-y divide-gray-100">
        {products.length === 0 ? (
          <li className="px-4 py-12 text-center text-gray-500">No products found.</li>
        ) : (
          products.map(product => {
            const profit = product.sellingPrice - product.purchasePrice;
            const profitMargin = product.sellingPrice > 0 ? (profit / product.sellingPrice) * 100 : 0;
            return (
              <li key={product.id} className="px-4 py-4 flex justify-between items-center">
                <div className="flex-1 min-w-0">
                  <p className="font-semibold text-gray-900 truncate">{product.name}</p>
                  <div className="text-sm text-gray-500 mt-1 space-y-0.5">
                     <p>
                        Purchase Price: <span className="font-medium text-gray-700">{formatCurrency(product.purchasePrice)}/kg</span>
                    </p>
                    <p>
                        Selling Price: <span className="font-medium text-gray-700">{formatCurrency(product.sellingPrice)}/kg</span>
                    </p>
                     <p>
                        Profit: <span className={`font-medium ${profit >= 0 ? 'text-green-600' : 'text-red-600'}`}>{formatCurrency(profit)}/kg ({profitMargin.toFixed(1)}%)</span>
                    </p>
                  </div>
                </div>
                <div className="flex items-center space-x-4 ml-4">
                  <button onClick={() => onEdit(product)} className="text-primary-600 text-sm font-semibold hover:text-primary-800">Edit</button>
                  <button onClick={() => onDelete(product.id)} className="text-red-500 text-sm font-semibold hover:text-red-700">Delete</button>
                </div>
              </li>
            )
          })
        )}
      </ul>
    </div>
  );
};

export default ProductManager;