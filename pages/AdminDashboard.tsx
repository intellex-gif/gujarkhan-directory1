
import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { CATEGORIES } from '../constants';
import { Listing } from '../types';

interface AdminDashboardProps {
  listings: Listing[];
}

const AdminDashboard: React.FC<AdminDashboardProps> = ({ listings }) => {
  const [activeTab, setActiveTab] = useState('overview');

  const stats = [
    { label: 'Total Listings', value: listings.length, icon: 'fa-briefcase', color: 'bg-blue-500' },
    { label: 'Verified', value: listings.filter(l => l.is_verified).length, icon: 'fa-circle-check', color: 'bg-green-500' },
    { label: 'Featured', value: listings.filter(l => l.is_featured).length, icon: 'fa-crown', color: 'bg-amber-500' },
    { label: 'Total Leads', value: 142, icon: 'fa-envelope', color: 'bg-purple-500' },
  ];

  const renderOverview = () => (
    <div className="space-y-8 animate-in fade-in">
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, i) => (
          <div key={i} className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100 flex items-center gap-4">
            <div className={`w-12 h-12 ${stat.color} text-white rounded-xl flex items-center justify-center text-xl shadow-lg shadow-gray-200`}>
              <i className={`fa-solid ${stat.icon}`}></i>
            </div>
            <div>
              <div className="text-xs text-gray-400 font-bold uppercase tracking-wider">{stat.label}</div>
              <div className="text-2xl font-extrabold text-gray-800">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-800">Recent Listings</h3>
            <button onClick={() => setActiveTab('listings')} className="text-primary text-xs font-bold hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {listings.slice(0, 4).map(l => (
              <div key={l.id} className="flex items-center justify-between p-3 rounded-xl border border-gray-50 bg-gray-50/50">
                <div className="flex items-center gap-3">
                  <img src={l.primary_image} className="w-10 h-10 rounded-lg object-cover" alt="" />
                  <div>
                    <div className="text-sm font-bold text-gray-800">{l.name}</div>
                    <div className="text-[10px] text-gray-400 uppercase tracking-widest">{l.category_name || 'Business'}</div>
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {l.is_verified && <i className="fa-solid fa-circle-check text-verified text-sm"></i>}
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${l.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {l.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="bg-white p-6 rounded-2xl shadow-sm border border-gray-100">
          <div className="flex items-center justify-between mb-6">
            <h3 className="font-bold text-gray-800">Recent Leads</h3>
            <button className="text-primary text-xs font-bold hover:underline">View All</button>
          </div>
          <div className="space-y-4">
            {[1, 2, 3, 4].map(i => (
              <div key={i} className="flex items-center justify-between p-3 rounded-xl border border-gray-50 bg-gray-50/50">
                <div>
                  <div className="text-sm font-bold text-gray-800">Lead #{i + 100}</div>
                  <div className="text-[10px] text-gray-400">Received 2 hours ago</div>
                </div>
                <div className="text-xs text-primary font-bold">View Message</div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );

  const renderListings = () => (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden animate-in slide-in-from-right-4 duration-300">
      <div className="p-6 border-b border-gray-50 flex justify-between items-center">
        <h3 className="font-bold text-gray-800 text-lg">Manage All Listings</h3>
        <Link to="/add-listing" className="bg-primary text-white px-4 py-2 rounded-lg text-sm font-bold hover:bg-blue-800 transition shadow-sm">
          + New Listing
        </Link>
      </div>
      <div className="overflow-x-auto">
        <table className="w-full text-left">
          <thead>
            <tr className="bg-gray-50 text-[10px] font-bold text-gray-400 uppercase tracking-widest">
              <th className="px-6 py-4">Business</th>
              <th className="px-6 py-4">Status</th>
              <th className="px-6 py-4">Trust</th>
              <th className="px-6 py-4">Visibility</th>
              <th className="px-6 py-4">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-50">
            {listings.map(l => (
              <tr key={l.id} className="hover:bg-gray-50/50 transition">
                <td className="px-6 py-4">
                  <div className="flex items-center gap-3">
                    <img src={l.primary_image} className="w-10 h-10 rounded-lg object-cover" alt="" />
                    <div>
                      <div className="text-sm font-bold text-gray-800">{l.name}</div>
                      <div className="text-[10px] text-gray-400">{l.category_name || 'Business'}</div>
                    </div>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <span className={`text-[10px] px-2 py-0.5 rounded-full font-bold uppercase ${l.status === 'approved' ? 'bg-green-100 text-green-700' : 'bg-amber-100 text-amber-700'}`}>
                    {l.status}
                  </span>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className={`text-lg ${l.is_verified ? 'text-verified' : 'text-gray-200'}`}>
                      <i className="fa-solid fa-circle-check"></i>
                    </button>
                    <button className={`text-lg ${l.is_featured ? 'text-amber-500' : 'text-gray-200'}`}>
                      <i className="fa-solid fa-crown"></i>
                    </button>
                  </div>
                </td>
                <td className="px-6 py-4">
                  <div className="text-xs font-bold text-gray-600">{l.views_count} views</div>
                </td>
                <td className="px-6 py-4">
                  <div className="flex gap-2">
                    <button className="w-8 h-8 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-blue-100 hover:text-primary transition">
                      <i className="fa-solid fa-pen-to-square text-xs"></i>
                    </button>
                    <button className="w-8 h-8 rounded-lg bg-gray-100 text-gray-600 flex items-center justify-center hover:bg-red-100 hover:text-red-500 transition">
                      <i className="fa-solid fa-trash-can text-xs"></i>
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );

  return (
    <div className="max-w-7xl mx-auto px-4 py-10">
      <div className="flex flex-col md:flex-row gap-10">
        {/* Sidebar Nav */}
        <div className="w-full md:w-64 space-y-2">
          <div className="mb-8">
            <h2 className="text-2xl font-bold text-gray-900">Admin Panel</h2>
            <p className="text-gray-500 text-xs mt-1 uppercase tracking-widest font-bold">Management Hub</p>
          </div>
          
          <button 
            onClick={() => setActiveTab('overview')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition ${activeTab === 'overview' ? 'bg-primary text-white shadow-lg shadow-blue-200' : 'text-gray-500 hover:bg-white hover:text-primary'}`}
          >
            <i className="fa-solid fa-chart-line"></i> Dashboard
          </button>
          <button 
            onClick={() => setActiveTab('listings')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition ${activeTab === 'listings' ? 'bg-primary text-white shadow-lg shadow-blue-200' : 'text-gray-500 hover:bg-white hover:text-primary'}`}
          >
            <i className="fa-solid fa-briefcase"></i> Listings
          </button>
          <button 
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-gray-500 hover:bg-white hover:text-primary transition"
          >
            <i className="fa-solid fa-list-ul"></i> Categories
          </button>
          <button 
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-gray-500 hover:bg-white hover:text-primary transition"
          >
            <i className="fa-solid fa-envelope"></i> Lead Center
          </button>
          <button 
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-gray-500 hover:bg-white hover:text-primary transition"
          >
            <i className="fa-solid fa-star"></i> Reviews
          </button>
          <div className="pt-8 mt-8 border-t border-gray-100">
            <Link to="/" className="w-full flex items-center gap-3 px-4 py-3 rounded-xl font-bold text-red-500 hover:bg-red-50 transition">
              <i className="fa-solid fa-arrow-right-from-bracket"></i> Logout
            </Link>
          </div>
        </div>

        {/* Content Area */}
        <div className="flex-grow">
          {activeTab === 'overview' ? renderOverview() : renderListings()}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
