import React, { useState, useEffect } from 'react';
import { Client } from '../types';

interface ClientFormProps {
  onClose: () => void;
  onSave: (client: Omit<Client, 'id'> | Client) => void;
  initialData?: Client | null;
}

const ClientForm: React.FC<ClientFormProps> = ({ onClose, onSave, initialData }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [contactNumber, setContactNumber] = useState('');

  useEffect(() => {
    if (initialData) {
      setName(initialData.name);
      setEmail(initialData.email);
      setAddress(initialData.address);
      setContactNumber(initialData.contactNumber);
    } else {
      setName('');
      setEmail('');
      setAddress('');
      setContactNumber('');
    }
  }, [initialData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name && email) {
      const clientData = { name, email, address, contactNumber };
      if (initialData) {
        onSave({ ...clientData, id: initialData.id });
      } else {
        onSave(clientData);
      }
    }
  };
  
  const formInputStyle = "mt-1 block w-full px-3 py-2 bg-gray-50 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm";


  return (
    <div className="fixed inset-0 bg-black bg-opacity-40 z-50 flex justify-center items-center p-0 md:p-4" onClick={onClose}>
      <div className="bg-white w-full h-full md:rounded-2xl md:shadow-2xl md:max-w-md flex flex-col" onClick={e => e.stopPropagation()}>
        <form onSubmit={handleSubmit} className="flex flex-col h-full">
          <div className="p-4 border-b flex justify-between items-center" style={{paddingTop: 'calc(env(safe-area-inset-top) + 1rem)'}}>
            <h2 className="text-lg font-semibold">{initialData ? 'Edit Client' : 'New Client'}</h2>
            <button type="button" onClick={onClose} className="text-primary-600 font-semibold text-sm">Cancel</button>
          </div>
          <div className="p-6 space-y-4 overflow-y-auto scroll-touch">
            <div>
              <label htmlFor="clientName" className="block text-sm font-medium text-gray-700">Name</label>
              <input
                type="text"
                id="clientName"
                value={name}
                onChange={(e) => setName(e.target.value)}
                className={formInputStyle}
                required
              />
            </div>
            <div>
              <label htmlFor="clientEmail" className="block text-sm font-medium text-gray-700">Email</label>
              <input
                type="email"
                id="clientEmail"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className={formInputStyle}
                required
              />
            </div>
            <div>
              <label htmlFor="clientAddress" className="block text-sm font-medium text-gray-700">Address</label>
              <input
                type="text"
                id="clientAddress"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                className={formInputStyle}
                required
              />
            </div>
            <div>
              <label htmlFor="clientContact" className="block text-sm font-medium text-gray-700">Contact Number</label>
              <input
                type="text"
                id="clientContact"
                value={contactNumber}
                onChange={(e) => setContactNumber(e.target.value)}
                className={formInputStyle}
                required
              />
            </div>
          </div>
          <div className="px-6 mt-auto" style={{paddingBottom: 'calc(env(safe-area-inset-bottom) + 1rem)'}}>
            <button type="submit" className="w-full bg-primary text-white py-3 px-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
              Save Client
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ClientForm;