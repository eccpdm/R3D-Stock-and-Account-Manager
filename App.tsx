import React, { useState, useRef } from 'react';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Client, Invoice, Product, CompanyDetails, InvoiceItem } from './types';

import html2canvas from 'html2canvas';
import { v4 as uuidv4 } from 'uuid';

import Header from './components/Header';
import Dashboard from './components/Dashboard';
import InvoiceList from './components/InvoiceList';
import ClientManager from './components/ClientManager';
import ProductManager from './components/ProductManager';
import InvoiceForm from './components/InvoiceForm';
import ClientForm from './components/ClientForm';
import ProductForm from './components/ProductForm';
import InvoiceView from './components/InvoiceView';
import SetupForm from './components/SetupForm';
import ProfitAndLoss from './components/ProfitAndLoss';

type View = 'dashboard' | 'invoices' | 'clients' | 'products' | 'pnl';
type Modal = 'invoice' | 'client' | 'product' | null;

const App: React.FC = () => {
  const [companyDetails, setCompanyDetails] = useLocalStorage<CompanyDetails | null>('companyDetails', null);
  const [clients, setClients] = useLocalStorage<Client[]>('clients', []);
  const [products, setProducts] = useLocalStorage<Product[]>('products', []);
  const [invoices, setInvoices] = useLocalStorage<Invoice[]>('invoices', []);

  const [currentView, setCurrentView] = useState<View>('dashboard');
  const [activeModal, setActiveModal] = useState<Modal>(null);

  const [editingInvoice, setEditingInvoice] = useState<Invoice | null>(null);
  const [editingClient, setEditingClient] = useState<Client | null>(null);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);

  const [invoiceForPreview, setInvoiceForPreview] = useState<Invoice | null>(null);
  const invoicePreviewRef = useRef<HTMLDivElement>(null);

  const handleSaveCompanyDetails = (details: CompanyDetails) => {
    setCompanyDetails(details);
  };

  const handleSaveClient = (clientData: Omit<Client, 'id'> | Client) => {
    if ('id' in clientData) {
      setClients(clients.map(c => c.id === clientData.id ? clientData : c));
    } else {
      setClients([...clients, { ...clientData, id: uuidv4() }]);
    }
    setActiveModal(null);
    setEditingClient(null);
  };

  const handleDeleteClient = (id: string) => {
    setClients(clients.filter(c => c.id !== id));
  };

  const handleSaveProduct = (productData: Omit<Product, 'id'>) => {
      if (editingProduct) {
          setProducts(products.map(p => p.id === editingProduct.id ? { ...productData, id: editingProduct.id } : p));
      } else {
          setProducts([...products, { ...productData, id: uuidv4() }]);
      }
      setActiveModal(null);
      setEditingProduct(null);
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(products.filter(p => p.id !== id));
  };

  const handleSaveInvoice = (invoiceData: { clientId: string; issueDate: string; dueDate: string; items: Omit<InvoiceItem, 'id'>[] }) => {
    const client = clients.find(c => c.id === invoiceData.clientId);
    if (!client) return;

    const total = invoiceData.items.reduce((sum, item) => sum + (item.quantityInGrams / 1000) * item.pricePerKg, 0);
    const newInvoice: Invoice = {
      ...invoiceData,
      id: editingInvoice ? editingInvoice.id : uuidv4(),
      client,
      total,
      items: invoiceData.items.map(item => ({...item, id: uuidv4()}))
    };
    
    if (editingInvoice) {
        setInvoices(invoices.map(inv => inv.id === newInvoice.id ? newInvoice : inv));
    } else {
        setInvoices([newInvoice, ...invoices].sort((a,b) => new Date(b.issueDate).getTime() - new Date(a.issueDate).getTime()));
    }
    setActiveModal(null);
    setEditingInvoice(null);
  };
  
  const handleDeleteInvoice = (id: string) => {
      setInvoices(invoices.filter(inv => inv.id !== id));
  };
  
  const handleDownloadInvoice = (invoice: Invoice) => {
    setInvoiceForPreview(invoice);
    setTimeout(async () => {
      const element = invoicePreviewRef.current;
      if (element && companyDetails) {
        const canvas = await html2canvas(element, { scale: 2 });
        const imgData = canvas.toDataURL('image/jpeg', 1.0);
        const link = document.createElement('a');
        link.download = `invoice-${invoice.id}.jpg`;
        link.href = imgData;
        link.click();
      }
      setInvoiceForPreview(null);
    }, 100);
  };

  const openModal = (modal: Modal, data: any = null) => {
      if (modal === 'invoice') setEditingInvoice(data);
      if (modal === 'client') setEditingClient(data);
      if (modal === 'product') setEditingProduct(data);
      setActiveModal(modal);
  };

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard invoices={invoices} onCreateInvoice={() => openModal('invoice')} onEditInvoice={(inv) => openModal('invoice', inv)} onDownloadInvoice={handleDownloadInvoice}/>;
      case 'invoices':
        return <InvoiceList invoices={invoices} onEdit={(inv) => openModal('invoice', inv)} onDelete={handleDeleteInvoice} onDownload={handleDownloadInvoice} />;
      case 'clients':
        return <ClientManager clients={clients} onEdit={(client) => openModal('client', client)} onDelete={handleDeleteClient} />;
      case 'products':
        return <ProductManager products={products} onEdit={(prod) => openModal('product', prod)} onDelete={handleDeleteProduct} />;
      case 'pnl':
        return <ProfitAndLoss invoices={invoices} />;
      default:
        return <Dashboard invoices={invoices} onCreateInvoice={() => openModal('invoice')} onEditInvoice={(inv) => openModal('invoice', inv)} onDownloadInvoice={handleDownloadInvoice}/>;
    }
  };
  
  const viewTitles: Record<View, string> = {
    dashboard: 'Dashboard',
    invoices: 'All Invoices',
    clients: 'Clients',
    products: 'Products',
    pnl: "Profit & Loss"
  };

  const getHeaderAction = () => {
    switch(currentView) {
        case 'invoices':
            return <button onClick={() => openModal('invoice')} className="bg-primary text-white py-2 px-4 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-colors">New Invoice</button>
        case 'clients':
            return <button onClick={() => openModal('client')} className="bg-primary text-white py-2 px-4 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-colors">New Client</button>
        case 'products':
            return <button onClick={() => openModal('product')} className="bg-primary text-white py-2 px-4 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-colors">New Product</button>
        default:
            return <button onClick={() => openModal('invoice')} className="bg-primary text-white py-2 px-4 rounded-lg font-semibold text-sm hover:bg-primary-700 transition-colors">New Invoice</button>
    }
  }

  const icons: Record<View, React.ReactNode> = {
    dashboard: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="m3 9 9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"/><polyline points="9 22 9 12 15 12 15 22"/></svg>,
    invoices: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>,
    clients: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>,
    products: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.27 6.96 12 12.01 20.73 6.96"/><line x1="12" y1="22.08" x2="12" y2="12"/></svg>,
    pnl: <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M3 3v18h18"/><path d="m19 9-5 5-4-4-3 3"/></svg>
  };

  const viewLabels: Record<View, string> = {
      dashboard: 'Dashboard',
      invoices: 'Invoices',
      clients: 'Clients',
      products: 'Products',
      pnl: 'P & L'
  }

  const renderFab = () => {
    const fabActionMap: Partial<Record<View, () => void>> = {
      invoices: () => openModal('invoice'),
      clients: () => openModal('client'),
      products: () => openModal('product'),
    };

    const action = fabActionMap[currentView];

    if (!action) {
      return null;
    }

    return (
      <button
        onClick={action}
        className="md:hidden fixed bottom-20 right-4 bg-primary text-white rounded-full w-14 h-14 flex items-center justify-center shadow-lg hover:bg-primary-700 transition-colors z-40"
        aria-label="Add new item"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
          <line x1="12" y1="5" x2="12" y2="19" />
          <line x1="5" y1="12" x2="19" y2="12" />
        </svg>
      </button>
    );
  };

  if (!companyDetails) {
    return <SetupForm onSave={handleSaveCompanyDetails} />;
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="md:flex">
        {/* Desktop Sidebar */}
        <aside className="w-56 bg-white border-r min-h-screen p-4 flex-col hidden md:flex">
            <h1 className="text-xl font-bold text-gray-800 mb-8 px-2">{companyDetails.name}</h1>
            <nav className="flex flex-col space-y-2">
                {(['dashboard', 'invoices', 'clients', 'products', 'pnl'] as View[]).map(view => (
                    <button 
                        key={view} 
                        onClick={() => setCurrentView(view)}
                        className={`px-3 py-2 rounded-lg text-left font-semibold text-sm capitalize ${currentView === view ? 'bg-primary-100 text-primary-700' : 'text-gray-600 hover:bg-gray-100'}`}
                    >
                        {view === 'pnl' ? "Profit & Loss" : view}
                    </button>
                ))}
            </nav>
        </aside>

        <main className="flex-1 pb-20 md:pb-0">
            <Header title={viewTitles[currentView]} action={getHeaderAction()} />
            <div className="p-4">
                {renderView()}
            </div>
        </main>
      </div>

      {/* Mobile Tab Bar */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 flex justify-around pb-[env(safe-area-inset-bottom)]">
          {(['dashboard', 'invoices', 'clients', 'products', 'pnl'] as View[]).map(view => (
              <button 
                  key={view} 
                  onClick={() => setCurrentView(view)}
                  className={`flex flex-col items-center justify-center pt-2 pb-1 w-full text-xs font-medium ${currentView === view ? 'text-primary-600' : 'text-gray-500'}`}
              >
                  {icons[view]}
                  <span className="mt-1">{viewLabels[view]}</span>
              </button>
          ))}
      </nav>

      {renderFab()}

      {activeModal === 'invoice' && <InvoiceForm onClose={() => setActiveModal(null)} onSave={handleSaveInvoice} initialData={editingInvoice} clients={clients} products={products} />}
      {activeModal === 'client' && <ClientForm onClose={() => setActiveModal(null)} onSave={handleSaveClient} initialData={editingClient} />}
      {activeModal === 'product' && <ProductForm onClose={() => setActiveModal(null)} onSave={handleSaveProduct} initialData={editingProduct} />}
      
      <div style={{ position: 'fixed', left: '-2000px', top: 0 }}>
        {invoiceForPreview && companyDetails && <InvoiceView ref={invoicePreviewRef} invoice={invoiceForPreview} companyDetails={companyDetails} />}
      </div>
    </div>
  );
};

export default App;