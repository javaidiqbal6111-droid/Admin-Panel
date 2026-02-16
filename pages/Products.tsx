
import React, { useState, useRef } from 'react';
import { Product, ProductStatus } from '../types';
import { geminiService } from '../services/geminiService';

interface ProductsProps {
  products: Product[];
  onUpdate: (products: Product[]) => void;
}

const Products: React.FC<ProductsProps> = ({ products, onUpdate }) => {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [isGenerating, setIsGenerating] = useState(false);
  const [imageSource, setImageSource] = useState<'url' | 'upload'>('url');
  const fileInputRef = useRef<HTMLInputElement>(null);
  
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: 0,
    stock: 0,
    category: '',
    status: ProductStatus.ACTIVE,
    imageUrl: ''
  });

  const openModal = (product?: Product) => {
    if (product) {
      setEditingProduct(product);
      setFormData({
        name: product.name,
        description: product.description,
        price: product.price,
        stock: product.stock,
        category: product.category,
        status: product.status,
        imageUrl: product.images[0] || ''
      });
      // Detect if the existing image looks like a base64 upload or a URL
      setImageSource(product.images[0]?.startsWith('data:') ? 'upload' : 'url');
    } else {
      setEditingProduct(null);
      setFormData({
        name: '',
        description: '',
        price: 0,
        stock: 0,
        category: '',
        status: ProductStatus.ACTIVE,
        imageUrl: `https://picsum.photos/seed/${Math.random()}/400/400`
      });
      setImageSource('url');
    }
    setIsModalOpen(true);
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData(prev => ({ ...prev, imageUrl: reader.result as string }));
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSave = () => {
    if (!formData.name || !formData.category) {
      alert("Please enter a name and category.");
      return;
    }

    let newProducts = [...products];
    if (editingProduct) {
      newProducts = products.map(p => p.id === editingProduct.id ? {
        ...p,
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        images: [formData.imageUrl]
      } : p);
    } else {
      const newProduct: Product = {
        id: Date.now().toString(),
        ...formData,
        price: Number(formData.price),
        stock: Number(formData.stock),
        images: [formData.imageUrl],
        createdAt: new Date().toISOString()
      };
      newProducts.unshift(newProduct);
    }
    onUpdate(newProducts);
    setIsModalOpen(false);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('Confirm product deletion? This action is irreversible.')) {
      onUpdate(products.filter(p => p.id !== id));
    }
  };

  const generateAI = async () => {
    if (!formData.name || !formData.category) {
      alert("Please provide a product name and category first!");
      return;
    }
    setIsGenerating(true);
    const desc = await geminiService.generateProductDescription(formData.name, formData.category);
    setFormData(prev => ({ ...prev, description: desc }));
    setIsGenerating(false);
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div className="relative group w-full sm:w-auto">
          <input 
            type="text" 
            placeholder="Filter products..." 
            className="pl-10 pr-4 py-2.5 bg-white border border-slate-200 rounded-xl focus:ring-2 focus:ring-blue-500 focus:outline-none w-full sm:w-80 text-sm shadow-sm transition-all group-hover:border-slate-300"
          />
          <i className="fas fa-search absolute left-3.5 top-3.5 text-slate-400 group-hover:text-blue-500 transition-colors"></i>
        </div>
        <button 
          onClick={() => openModal()}
          className="bg-slate-900 hover:bg-slate-800 text-white px-5 py-2.5 rounded-xl font-bold transition-all flex items-center space-x-2 shadow-lg shadow-slate-200 active:scale-95"
        >
          <i className="fas fa-plus text-xs"></i>
          <span>New Product</span>
        </button>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead className="bg-slate-50/50 border-b border-slate-100">
              <tr>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Inventory Item</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Category</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Price</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-center">In Stock</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest">Status</th>
                <th className="px-6 py-4 text-[10px] font-black text-slate-400 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-slate-50/30 transition-colors group">
                  <td className="px-6 py-4">
                    <div className="flex items-center space-x-4">
                      <div className="relative">
                        <img src={product.images[0]} alt={product.name} className="w-14 h-14 rounded-xl object-cover bg-slate-100 ring-1 ring-slate-100 group-hover:ring-blue-100 transition-all" />
                        {product.stock === 0 && (
                          <div className="absolute inset-0 bg-red-500/10 flex items-center justify-center rounded-xl">
                            <i className="fas fa-times text-red-500 text-xs shadow-sm"></i>
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-bold text-slate-900 group-hover:text-blue-600 transition-colors">{product.name}</p>
                        <p className="text-[11px] text-slate-400 line-clamp-1 max-w-xs uppercase font-medium">{product.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2.5 py-1 bg-slate-100 text-slate-600 rounded-lg text-xs font-bold">{product.category}</span>
                  </td>
                  <td className="px-6 py-4 font-black text-slate-900">${product.price.toFixed(2)}</td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex flex-col items-center">
                      <span className={`text-sm font-black ${product.stock < 10 ? 'text-red-500' : 'text-slate-800'}`}>
                        {product.stock}
                      </span>
                      <div className="w-12 h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                        <div className={`h-full ${product.stock < 10 ? 'bg-red-500' : 'bg-green-500'}`} style={{ width: `${Math.min(product.stock * 2, 100)}%` }}></div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className={`text-[10px] uppercase font-black px-3 py-1 rounded-full ${
                      product.status === ProductStatus.ACTIVE ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-400'
                    }`}>
                      {product.status}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex justify-end space-x-2 opacity-0 group-hover:opacity-100 transition-opacity">
                      <button onClick={() => openModal(product)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-blue-50 text-blue-600 hover:bg-blue-600 hover:text-white transition-all">
                        <i className="fas fa-pen text-xs"></i>
                      </button>
                      <button onClick={() => handleDelete(product.id)} className="w-8 h-8 flex items-center justify-center rounded-lg bg-red-50 text-red-600 hover:bg-red-600 hover:text-white transition-all">
                        <i className="fas fa-trash-alt text-xs"></i>
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Product Management Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 backdrop-blur-md p-4 sm:p-6 overflow-y-auto">
          <div className="bg-white rounded-[2.5rem] shadow-2xl w-full max-w-4xl overflow-hidden animate-slideUp border border-white/20">
            <div className="px-10 py-8 bg-slate-900 text-white flex justify-between items-center relative overflow-hidden">
               {/* Decorative background circle */}
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-500/20 blur-[80px] rounded-full translate-x-1/2 -translate-y-1/2"></div>
               
               <div className="relative z-10">
                 <h3 className="text-2xl font-black tracking-tight">{editingProduct ? 'Update Inventory' : 'Add New Inventory'}</h3>
                 <p className="text-slate-400 text-sm font-medium uppercase tracking-widest mt-1">
                   {editingProduct ? `Serial: ${editingProduct.id}` : 'Nova System Registry'}
                 </p>
               </div>
               <button onClick={() => setIsModalOpen(false)} className="relative z-10 w-10 h-10 flex items-center justify-center rounded-full bg-white/10 hover:bg-white/20 transition-all">
                 <i className="fas fa-times"></i>
               </button>
            </div>
            
            <div className="flex flex-col lg:flex-row divide-y lg:divide-y-0 lg:divide-x divide-slate-100">
              {/* Image Section */}
              <div className="lg:w-1/3 p-10 bg-slate-50/50 space-y-8">
                <div className="space-y-4">
                  <h4 className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Product Visualization</h4>
                  <div className="relative aspect-square rounded-3xl overflow-hidden bg-white shadow-xl group border-2 border-white">
                    <img 
                      src={formData.imageUrl || 'https://via.placeholder.com/400?text=No+Image'} 
                      alt="Preview" 
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-4">
                       <button onClick={() => fileInputRef.current?.click()} className="w-10 h-10 rounded-full bg-white text-slate-900 flex items-center justify-center hover:scale-110 transition-transform">
                         <i className="fas fa-camera"></i>
                       </button>
                    </div>
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="flex rounded-2xl bg-slate-200 p-1">
                    <button 
                      onClick={() => setImageSource('url')}
                      className={`flex-1 py-2 text-[10px] font-black uppercase tracking-tighter rounded-xl transition-all ${imageSource === 'url' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      Use URL
                    </button>
                    <button 
                      onClick={() => setImageSource('upload')}
                      className={`flex-1 py-2 text-[10px] font-black uppercase tracking-tighter rounded-xl transition-all ${imageSource === 'upload' ? 'bg-white text-slate-900 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                    >
                      Local Upload
                    </button>
                  </div>

                  {imageSource === 'url' ? (
                    <div className="space-y-2">
                      <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Remote Endpoint</label>
                      <input 
                        type="text" 
                        value={formData.imageUrl}
                        onChange={e => setFormData({...formData, imageUrl: e.target.value})}
                        className="w-full px-4 py-3 bg-white border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-xs"
                        placeholder="https://images.unsplash.com/..."
                      />
                    </div>
                  ) : (
                    <div className="space-y-2">
                       <label className="text-[10px] font-bold text-slate-500 uppercase tracking-widest ml-1">Manual Selection</label>
                       <input 
                        type="file" 
                        ref={fileInputRef}
                        accept="image/*"
                        onChange={handleFileChange}
                        className="hidden"
                      />
                      <button 
                        onClick={() => fileInputRef.current?.click()}
                        className="w-full py-4 border-2 border-dashed border-slate-300 rounded-2xl text-slate-400 hover:border-blue-400 hover:text-blue-500 transition-all flex flex-col items-center justify-center gap-2 group bg-white"
                      >
                        <i className="fas fa-upload text-xl group-hover:bounce"></i>
                        <span className="text-[10px] font-bold uppercase tracking-widest">Select Image File</span>
                      </button>
                      <p className="text-[9px] text-slate-400 text-center italic mt-2">Maximum file size: 5MB</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Details Section */}
              <div className="flex-1 p-10 space-y-8">
                <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Product Title</label>
                    <input 
                      type="text" 
                      value={formData.name}
                      onChange={e => setFormData({...formData, name: e.target.value})}
                      className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-bold text-slate-900"
                      placeholder="e.g. Hyper-X Drone"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Category Registry</label>
                    <input 
                      type="text" 
                      value={formData.category}
                      onChange={e => setFormData({...formData, category: e.target.value})}
                      className="w-full px-5 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-bold text-slate-900"
                      placeholder="e.g. Tech, Gear, Home"
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center mb-1">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Product Manifest</label>
                    <button 
                      onClick={generateAI}
                      disabled={isGenerating}
                      className="px-3 py-1 bg-blue-50 text-blue-600 rounded-full text-[9px] font-black uppercase tracking-widest flex items-center space-x-2 hover:bg-blue-600 hover:text-white transition-all disabled:opacity-50"
                    >
                      <i className={`fas fa-sparkles ${isGenerating ? 'animate-spin' : ''}`}></i>
                      <span>{isGenerating ? 'Analyzing...' : 'Gemini AI Autofill'}</span>
                    </button>
                  </div>
                  <textarea 
                    value={formData.description}
                    onChange={e => setFormData({...formData, description: e.target.value})}
                    rows={4}
                    className="w-full px-5 py-4 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none text-sm leading-relaxed text-slate-600"
                    placeholder="Describe the product specifications and benefits..."
                  />
                </div>

                <div className="grid grid-cols-3 gap-8">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Market Price ($)</label>
                    <div className="relative">
                       <span className="absolute left-4 top-1/2 -translate-y-1/2 font-black text-slate-400">$</span>
                       <input 
                        type="number" 
                        value={formData.price}
                        onChange={e => setFormData({...formData, price: Number(e.target.value)})}
                        className="w-full pl-8 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-black text-slate-900"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Units Available</label>
                    <input 
                      type="number" 
                      value={formData.stock}
                      onChange={e => setFormData({...formData, stock: Number(e.target.value)})}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-black text-slate-900"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest ml-1">Public Availability</label>
                    <select 
                      value={formData.status}
                      onChange={e => setFormData({...formData, status: e.target.value as ProductStatus})}
                      className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-2xl focus:ring-2 focus:ring-blue-500 focus:outline-none font-black text-slate-900 appearance-none bg-no-repeat bg-[right_1rem_center]"
                      style={{ backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' fill='none' viewBox='0 0 24 24' stroke='currentColor'%3E%3Cpath stroke-linecap='round' stroke-linejoin='round' stroke-width='2' d='M19 9l-7 7-7-7'%3E%3C/path%3E%3C/svg%3E")`, backgroundSize: '1em' }}
                    >
                      <option value={ProductStatus.ACTIVE}>Live</option>
                      <option value={ProductStatus.HIDDEN}>Hidden</option>
                    </select>
                  </div>
                </div>

                <div className="pt-8 flex gap-4">
                  <button 
                    onClick={() => setIsModalOpen(false)}
                    className="flex-1 px-8 py-4 text-[11px] font-black uppercase tracking-widest text-slate-500 hover:text-slate-800 transition-colors bg-slate-100 hover:bg-slate-200 rounded-2xl"
                  >
                    Discard Changes
                  </button>
                  <button 
                    onClick={handleSave}
                    className="flex-[2] bg-slate-900 hover:bg-slate-800 text-white px-8 py-4 rounded-2xl font-black text-[11px] uppercase tracking-[0.2em] shadow-2xl shadow-slate-300 transition-all active:scale-95 flex items-center justify-center space-x-3"
                  >
                    <i className="fas fa-check-circle"></i>
                    <span>Commit to Database</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Products;
