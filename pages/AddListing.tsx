
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import { supabase } from '../lib/supabase';

const AddListing: React.FC<{ onAdd?: (listing: any) => void }> = ({ onAdd }) => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    category_id: CATEGORIES[0].id,
    description: '',
    address: '',
    phone: '',
    whatsapp: '',
    website: '',
  });

  const generateSlug = (name: string) => {
    return name
      .toLowerCase()
      .replace(/[^\w ]+/g, '')
      .replace(/ +/g, '-');
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const slug = generateSlug(formData.name);
    const newListing = {
      ...formData,
      slug,
      status: 'pending',
      is_verified: false,
      is_featured: false,
      views_count: 0,
      created_at: new Date().toISOString(),
      primary_image: `https://picsum.photos/seed/${slug}/600/400`,
    };

    try {
      // Production path: Insert into Supabase
      const { data, error } = await supabase
        .from('listings')
        .insert([newListing])
        .select();

      if (error) throw error;

      // Local state update for immediate feedback in demo
      if (onAdd) onAdd(data ? data[0] : newListing);
      
      alert('Business submitted successfully! It will appear after admin approval.');
      navigate('/');
    } catch (err) {
      console.error('Error adding listing:', err);
      // Fallback for demo if Supabase isn't configured yet
      if (onAdd) onAdd(newListing);
      alert('Listing added to local session (Demo Mode). For production, ensure Supabase env variables are set.');
      navigate('/');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-3xl mx-auto px-4 py-12 animate-in fade-in slide-in-from-bottom-4">
      <div className="bg-white rounded-3xl shadow-xl border border-gray-100 overflow-hidden">
        <div className="bg-primary p-8 text-white">
          <h1 className="text-3xl font-extrabold mb-2">Register Your Business</h1>
          <p className="text-blue-100">Join the largest business directory in Gujar Khan and reach thousands of customers.</p>
        </div>
        
        <form onSubmit={handleSubmit} className="p-8 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Business Name *</label>
              <input 
                type="text" 
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition"
                placeholder="e.g. Gujar Khan Sweets"
                value={formData.name}
                onChange={e => setFormData({...formData, name: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Category *</label>
              <select 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition"
                value={formData.category_id}
                onChange={e => setFormData({...formData, category_id: e.target.value})}
              >
                {CATEGORIES.map(cat => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Phone Number *</label>
              <input 
                type="tel" 
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition"
                placeholder="+92 300 1234567"
                value={formData.phone}
                onChange={e => setFormData({...formData, phone: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">WhatsApp Number</label>
              <input 
                type="tel" 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition"
                placeholder="923001234567"
                value={formData.whatsapp}
                onChange={e => setFormData({...formData, whatsapp: e.target.value})}
              />
            </div>

            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">Website (Optional)</label>
              <input 
                type="url" 
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition"
                placeholder="https://example.com"
                value={formData.website}
                onChange={e => setFormData({...formData, website: e.target.value})}
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Business Address *</label>
              <input 
                type="text" 
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition"
                placeholder="e.g. Shop #4, Main Bazar, Gujar Khan"
                value={formData.address}
                onChange={e => setFormData({...formData, address: e.target.value})}
              />
            </div>

            <div className="col-span-2">
              <label className="block text-sm font-bold text-gray-700 mb-2">Description *</label>
              <textarea 
                rows={5}
                required
                className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 focus:ring-2 focus:ring-primary outline-none transition"
                placeholder="Tell customers what makes your business special..."
                value={formData.description}
                onChange={e => setFormData({...formData, description: e.target.value})}
              ></textarea>
            </div>
          </div>

          <div className="pt-6">
            <button 
              type="submit" 
              disabled={loading}
              className={`w-full bg-primary text-white font-bold py-5 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 ${loading ? 'opacity-70 cursor-not-allowed' : 'hover:bg-blue-800 transform hover:-translate-y-1'}`}
            >
              {loading ? (
                <>
                  <i className="fa-solid fa-circle-notch animate-spin"></i>
                  Submitting...
                </>
              ) : (
                <>
                  <i className="fa-solid fa-rocket"></i>
                  Submit Listing for Review
                </>
              )}
            </button>
            <p className="text-center text-xs text-gray-400 mt-4">
              By submitting, you agree to our Terms of Service and Privacy Policy.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddListing;
