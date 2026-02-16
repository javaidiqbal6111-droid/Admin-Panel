
import React, { useState } from 'react';
import { Employee } from '../types';

interface EmployeesProps {
  employees: Employee[];
  onUpdate: (employees: Employee[]) => void;
}

const Employees: React.FC<EmployeesProps> = ({ employees, onUpdate }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    username: '',
    password: '',
    role: 'employee' as 'admin' | 'employee'
  });

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.username || !formData.password) {
      alert("Missing required personnel credentials.");
      return;
    }

    const newEmployee: Employee = {
      id: `EMP-${Date.now().toString().slice(-4)}`,
      name: formData.name,
      email: formData.email,
      username: formData.username,
      password: formData.password,
      role: formData.role,
      status: 'active',
      lastLogin: 'Never'
    };

    onUpdate([newEmployee, ...employees]);
    setIsModalOpen(false);
    setFormData({ name: '', email: '', username: '', password: '', role: 'employee' });
  };

  const handleDelete = (id: string) => {
    if (window.confirm("Terminate this personnel account access? This action is immediate.")) {
      onUpdate(employees.filter(e => e.id !== id));
    }
  };

  return (
    <div className="space-y-8 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4 bg-white p-8 rounded-[2.5rem] border border-slate-100 shadow-sm">
        <div>
          <h3 className="text-sm font-black text-blue-600 uppercase tracking-[0.2em]">Personnel Management</h3>
          <p className="text-slate-600 text-sm mt-1 font-medium">Configure internal access and manage authorized credentials.</p>
        </div>
        <button 
          onClick={() => setIsModalOpen(true)}
          className="bg-blue-600 hover:bg-blue-500 text-white px-8 py-4 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-blue-200 transition-all flex items-center space-x-3 active:scale-95"
        >
          <i className="fas fa-user-plus text-[10px]"></i>
          <span>Create New Account</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {employees.map((emp) => (
          <div key={emp.id} className="bg-white rounded-[2.5rem] p-10 border border-slate-100 shadow-sm hover:shadow-2xl hover:shadow-slate-200/50 transition-all duration-500 group relative overflow-hidden flex flex-col">
            <div className="absolute top-0 right-0 w-40 h-40 bg-slate-50 rounded-full translate-x-1/2 -translate-y-1/2 group-hover:bg-blue-50 transition-colors duration-500"></div>
            
            <div className="relative z-10 flex-1">
              <div className="flex justify-between items-start mb-8">
                <div className="relative">
                  <div className="w-20 h-20 rounded-[1.75rem] bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center text-slate-500 text-2xl font-black ring-4 ring-white shadow-xl group-hover:from-blue-600 group-hover:to-indigo-600 group-hover:text-white transition-all duration-500">
                    {emp.name.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full border-4 border-white ${emp.status === 'active' ? 'bg-green-500' : 'bg-red-500'}`}></div>
                </div>
                <div className="flex flex-col items-end gap-2">
                   <span className={`text-[9px] font-black uppercase tracking-widest px-3 py-1.5 rounded-full ${
                     emp.role === 'admin' ? 'bg-indigo-100 text-indigo-700' : 'bg-slate-100 text-slate-600'
                   }`}>
                     {emp.role}
                   </span>
                   <button 
                    onClick={() => handleDelete(emp.id)} 
                    className="w-10 h-10 rounded-2xl bg-red-50 text-red-600 opacity-0 group-hover:opacity-100 flex items-center justify-center transition-all hover:bg-red-600 hover:text-white"
                    title="Terminate Access"
                  >
                    <i className="fas fa-trash-alt text-xs"></i>
                  </button>
                </div>
              </div>

              <div className="mb-8">
                <h4 className="text-xl font-black text-slate-900 mb-1 group-hover:text-blue-600 transition-colors">{emp.name}</h4>
                <p className="text-xs text-slate-400 font-bold uppercase tracking-widest flex items-center gap-2">
                  <i className="fas fa-at text-[10px]"></i>
                  {emp.username}
                </p>
              </div>
              
              <div className="space-y-4">
                <div className="flex items-center text-xs text-slate-500 font-bold tracking-tight">
                  <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center mr-3">
                    <i className="fas fa-envelope-open text-[10px]"></i>
                  </div>
                  <span>{emp.email}</span>
                </div>
                <div className="flex items-center text-xs text-slate-500 font-bold tracking-tight">
                  <div className="w-8 h-8 rounded-xl bg-slate-50 flex items-center justify-center mr-3">
                    <i className="fas fa-key text-[10px]"></i>
                  </div>
                  <span className="font-mono opacity-50">••••••••</span>
                </div>
              </div>
            </div>

            <div className="mt-10 pt-8 border-t border-slate-50 flex items-center justify-between relative z-10">
              <div className="flex flex-col">
                <span className="text-[10px] text-slate-400 font-black uppercase tracking-tighter">Last Login</span>
                <span className="text-xs text-slate-800 font-bold">{emp.lastLogin}</span>
              </div>
              <span className="text-[10px] font-black text-slate-200 uppercase tracking-widest">
                ID: {emp.id}
              </span>
            </div>
          </div>
        ))}
      </div>

      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/80 backdrop-blur-xl p-6">
          <div className="bg-white rounded-[3.5rem] w-full max-w-xl overflow-hidden animate-slideUp shadow-2xl border border-white/20">
            <div className="p-12 bg-slate-950 text-white relative">
              <div className="absolute top-0 right-0 p-12">
                <button onClick={() => setIsModalOpen(false)} className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center hover:bg-white/20 transition-all">
                  <i className="fas fa-times text-lg"></i>
                </button>
              </div>
              <div className="w-16 h-16 rounded-3xl bg-blue-600 flex items-center justify-center mb-8 shadow-2xl shadow-blue-500/20">
                <i className="fas fa-user-lock text-2xl"></i>
              </div>
              <h3 className="text-3xl font-black tracking-tighter">New Personnel Link</h3>
              <p className="text-slate-400 text-xs font-black uppercase tracking-[0.4em] mt-3">Authorize Employee Credentials</p>
            </div>

            <form onSubmit={handleAdd} className="p-12 space-y-8 bg-white">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Legal Full Name</label>
                  <input 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({...formData, name: e.target.value})}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:ring-2 focus:ring-blue-500 focus:bg-white focus:outline-none font-bold text-slate-900 transition-all"
                    placeholder="Enter full name"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Access Role</label>
                  <select 
                    value={formData.role}
                    onChange={e => setFormData({...formData, role: e.target.value as any})}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:ring-2 focus:ring-blue-500 focus:bg-white focus:outline-none font-black text-slate-900 appearance-none bg-[url('data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIGZpbGw9Im5vbmUiIHZpZXdCb3g9IjAgMCAyNCAyNCIgc3Ryb2tlPSIjOTQ0M2I4IiBzdHJva2Utd2lkdGg9IjIiPjxwYXRoIGQ9Ik0xOSA5bC03IDctNy03Ii8+PC9zdmc+')] bg-no-repeat bg-[right_1.5rem_center] bg-[length:1rem]"
                  >
                    <option value="employee">Standard Employee</option>
                    <option value="admin">Super Administrator</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Unique Username</label>
                  <input 
                    type="text" 
                    value={formData.username}
                    onChange={e => setFormData({...formData, username: e.target.value})}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:ring-2 focus:ring-blue-500 focus:bg-white focus:outline-none font-bold text-slate-900 transition-all"
                    placeholder="e.g. j_doe"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Security Password</label>
                  <input 
                    type="password" 
                    value={formData.password}
                    onChange={e => setFormData({...formData, password: e.target.value})}
                    className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:ring-2 focus:ring-blue-500 focus:bg-white focus:outline-none font-bold text-slate-900 transition-all"
                    placeholder="••••••••"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Corporate Email Address</label>
                <input 
                  type="email" 
                  value={formData.email}
                  onChange={e => setFormData({...formData, email: e.target.value})}
                  className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-[1.5rem] focus:ring-2 focus:ring-blue-500 focus:bg-white focus:outline-none font-bold text-slate-900 transition-all"
                  placeholder="e.g. employee@nova.com"
                  required
                />
              </div>

              <button 
                type="submit"
                className="w-full bg-slate-950 hover:bg-blue-600 text-white py-6 rounded-[1.75rem] font-black text-sm uppercase tracking-[0.25em] shadow-2xl shadow-slate-300 transition-all flex items-center justify-center space-x-4 active:scale-95 group"
              >
                <i className="fas fa-fingerprint group-hover:rotate-12 transition-transform"></i>
                <span>Register Credentials</span>
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Employees;
