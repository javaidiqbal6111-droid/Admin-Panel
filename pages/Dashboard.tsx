
import React from 'react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell, PieChart, Pie } from 'recharts';
import { Product, Order } from '../types';

interface DashboardProps {
  products: Product[];
  orders: Order[];
}

const Dashboard: React.FC<DashboardProps> = ({ products, orders }) => {
  const totalRevenue = orders.reduce((acc, order) => acc + order.totalAmount, 0);
  const totalProducts = products.length;
  const totalOrders = orders.length;
  const lowStock = products.filter(p => p.stock < 10).length;

  const stats = [
    { label: 'Nova Revenue', value: `$${totalRevenue.toLocaleString()}`, icon: 'fa-rocket', color: 'from-blue-600 to-indigo-700' },
    { label: 'Processings', value: totalOrders, icon: 'fa-microchip', color: 'from-emerald-500 to-teal-600' },
    { label: 'Core Inventory', value: totalProducts, icon: 'fa-database', color: 'from-violet-500 to-purple-600' },
    { label: 'Critical Stock', value: lowStock, icon: 'fa-bolt', color: 'from-orange-500 to-red-600' },
  ];

  const categoryData = Array.from(new Set(products.map(p => p.category))).map(cat => ({
    name: cat,
    count: products.filter(p => p.category === cat).length
  })).sort((a, b) => b.count - a.count);

  const COLORS = ['#3b82f6', '#8b5cf6', '#ec4899', '#f59e0b', '#10b981', '#06b6d4'];

  return (
    <div className="space-y-10 animate-fadeIn">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white p-8 rounded-[2rem] shadow-sm border border-slate-100 flex items-center group hover:shadow-2xl hover:shadow-slate-200 transition-all duration-500">
            <div className={`bg-gradient-to-br ${stat.color} text-white w-16 h-16 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-100 mr-6 group-hover:scale-110 transition-transform duration-500`}>
              <i className={`fas ${stat.icon} text-xl`}></i>
            </div>
            <div>
              <p className="text-[10px] font-black uppercase text-slate-400 tracking-widest mb-1">{stat.label}</p>
              <p className="text-3xl font-black text-slate-900 tracking-tighter">{stat.value}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Main Distribution Chart */}
        <div className="lg:col-span-2 bg-white p-10 rounded-[2.5rem] shadow-sm border border-slate-100 flex flex-col">
          <div className="flex justify-between items-center mb-10">
             <div>
               <h3 className="text-xl font-black text-slate-900 tracking-tight">Fleet Distribution</h3>
               <p className="text-xs text-slate-500 font-bold uppercase tracking-widest mt-1">Inventory by classification</p>
             </div>
             <div className="flex gap-2">
                <span className="w-3 h-3 rounded-full bg-blue-500"></span>
                <span className="w-3 h-3 rounded-full bg-indigo-500"></span>
                <span className="w-3 h-3 rounded-full bg-purple-500"></span>
             </div>
          </div>
          <div className="h-96 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={categoryData} margin={{ top: 20, right: 30, left: 0, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
                <XAxis 
                  dataKey="name" 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 800}} 
                  dy={10}
                />
                <YAxis 
                  axisLine={false} 
                  tickLine={false} 
                  tick={{fill: '#94a3b8', fontSize: 10, fontWeight: 800}}
                />
                <Tooltip 
                  cursor={{fill: '#f8fafc'}}
                  contentStyle={{ borderRadius: '20px', border: 'none', boxShadow: '0 20px 25px -5px rgb(0 0 0 / 0.1)', padding: '15px' }}
                  itemStyle={{ fontWeight: 'bold' }}
                />
                <Bar dataKey="count" radius={[12, 12, 0, 0]} barSize={40}>
                  {categoryData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Bar>
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent Performance / Orders */}
        <div className="bg-slate-950 p-10 rounded-[2.5rem] shadow-2xl shadow-indigo-900/10 text-white flex flex-col">
          <h3 className="text-xl font-black mb-8 tracking-tight">Active Transmissions</h3>
          <div className="flex-1 space-y-6">
            {orders.length > 0 ? orders.slice(0, 5).map((order) => (
              <div key={order.id} className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 rounded-2xl bg-white/5 flex items-center justify-center text-blue-400 group-hover:bg-blue-600 group-hover:text-white transition-all duration-300">
                    <i className="fas fa-fingerprint text-sm"></i>
                  </div>
                  <div>
                    <p className="text-sm font-black text-white group-hover:text-blue-400 transition-colors">{order.customerName}</p>
                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-tighter">{order.id}</p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-sm font-black text-white">${order.totalAmount.toFixed(0)}</p>
                  <div className="flex items-center justify-end space-x-1.5 mt-1">
                    <div className={`w-1.5 h-1.5 rounded-full ${order.status === 'delivered' ? 'bg-green-500' : 'bg-blue-500'}`}></div>
                    <p className="text-[9px] uppercase font-black text-slate-400">{order.status}</p>
                  </div>
                </div>
              </div>
            )) : (
              <div className="h-full flex flex-col items-center justify-center opacity-20">
                <i className="fas fa-satellite-dish text-4xl mb-4"></i>
                <p className="text-xs font-black uppercase tracking-widest">No Active Data</p>
              </div>
            )}
          </div>
          <button className="w-full mt-10 py-5 bg-white/5 hover:bg-white/10 rounded-2xl text-[10px] font-black uppercase tracking-[0.3em] transition-all border border-white/5 active:scale-95">
            Full Manifest
          </button>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
