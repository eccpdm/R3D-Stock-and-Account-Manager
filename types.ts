export interface Client {
  id: string;
  name: string;
  email: string;
  address: string;
  contactNumber: string;
}

export interface Product {
  id: string;
  name: string;
  purchasePrice: number; // per kg
  sellingPrice: number; // per kg
}

export interface InvoiceItem {
  id: string;
  productId: string;
  description: string;
  quantityInGrams: number;
  pricePerKg: number; // Selling Price
  purchasePricePerKg: number; // Cost Price
}

export interface Invoice {
  id: string;
  client: Client;
  items: InvoiceItem[];
  total: number;
  issueDate: string; // YYYY-MM-DD
  dueDate: string; // YYYY-MM-DD
}

export interface CompanyDetails {
  name: string;
  address: string;
  email: string;
}
