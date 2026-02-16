
import React, { useState } from 'react';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab, onLogout }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(true);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: 'fa-chart-line' },
    { id: 'products', label: 'Inventory', icon: 'fa-microchip' },
    { id: 'orders', label: 'Orders', icon: 'fa-receipt' },
    { id: 'employees', label: 'Employees', icon: 'fa-user-tie' },
    { id: 'content', label: 'Site Editor', icon: 'fa-window-restore' },
    { id: 'settings', label: 'Settings', icon: 'fa-sliders-h' },
  ];

  return (
    <div className="flex h-screen overflow-hidden font-sans selection:bg-blue-100 selection:text-blue-900">
      {/* Sidebar */}
      <aside 
        className={`${
          isSidebarOpen ? 'w-64' : 'w-20'
        } bg-slate-950 text-white transition-all duration-500 ease-in-out flex flex-col z-30 shadow-2xl relative border-r border-white/5`}
      >
        <div className="p-8 flex items-center justify-between">
          {isSidebarOpen && (
            <div className="flex items-center space-x-2 animate-fadeIn">
              <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-500/20">
                 <i className="fas fa-bolt text-white text-xs"></i>
              </div>
              <h1 className="text-xl font-black tracking-tighter uppercase italic">Nova<span className="text-blue-500">.</span></h1>
            </div>
          )}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="p-2 hover:bg-white/10 rounded-xl text-slate-400 transition-colors"
          >
            <i className={`fas ${isSidebarOpen ? 'fa-indent' : 'fa-bars'} text-sm`}></i>
          </button>
        </div>

        <nav className="flex-1 mt-4 px-4 space-y-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`w-full flex items-center p-3.5 rounded-2xl transition-all duration-300 group ${
                activeTab === item.id 
                  ? 'bg-blue-600 text-white shadow-xl shadow-blue-900/20 translate-x-1' 
                  : 'text-slate-500 hover:bg-white/5 hover:text-white'
              }`}
            >
              <i className={`fas ${item.icon} w-6 text-center ${activeTab === item.id ? 'text-white' : 'group-hover:text-blue-400'}`}></i>
              {isSidebarOpen && <span className="ml-3 font-bold text-sm tracking-tight">{item.label}</span>}
              {!isSidebarOpen && (
                <div className="absolute left-full ml-4 px-2 py-1 bg-slate-900 text-white text-xs rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none z-50">
                  {item.label}
                </div>
              )}
            </button>
          ))}
        </nav>

        <div className="p-6 mt-auto border-t border-white/5 bg-black/20">
          <button
            onClick={onLogout}
            className="w-full flex items-center p-3 text-slate-500 hover:bg-red-500/10 hover:text-red-400 rounded-2xl transition-all group"
          >
            <i className="fas fa-power-off w-6 text-center group-hover:rotate-90 transition-transform"></i>
            {isSidebarOpen && <span className="ml-3 font-bold text-sm tracking-tight">System Logout</span>}
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-slate-50 relative">
        <header className="sticky top-0 z-20 bg-white/80 backdrop-blur-xl border-b border-slate-200/60 px-10 py-5 flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-black text-slate-900 tracking-tight capitalize">
              {menuItems.find(i => i.id === activeTab)?.label || activeTab}
            </h2>
            <p className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em] mt-0.5">Control Center • Live Production</p>
          </div>
          
          <div className="flex items-center space-x-6">
             <div className="hidden sm:flex flex-col items-end">
               <span className="text-sm font-black text-slate-900">Administrator</span>
               <div className="flex items-center space-x-1">
                 <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse"></div>
                 <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest leading-none">Status: Encrypted</span>
               </div>
             </div>
             <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-600 flex items-center justify-center text-white text-lg font-black shadow-lg shadow-blue-200 border-2 border-white ring-1 ring-slate-100">
               AD
             </div>
          </div>
        </header>

        <div className="p-10 max-w-[1600px] mx-auto min-h-[calc(100vh-88px)]">
          {children}
        </div>
      </main>
    </div>
  );
};

export default Layout;
