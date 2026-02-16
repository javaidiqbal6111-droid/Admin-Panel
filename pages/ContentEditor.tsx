
import React, { useState } from 'react';
import { SiteContent } from '../types';
import { geminiService } from '../services/geminiService';

interface ContentEditorProps {
  content: SiteContent;
  onUpdate: (content: SiteContent) => void;
}

const ContentEditor: React.FC<ContentEditorProps> = ({ content, onUpdate }) => {
  const [formData, setFormData] = useState<SiteContent>(content);
  const [isGenerating, setIsGenerating] = useState(false);
  const [activeSection, setActiveSection] = useState<'homepage' | 'about' | 'contact'>('homepage');

  const handleSave = () => {
    onUpdate(formData);
    alert('Website content updated successfully!');
  };

  const generateSlogan = async () => {
    setIsGenerating(true);
    const slogan = await geminiService.generateMarketingSlogan(formData.homeBannerSubtext);
    setFormData(prev => ({ ...prev, homeBannerText: slogan }));
    setIsGenerating(false);
  };

  const sections = [
    { id: 'homepage', label: 'Homepage', icon: 'fa-home' },
    { id: 'about', label: 'About Us', icon: 'fa-info-circle' },
    { id: 'contact', label: 'Contact & Footer', icon: 'fa-envelope' },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 animate-fadeIn">
      {/* Sidebar Nav */}
      <div className="lg:col-span-1 space-y-2">
        {sections.map(s => (
          <button
            key={s.id}
            onClick={() => setActiveSection(s.id as any)}
            className={`w-full flex items-center p-4 rounded-xl font-medium transition-all ${
              activeSection === s.id 
                ? 'bg-white shadow-sm border-l-4 border-blue-600 text-blue-600' 
                : 'text-slate-500 hover:bg-white hover:text-slate-800'
            }`}
          >
            <i className={`fas ${s.icon} w-6`}></i>
            <span>{s.label}</span>
          </button>
        ))}
        <div className="pt-6">
          <button 
            onClick={handleSave}
            className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-xl font-bold shadow-lg shadow-blue-200 transition-all active:scale-95"
          >
            Save Changes
          </button>
        </div>
      </div>

      {/* Form Area */}
      <div className="lg:col-span-3 bg-white p-8 rounded-2xl shadow-sm border border-slate-100 space-y-8">
        {activeSection === 'homepage' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-bold text-slate-800">Homepage Banner</h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between">
                  <label className="text-sm font-semibold text-slate-700">Main Title</label>
                  <button onClick={generateSlogan} disabled={isGenerating} className="text-xs text-blue-600 font-medium hover:underline">
                    {isGenerating ? 'Wait...' : 'AI Remix Title'}
                  </button>
                </div>
                <input 
                  type="text" 
                  value={formData.homeBannerText}
                  onChange={e => setFormData({...formData, homeBannerText: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-700">Subtitle</label>
                <textarea 
                  value={formData.homeBannerSubtext}
                  onChange={e => setFormData({...formData, homeBannerSubtext: e.target.value})}
                  rows={2}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-700">Banner Image URL</label>
                <div className="flex space-x-4 items-start">
                   <div className="flex-1">
                     <input 
                      type="text" 
                      value={formData.homeBannerImage}
                      onChange={e => setFormData({...formData, homeBannerImage: e.target.value})}
                      className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                    />
                   </div>
                   <img src={formData.homeBannerImage} className="w-32 h-20 rounded-lg object-cover border border-slate-200 shadow-sm" alt="Preview" />
                </div>
              </div>
            </div>
          </div>
        )}

        {activeSection === 'about' && (
          <div className="space-y-6 animate-fadeIn">
            <h3 className="text-xl font-bold text-slate-800">About Section</h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-700">About Text</label>
                <textarea 
                  value={formData.aboutText}
                  onChange={e => setFormData({...formData, aboutText: e.target.value})}
                  rows={8}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500 leading-relaxed"
                />
              </div>
            </div>
          </div>
        )}

        {activeSection === 'contact' && (
          <div className="space-y-8 animate-fadeIn">
            <div className="space-y-6">
              <h3 className="text-xl font-bold text-slate-800">Contact Information</h3>
              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Support Email</label>
                  <input 
                    type="email" 
                    value={formData.contactEmail}
                    onChange={e => setFormData({...formData, contactEmail: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Phone</label>
                  <input 
                    type="text" 
                    value={formData.contactPhone}
                    onChange={e => setFormData({...formData, contactPhone: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div className="col-span-2 space-y-1">
                  <label className="text-sm font-semibold text-slate-700">Physical Address</label>
                  <input 
                    type="text" 
                    value={formData.contactAddress}
                    onChange={e => setFormData({...formData, contactAddress: e.target.value})}
                    className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>

            <div className="pt-6 border-t border-slate-100 space-y-4">
              <h3 className="text-xl font-bold text-slate-800">Footer</h3>
              <div className="space-y-1">
                <label className="text-sm font-semibold text-slate-700">Footer Text</label>
                <input 
                  type="text" 
                  value={formData.footerText}
                  onChange={e => setFormData({...formData, footerText: e.target.value})}
                  className="w-full px-4 py-2 border border-slate-200 rounded-lg focus:ring-2 focus:ring-blue-500"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default ContentEditor;
