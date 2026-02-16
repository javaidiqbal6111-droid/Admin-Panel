
import React, { useState } from 'react';
import { StoreSettings } from '../types';

interface SettingsProps {
  settings: StoreSettings;
  onUpdate: (settings: StoreSettings) => void;
}

const Settings: React.FC<SettingsProps> = ({ settings, onUpdate }) => {
  const [formData, setFormData] = useState(settings);
  const [passwords, setPasswords] = useState({ current: '', next: '', confirm: '' });

  const handleUpdateSettings = (e: React.FormEvent) => {
    e.preventDefault();
    onUpdate(formData);
    alert('Settings saved!');
  };

  const handleChangePassword = (e: React.FormEvent) => {
    e.preventDefault();
    if (passwords.next !== passwords.confirm) {
      alert('Passwords do not match!');
      return;
    }
    alert('Password updated successfully (simulated)');
    setPasswords({ current: '', next: '', confirm: '' });
  };

  return (
    <div className="max-w-4xl mx-auto space-y-12 animate-fadeIn">
      {/* Store Settings */}
      <section className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100">
          <h3 className="text-xl font-bold text-slate-800">Store Identity</h3>
          <p className="text-sm text-slate-500 mt-1">Configure your primary business information.</p>
        </div>
        <form onSubmit={handleUpdateSettings} className="p-8 space-y-6">
          <div className="grid grid-cols-2 gap-8">
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-700">Store Name</label>
              <input 
                type="text" 
                value={formData.storeName}
                onChange={e => setFormData({...formData, storeName: e.target.value})}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-700">Administrator Email</label>
              <input 
                type="email" 
                value={formData.adminEmail}
                onChange={e => setFormData({...formData, adminEmail: e.target.value})}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="pt-4 flex justify-end">
            <button type="submit" className="bg-slate-900 text-white px-8 py-2 rounded-lg font-bold hover:bg-slate-800 transition-colors">
              Save Store Info
            </button>
          </div>
        </form>
      </section>

      {/* Security */}
      <section className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100">
          <h3 className="text-xl font-bold text-slate-800">Account Security</h3>
          <p className="text-sm text-slate-500 mt-1">Update your administrative credentials.</p>
        </div>
        <form onSubmit={handleChangePassword} className="p-8 space-y-6">
          <div className="space-y-1 max-w-md">
            <label className="text-sm font-semibold text-slate-700">Current Password</label>
            <input 
              type="password" 
              value={passwords.current}
              onChange={e => setPasswords({...passwords, current: e.target.value})}
              className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <div className="grid grid-cols-2 gap-8 max-w-2xl">
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-700">New Password</label>
              <input 
                type="password" 
                value={passwords.next}
                onChange={e => setPasswords({...passwords, next: e.target.value})}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
            <div className="space-y-1">
              <label className="text-sm font-semibold text-slate-700">Confirm New Password</label>
              <input 
                type="password" 
                value={passwords.confirm}
                onChange={e => setPasswords({...passwords, confirm: e.target.value})}
                className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="pt-4 flex justify-end">
            <button type="submit" className="bg-red-600 text-white px-8 py-2 rounded-lg font-bold hover:bg-red-700 transition-colors">
              Update Password
            </button>
          </div>
        </form>
      </section>
    </div>
  );
};

export default Settings;
