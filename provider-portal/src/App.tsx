import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';

//TYPES & INTERFACES ---
interface Provider {
  id: string;
  name: string;
  activeSince: string;
  status: 'Active' | 'Terminated';
  address: string;
  zipcode: string;
}

//MOCK DATA (Hardcoded Initial List)
const initialProviders: Provider[] = [
  { id: 'PRV-101', name: 'Dr. Sarah Connor', activeSince: '2019-05-12', status: 'Active', address: '123 Skynet Blvd', zipcode: '90210' },
  { id: 'PRV-102', name: 'General Hospital Support', activeSince: '2021-08-20', status: 'Active', address: '456 Medical Way', zipcode: '10001' },
  { id: 'PRV-103', name: 'Westside Rehab Clinic', activeSince: '2018-01-10', status: 'Terminated', address: '789 Recovery Rd', zipcode: '33101' },
];

//COMPONENTS

// A. Modal for Creating a New Provider
const CreateProviderModal = ({ isOpen, onClose, onSubmit }: { isOpen: boolean; onClose: () => void; onSubmit: (p: Provider) => void }) => {
  const [formData, setFormData] = useState({
    name: '',
    status: 'Active',
    address: '',
    zipcode: ''
  });

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Auto-generate a random ID for simulation
    const newId = `PRV-${Math.floor(100 + Math.random() * 900)}`;
    const today = new Date().toISOString().split('T')[0];

    onSubmit({
      id: newId,
      name: formData.name,
      activeSince: today,
      status: formData.status as 'Active' | 'Terminated',
      address: formData.address,
      zipcode: formData.zipcode
    });
    
    // Reset and close
    setFormData({ name: '', status: 'Active', address: '', zipcode: '' });
    onClose();
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4 backdrop-blur-sm">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-md p-6 animate-in fade-in zoom-in duration-200">
        <h2 className="text-xl font-bold mb-4 text-gray-800">Add New Provider</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Provider Name</label>
            <input required type="text" className="w-full border p-2 rounded-lg mt-1" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">Zipcode</label>
              <input required type="text" className="w-full border p-2 rounded-lg mt-1" value={formData.zipcode} onChange={e => setFormData({...formData, zipcode: e.target.value})} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700">Status</label>
              <select className="w-full border p-2 rounded-lg mt-1" value={formData.status} onChange={e => setFormData({...formData, status: e.target.value})}>
                <option value="Active">Active</option>
                <option value="Terminated">Terminated</option>
              </select>
            </div>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Address</label>
            <textarea required className="w-full border p-2 rounded-lg mt-1" rows={2} value={formData.address} onChange={e => setFormData({...formData, address: e.target.value})} />
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button type="button" onClick={onClose} className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">Cancel</button>
            <button type="submit" className="px-4 py-2 bg-teal-600 text-white rounded-lg hover:bg-teal-700">Create Provider</button>
          </div>
        </form>
      </div>
    </div>
  );
};

// B. Dashboard View (Stats)
const Dashboard = ({ providers }: { providers: Provider[] }) => {
  const activeCount = providers.filter(p => p.status === 'Active').length;
  const terminatedCount = providers.filter(p => p.status === 'Terminated').length;

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Provider Overview</h2>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-teal-500">
          <p className="text-gray-500 font-bold text-sm uppercase">Total Providers</p>
          <p className="text-3xl font-bold text-gray-800">{providers.length}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-green-500">
          <p className="text-gray-500 font-bold text-sm uppercase">Active Status</p>
          <p className="text-3xl font-bold text-gray-800">{activeCount}</p>
        </div>
        <div className="bg-white p-6 rounded-xl shadow-sm border-l-4 border-red-500">
          <p className="text-gray-500 font-bold text-sm uppercase">Terminated</p>
          <p className="text-3xl font-bold text-gray-800">{terminatedCount}</p>
        </div>
      </div>
    </div>
  );
};

