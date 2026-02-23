
import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Listing } from '../types';

interface ListingDetailProps {
  listings: Listing[];
}

const ListingDetail: React.FC<ListingDetailProps> = ({ listings }) => {
  const { slug } = useParams<{ slug: string }>();
  const [listing, setListing] = useState<Listing | null>(null);
  const [leadForm, setLeadForm] = useState({ name: '', email: '', phone: '', message: '' });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const found = listings.find(l => l.slug === slug);
    if (found) setListing(found);
    window.scrollTo(0, 0);
  }, [slug, listings]);

  const handleInquiry = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 5000);
    setLeadForm({ name: '', email: '', phone: '', message: '' });
  };

  if (!listing) return <div className="p-20 text-center">Listing not found.</div>;

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 md:py-12 animate-in fade-in">
      <nav className="flex text-sm text-gray-500 mb-8" aria-label="Breadcrumb">
        <ol className="flex items-center space-x-2">
          <li><Link to="/" className="hover:text-primary">Home</Link></li>
          <li className="flex items-center space-x-2">
            <i className="fa-solid fa-chevron-right text-[10px]"></i>
            <Link to={`/category/${listing.category_id}`} className="hover:text-primary">{listing.category_name || 'Category'}</Link>
          </li>
          <li className="flex items-center space-x-2">
            <i className="fa-solid fa-chevron-right text-[10px]"></i>
            <span className="text-gray-900 font-medium">{listing.name}</span>
          </li>
        </ol>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        {/* Left: Listing Info */}
        <div className="lg:col-span-2 space-y-8">
          {/* Header */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex flex-wrap items-start justify-between gap-4 mb-4">
              <div>
                <div className="flex items-center gap-3 mb-2">
                  <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900">{listing.name}</h1>
                  {listing.is_verified && (
                    <div className="group relative">
                      <i className="fa-solid fa-circle-check text-verified text-2xl"></i>
                      <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 hidden group-hover:block bg-gray-900 text-white text-[10px] py-1 px-2 rounded whitespace-nowrap">
                        Verified Business
                      </div>
                    </div>
                  )}
                </div>
                <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500">
                  <span className="flex items-center gap-1.5 bg-blue-50 text-primary px-3 py-1 rounded-full font-semibold">
                    <i className={`fa-solid ${listing.is_featured ? 'fa-crown' : 'fa-tag'}`}></i>
                    {listing.category_name || 'Business'}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <i className="fa-solid fa-location-dot"></i>
                    {listing.address}
                  </span>
                </div>
              </div>
              <div className="flex gap-3">
                <button className="p-3 bg-gray-50 text-gray-600 rounded-xl hover:bg-gray-100 transition shadow-sm border border-gray-200">
                  <i className="fa-regular fa-heart"></i>
                </button>
                <button className="p-3 bg-gray-50 text-gray-600 rounded-xl hover:bg-gray-100 transition shadow-sm border border-gray-200">
                  <i className="fa-solid fa-share-nodes"></i>
                </button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-8">
              <a href={`tel:${listing.phone}`} className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-blue-50 hover:border-blue-200 transition group">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition">
                  <i className="fa-solid fa-phone"></i>
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">Phone Number</div>
                  <div className="font-bold text-gray-800">{listing.phone}</div>
                </div>
              </a>
              <a href={`https://wa.me/${listing.whatsapp}`} target="_blank" className="flex items-center gap-4 p-4 rounded-xl border border-gray-100 bg-gray-50 hover:bg-green-50 hover:border-green-200 transition group">
                <div className="w-12 h-12 bg-white rounded-lg flex items-center justify-center text-green-500 shadow-sm group-hover:bg-green-500 group-hover:text-white transition">
                  <i className="fa-brands fa-whatsapp"></i>
                </div>
                <div>
                  <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">WhatsApp</div>
                  <div className="font-bold text-gray-800">Chat with Business</div>
                </div>
              </a>
            </div>
          </div>

          {/* Gallery */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-6 flex items-center gap-2">
              <i className="fa-solid fa-image text-gray-400"></i> Gallery
            </h2>
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {[1, 2, 3, 4, 5, 6].map(i => (
                <div key={i} className="aspect-video rounded-xl overflow-hidden cursor-pointer group relative">
                  <img 
                    src={i === 1 && listing.primary_image ? listing.primary_image : `https://picsum.photos/seed/${listing.id}-${i}/600/400`} 
                    alt="Business" 
                    className="w-full h-full object-cover group-hover:scale-110 transition duration-500"
                  />
                  <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
              ))}
            </div>
          </div>

          {/* Description */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <h2 className="text-xl font-bold mb-4">About the Business</h2>
            <p className="text-gray-600 leading-relaxed whitespace-pre-wrap">
              {listing.description}
            </p>
          </div>

          {/* Reviews */}
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold">Reviews</h2>
              <button className="text-primary font-bold hover:underline">Write a Review</button>
            </div>
            <div className="space-y-6">
              {[1, 2].map(r => (
                <div key={r} className="border-b border-gray-50 pb-6 last:border-0 last:pb-0">
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-blue-100 text-primary font-bold flex items-center justify-center rounded-full">
                        {r === 1 ? 'AK' : 'SM'}
                      </div>
                      <div>
                        <div className="font-bold text-gray-800">{r === 1 ? 'Ahmed Khan' : 'Sajid Mehmood'}</div>
                        <div className="text-xs text-gray-400">2 months ago</div>
                      </div>
                    </div>
                    <div className="flex text-amber-400 text-sm">
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                      <i className="fa-solid fa-star"></i>
                    </div>
                  </div>
                  <p className="text-gray-600 text-sm italic">
                    "Excellent service and high quality products. Highly recommended for everyone in Gujar Khan!"
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Right: Sidebar / Lead Form */}
        <div className="space-y-8">
          {/* Inquiry Form */}
          <div className="bg-white rounded-2xl p-6 shadow-xl border border-gray-100 sticky top-24">
            <h3 className="text-xl font-bold mb-2">Direct Inquiry</h3>
            <p className="text-sm text-gray-500 mb-6">Interested? Send a message directly to the owner.</p>
            
            {submitted ? (
              <div className="bg-green-50 text-green-700 p-6 rounded-xl text-center border border-green-100">
                <i className="fa-solid fa-circle-check text-4xl mb-4"></i>
                <h4 className="font-bold text-lg mb-2">Message Sent!</h4>
                <p className="text-sm">The business owner will contact you shortly.</p>
              </div>
            ) : (
              <form onSubmit={handleInquiry} className="space-y-4">
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Full Name</label>
                  <input 
                    type="text" 
                    required 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition text-sm"
                    placeholder="John Doe"
                    value={leadForm.name}
                    onChange={e => setLeadForm({...leadForm, name: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Phone Number</label>
                  <input 
                    type="tel" 
                    required 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition text-sm"
                    placeholder="+92 3XX XXXXXXX"
                    value={leadForm.phone}
                    onChange={e => setLeadForm({...leadForm, phone: e.target.value})}
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1">Message</label>
                  <textarea 
                    rows={4} 
                    required 
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition text-sm"
                    placeholder="I am interested in your services..."
                    value={leadForm.message}
                    onChange={e => setLeadForm({...leadForm, message: e.target.value})}
                  ></textarea>
                </div>
                <button type="submit" className="w-full bg-primary hover:bg-blue-800 text-white font-bold py-4 rounded-xl shadow-lg transition flex items-center justify-center gap-2">
                  <i className="fa-solid fa-paper-plane"></i> Send Inquiry
                </button>
              </form>
            )}

            <div className="mt-8 pt-8 border-t">
              <h4 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
                <i className="fa-solid fa-map"></i> Location
              </h4>
              <div className="aspect-square bg-gray-100 rounded-xl overflow-hidden relative border border-gray-100">
                <img src="https://picsum.photos/seed/map/400/400" className="w-full h-full object-cover grayscale opacity-50" alt="Map" />
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="bg-white p-3 rounded-full shadow-2xl">
                    <i className="fa-solid fa-location-dot text-primary text-2xl"></i>
                  </div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 bg-white/90 backdrop-blur-sm p-3 rounded-lg text-[10px] text-gray-600 font-medium">
                  {listing.address}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ListingDetail;
