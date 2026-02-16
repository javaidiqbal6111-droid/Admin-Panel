
import React, { useState, useEffect } from 'react';
import Layout from './components/Layout';
import Dashboard from './pages/Dashboard';
import Products from './pages/Products';
import Orders from './pages/Orders';
import Employees from './pages/Employees';
import ContentEditor from './pages/ContentEditor';
import Settings from './pages/Settings';
import { storageService } from './services/storageService';
import { authService } from './services/authService';
import { Product, Order, SiteContent, StoreSettings, Employee } from './types';

const App: React.FC = () => {
  const [authStatus, setAuthStatus] = useState<'loading' | 'authenticated' | 'unauthenticated'>('loading');
  const [isLoggingIn, setIsLoggingIn] = useState(false);
  const [loginError, setLoginError] = useState<string | null>(null);
  const [activeTab, setActiveTab] = useState<string>('dashboard');
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });

  // Dashboard Data State
  const [products, setProducts] = useState<Product[]>([]);
  const [orders, setOrders] = useState<Order[]>([]);
  const [employees, setEmployees] = useState<Employee[]>([]);
  const [content, setContent] = useState<SiteContent | null>(null);
  const [settings, setSettings] = useState<StoreSettings | null>(null);

  // Initial Session Check
  useEffect(() => {
    const initApp = async () => {
      const isAuthenticated = await authService.checkAuth();
      if (isAuthenticated) {
        setAuthStatus('authenticated');
        loadData();
      } else {
        setAuthStatus('unauthenticated');
      }
    };
    initApp();
  }, []);

  const loadData = () => {
    setProducts(storageService.getProducts());
    setOrders(storageService.getOrders());
    setEmployees(storageService.getEmployees());
    setContent(storageService.getContent());
    setSettings(storageService.getSettings());
  };

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggingIn(true);
    setLoginError(null);

    try {
      const result = await authService.login(loginForm.email, loginForm.password);
      if (result.success) {
        setAuthStatus('authenticated');
        loadData();
        setActiveTab('dashboard'); 
      } else {
        setLoginError(result.error || 'Access denied.');
      }
    } catch (err) {
      setLoginError('Security gate error. Please try again.');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    setAuthStatus('loading');
    await authService.logout();
    setAuthStatus('unauthenticated');
    setLoginForm({ email: '', password: '' });
  };

  const handleUpdateProducts = (newProducts: Product[]) => {
    setProducts(newProducts);
    storageService.saveProducts(newProducts);
  };

  const handleUpdateOrders = (newOrders: Order[]) => {
    setOrders(newOrders);
    storageService.saveOrders(newOrders);
  };

  const handleUpdateEmployees = (newEmployees: Employee[]) => {
    setEmployees(newEmployees);
    storageService.saveEmployees(newEmployees);
  };

  const handleUpdateContent = (newContent: SiteContent) => {
    setContent(newContent);
    storageService.saveContent(newContent);
  };

  const handleUpdateSettings = (newSettings: StoreSettings) => {
    setSettings(newSettings);
    storageService.saveSettings(newSettings);
  };

  // Full Screen Loading State
  if (authStatus === 'loading') {
    return (
      <div className="h-screen flex flex-col items-center justify-center bg-slate-950 space-y-6">
        <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin"></div>
        <div className="flex flex-col items-center">
          <p className="text-white font-black text-[10px] tracking-[0.5em] uppercase">Nova.System</p>
          <p className="text-slate-600 font-bold text-[8px] tracking-[0.3em] uppercase mt-2">Initializing Secure Environment</p>
        </div>
      </div>
    );
  }

  // Authentication Required View
  if (authStatus === 'unauthenticated') {
    return (
      <div className="h-screen flex items-center justify-center bg-slate-950 p-6 relative overflow-hidden">
        {/* Decorative Background Elements */}
        <div className="absolute top-0 -left-1/4 w-1/2 h-full bg-blue-900/10 blur-[120px] rounded-full animate-pulse"></div>
        <div className="absolute bottom-0 -right-1/4 w-1/2 h-full bg-indigo-900/10 blur-[120px] rounded-full animate-pulse delay-1000"></div>

        <div className="w-full max-w-md z-10 transition-all duration-700 animate-slideUp">
          <div className="text-center mb-10">
            <h1 className="text-6xl font-black text-white tracking-tighter mb-2 italic">
              NOVA <span className="text-blue-500">.</span>
            </h1>
            <p className="text-slate-500 font-black uppercase text-[10px] tracking-[0.4em]">High-Performance Admin Grid</p>
          </div>

          <form onSubmit={handleLogin} className="bg-white/5 backdrop-blur-3xl p-10 rounded-[3rem] border border-white/10 shadow-2xl space-y-6">
            {loginError && (
              <div className="bg-red-500/20 border border-red-500/50 text-red-200 text-[11px] font-bold py-3 px-4 rounded-2xl flex items-center space-x-3 animate-shake">
                <i className="fas fa-shield-alt"></i>
                <span>{loginError}</span>
              </div>
            )}

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Personnel ID</label>
              <div className="relative group">
                <i className="fas fa-user-shield absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors"></i>
                <input 
                  type="email" 
                  value={loginForm.email}
                  onChange={e => setLoginForm({...loginForm, email: e.target.value})}
                  disabled={isLoggingIn}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all disabled:opacity-50 font-medium"
                  placeholder="Identity Link (Email)"
                  required
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-[10px] font-bold text-slate-400 uppercase tracking-widest ml-1">Security Token</label>
              <div className="relative group">
                <i className="fas fa-lock absolute left-4 top-1/2 -translate-y-1/2 text-slate-600 group-focus-within:text-blue-500 transition-colors"></i>
                <input 
                  type="password" 
                  value={loginForm.password}
                  onChange={e => setLoginForm({...loginForm, password: e.target.value})}
                  disabled={isLoggingIn}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-12 py-4 text-white placeholder:text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all disabled:opacity-50 font-medium"
                  placeholder="Secret Passcode"
                  required
                />
              </div>
            </div>

            <button 
              type="submit"
              disabled={isLoggingIn}
              className="group w-full bg-blue-600 hover:bg-blue-500 text-white py-5 rounded-2xl font-black text-sm tracking-[0.2em] shadow-2xl shadow-blue-900/30 transition-all active:scale-95 disabled:opacity-50 relative overflow-hidden"
            >
              <span className={isLoggingIn ? 'opacity-0' : 'opacity-100'}>AUTHENTICATE ACCESS</span>
              {isLoggingIn && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-6 h-6 border-2 border-white/20 border-t-white rounded-full animate-spin"></div>
                </div>
              )}
            </button>
            
            <div className="text-center space-y-3 pt-4">
              <p className="text-[10px] text-slate-600 font-bold uppercase tracking-tighter">
                Enter credentials to initiate bridge
              </p>
              <div className="h-px bg-white/5 w-full"></div>
              <p className="text-[9px] text-slate-700 uppercase tracking-widest font-black">
                Nova Core Terminal v4.0
              </p>
            </div>
          </form>
        </div>
      </div>
    );
  }

  // Dashboard View (Authenticated)
  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard': return <Dashboard products={products} orders={orders} />;
      case 'products': return <Products products={products} onUpdate={handleUpdateProducts} />;
      case 'orders': return <Orders orders={orders} onUpdate={handleUpdateOrders} />;
      case 'employees': return <Employees employees={employees} onUpdate={handleUpdateEmployees} />;
      case 'content': return content ? <ContentEditor content={content} onUpdate={handleUpdateContent} /> : null;
      case 'settings': return settings ? <Settings settings={settings} onUpdate={handleUpdateSettings} /> : null;
      default: return <Dashboard products={products} orders={orders} />;
    }
  };

  return (
    <div className="animate-fadeIn">
      <Layout activeTab={activeTab} setActiveTab={setActiveTab} onLogout={handleLogout}>
        {renderContent()}
      </Layout>
    </div>
  );
};

export default App;