// C. Search & Table View
const ProviderSearch = ({ providers, onAddClick }: { providers: Provider[], onAddClick: () => void }) => {
  const [searchId, setSearchId] = useState('');

  // FILTER LOGIC: Search by Provider ID
  const filteredProviders = providers.filter(p => 
    p.id.toLowerCase().includes(searchId.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4">
        <div>
          <h2 className="text-2xl font-bold text-gray-800">Provider Directory</h2>
          <p className="text-gray-500 text-sm">Manage and search your provider network.</p>
        </div>
        <button onClick={onAddClick} className="bg-teal-600 text-white px-5 py-2.5 rounded-lg hover:bg-teal-700 font-medium shadow-md transition-all">
          + Create Provider
        </button>
      </div>

      {/* SEARCH BAR */}
      <div className="bg-white p-4 rounded-xl shadow-sm border border-gray-100">
        <label className="block text-sm font-bold text-gray-700 mb-1">Search by Provider ID</label>
        <input 
          type="text" 
          placeholder="Enter ID (e.g., PRV-101)..." 
          className="w-full md:w-1/3 border border-gray-300 rounded-lg px-4 py-2 focus:ring-2 focus:ring-teal-500 focus:border-transparent outline-none"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />
      </div>

      {/* RESULTS TABLE */}
      <div className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-100">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-gray-50 text-gray-600 text-xs uppercase font-semibold">
              <tr>
                <th className="px-6 py-4">ID</th>
                <th className="px-6 py-4">Provider Name</th>
                <th className="px-6 py-4">Active Since</th>
                <th className="px-6 py-4">Status</th>
                <th className="px-6 py-4">Address</th>
                <th className="px-6 py-4">Zipcode</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-100">
              {filteredProviders.length > 0 ? (
                filteredProviders.map((p) => (
                  <tr key={p.id} className="hover:bg-gray-50 transition-colors">
                    <td className="px-6 py-4 font-mono text-sm font-bold text-teal-700">{p.id}</td>
                    <td className="px-6 py-4 font-medium text-gray-900">{p.name}</td>
                    <td className="px-6 py-4 text-gray-500">{p.activeSince}</td>
                    <td className="px-6 py-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-bold border ${
                        p.status === 'Active' 
                          ? 'bg-green-50 text-green-700 border-green-200' 
                          : 'bg-red-50 text-red-700 border-red-200'
                      }`}>
                        {p.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-gray-600 truncate max-w-xs" title={p.address}>{p.address}</td>
                    <td className="px-6 py-4 text-gray-600">{p.zipcode}</td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="px-6 py-8 text-center text-gray-400">
                    No providers found with ID "{searchId}"
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

// --- 4. MAIN APP COMPONENT ---
const App: React.FC = () => {
  const [providers, setProviders] = useState<Provider[]>(initialProviders);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddProvider = (newProvider: Provider) => {
    setProviders([...providers, newProvider]);
  };

  return (
    <Router>
      <div className="min-h-screen bg-slate-50 font-sans">
        {/* Navigation Bar */}
        <nav className="bg-teal-700 text-white shadow-lg sticky top-0 z-40">
          <div className="container mx-auto px-4 py-4 flex justify-between items-center">
            <div className="flex items-center gap-2">
              <span className="text-2xl font-bold tracking-tight">CareConnect Provider</span>
            </div>
            <div className="space-x-1 md:space-x-4">
              <Link to="/" className="px-3 py-2 rounded-lg hover:bg-teal-600 transition-colors font-medium">Dashboard</Link>
              <Link to="/search" className="px-3 py-2 rounded-lg hover:bg-teal-600 transition-colors font-medium">Find Provider</Link>
            </div>
          </div>
        </nav>

        {/* Main Content Area */}
        <main className="container mx-auto py-8 px-4">
          <Routes>
            <Route path="/" element={<Dashboard providers={providers} />} />
            <Route 
              path="/search" 
              element={
                <ProviderSearch 
                  providers={providers} 
                  onAddClick={() => setIsModalOpen(true)} 
                />
              } 
            />
          </Routes>
        </main>

        {/* Modal (Global level) */}
        <CreateProviderModal 
          isOpen={isModalOpen} 
          onClose={() => setIsModalOpen(false)} 
          onSubmit={handleAddProvider} 
        />
      </div>
    </Router>
  );
};

export default App;