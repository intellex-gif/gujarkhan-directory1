
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import BusinessCard from '../components/BusinessCard';
import { Listing } from '../types';

interface HomeProps {
  listings: Listing[];
}

const Home: React.FC<HomeProps> = ({ listings }) => {
  const [searchTerm, setSearchTerm] = useState('');
  
  const featuredListings = listings.filter(l => l.is_featured);
  const verifiedListings = listings.filter(l => l.is_verified && !l.is_featured);
  const regularListings = listings.filter(l => !l.is_verified && !l.is_featured);

  return (
    <div className="space-y-16 animate-in fade-in duration-500">
      {/* Hero Section */}
      <section className="relative h-[500px] flex items-center justify-center text-white">
        <div className="absolute inset-0 z-0">
          <img 
            src="https://images.unsplash.com/photo-1577083552431-6e5fd01aa342?q=80&w=2000&auto=format&fit=crop" 
            className="w-full h-full object-cover brightness-50"
            alt="Gujar Khan"
          />
        </div>
        
        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <h1 className="text-4xl md:text-6xl font-extrabold mb-6 drop-shadow-lg">
            Find Anything in <span className="text-primary-light">Gujar Khan</span>
          </h1>
          <p className="text-xl mb-10 text-gray-200">
            Connecting you with the most reliable local businesses, services, and professionals.
          </p>
          
          <div className="bg-white rounded-2xl p-2 md:p-3 shadow-2xl flex flex-col md:flex-row gap-2 max-w-3xl mx-auto">
            <div className="flex-grow flex items-center px-4 border-b md:border-b-0 md:border-r border-gray-100 py-3">
              <i className="fa-solid fa-magnifying-glass text-gray-400 mr-3"></i>
              <input 
                type="text" 
                placeholder="What are you looking for?"
                className="w-full focus:outline-none text-gray-800"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
            </div>
            <div className="w-full md:w-auto px-4 flex items-center py-3">
              <i className="fa-solid fa-location-crosshairs text-gray-400 mr-3"></i>
              <select className="bg-transparent focus:outline-none text-gray-800 w-full cursor-pointer">
                <option>All Locations</option>
                <option>Main Bazar</option>
                <option>GT Road</option>
                <option>Tehsil Road</option>
              </select>
            </div>
            <button className="bg-primary hover:bg-blue-800 transition text-white px-8 py-4 rounded-xl font-bold text-lg">
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Categories Grid */}
      <section id="categories" className="max-w-7xl mx-auto px-4">
        <div className="flex justify-between items-end mb-10">
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-2">Browse Categories</h2>
            <p className="text-gray-500">Discover businesses by industry</p>
          </div>
          <Link to="/categories" className="text-primary font-semibold hover:underline flex items-center gap-1">
            View All <i className="fa-solid fa-arrow-right text-xs"></i>
          </Link>
        </div>
        
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4">
          {CATEGORIES.map(cat => (
            <Link 
              key={cat.id} 
              to={`/category/${cat.slug}`}
              className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-md hover:border-primary/20 transition-all text-center group"
            >
              <div className="w-16 h-16 bg-blue-50 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                <i className={`fa-solid ${cat.icon} text-2xl`}></i>
              </div>
              <h3 className="font-bold text-gray-800 group-hover:text-primary transition">{cat.name}</h3>
              <p className="text-sm text-gray-400 mt-1">{cat.listing_count} Listings</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Featured Listings */}
      {featuredListings.length > 0 && (
        <section className="bg-white py-16">
          <div className="max-w-7xl mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-4">
              <div>
                <span className="bg-amber-100 text-amber-600 text-xs font-bold px-3 py-1 rounded-full uppercase tracking-widest mb-3 inline-block">
                  Premium Partners
                </span>
                <h2 className="text-3xl font-bold text-gray-900 mb-2">Featured Businesses</h2>
                <p className="text-gray-500">Top-rated and highly recommended establishments in Gujar Khan</p>
              </div>
              <Link to="/featured" className="text-amber-600 font-semibold hover:underline flex items-center gap-1">
                Explore Featured <i className="fa-solid fa-crown text-xs"></i>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredListings.map(listing => (
                <BusinessCard key={listing.id} listing={listing} />
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Verified Section */}
      <section className="max-w-7xl mx-auto px-4 pb-16">
        <div className="bg-gradient-to-br from-blue-700 to-primary rounded-3xl p-8 md:p-12 text-white relative overflow-hidden shadow-xl mb-12">
          <div className="relative z-10 flex flex-col md:flex-row items-center gap-8">
            <div className="md:w-2/3">
              <h2 className="text-3xl md:text-4xl font-extrabold mb-4">Trust Matters. Shop Verified.</h2>
              <p className="text-blue-100 text-lg mb-8 max-w-xl">
                We manually verify business licenses and physical addresses to ensure you're dealing with legitimate service providers. Look for the blue tick!
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/add-listing" className="bg-white text-primary px-8 py-3 rounded-xl font-bold shadow-lg hover:bg-blue-50 transition">
                  Get My Business Verified
                </Link>
                <Link to="/about-verification" className="bg-blue-600/30 backdrop-blur-md border border-white/20 text-white px-8 py-3 rounded-xl font-bold hover:bg-blue-600/50 transition">
                  How it Works
                </Link>
              </div>
            </div>
            <div className="md:w-1/3 flex justify-center">
              <div className="w-32 h-32 md:w-48 md:h-48 bg-white/10 backdrop-blur-lg rounded-full flex items-center justify-center border border-white/20 shadow-2xl animate-pulse">
                <i className="fa-solid fa-circle-check text-7xl md:text-9xl text-white"></i>
              </div>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {[...verifiedListings, ...regularListings].map(listing => (
            <BusinessCard key={listing.id} listing={listing} />
          ))}
        </div>
      </section>

      {/* Recent Activity / Social Proof */}
      <section className="bg-gray-100 py-16">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-3xl font-bold text-gray-900 mb-12 text-center">Join Thousands of Local Users</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="text-4xl font-extrabold text-primary mb-2">500+</div>
              <div className="text-gray-500 font-medium">Verified Businesses</div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="text-4xl font-extrabold text-primary mb-2">12k+</div>
              <div className="text-gray-500 font-medium">Monthly Visitors</div>
            </div>
            <div className="bg-white p-8 rounded-2xl shadow-sm">
              <div className="text-4xl font-extrabold text-primary mb-2">2.5k+</div>
              <div className="text-gray-500 font-medium">Leads Generated</div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
