import React, { useState } from 'react';
import { CompanyDetails } from '../types';

interface SetupFormProps {
  onSave: (details: CompanyDetails) => void;
}

const SetupForm: React.FC<SetupFormProps> = ({ onSave }) => {
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [email, setEmail] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim() && address.trim() && email.trim()) {
      onSave({ name, address, email });
    }
  };

  const formInputStyle = "mt-1 block w-full px-3 py-2 bg-gray-100 border border-gray-200 rounded-md shadow-sm focus:outline-none focus:ring-primary-500 focus:border-primary-500 sm:text-sm";

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8 space-y-6">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-900">Company Setup</h1>
          <p className="mt-2 text-gray-600">Please enter your company details to get started.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label htmlFor="companyName" className="block text-sm font-medium text-gray-700">Company Name</label>
            <input
              type="text"
              id="companyName"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className={formInputStyle}
              required
            />
          </div>
          <div>
            <label htmlFor="companyAddress" className="block text-sm font-medium text-gray-700">Address</label>
            <input
              type="text"
              id="companyAddress"
              value={address}
              onChange={(e) => setAddress(e.target.value)}
              className={formInputStyle}
              required
            />
          </div>
          <div>
            <label htmlFor="companyEmail" className="block text-sm font-medium text-gray-700">Email</label>
            <input
              type="email"
              id="companyEmail"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className={formInputStyle}
              required
            />
          </div>
          <div className="pt-4">
            <button type="submit" className="w-full bg-primary text-white py-2.5 px-4 rounded-lg font-semibold hover:bg-primary-700 transition-colors">
              Save & Continue
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SetupForm;
