
import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Home from './pages/Home';
import ListingDetail from './pages/ListingDetail';
import AdminDashboard from './pages/AdminDashboard';
import AddListing from './pages/AddListing';
import { MOCK_LISTINGS } from './constants';
import { Listing } from './types';

const CategoryPlaceholder = () => (
  <div className="p-20 text-center">
    <h2 className="text-3xl font-bold mb-4">Category Page</h2>
    <p className="text-gray-500">Coming soon with advanced filtering!</p>
  </div>
);

const App: React.FC = () => {
  const [listings, setListings] = useState<Listing[]>(MOCK_LISTINGS as Listing[]);

  const handleAddListing = (newListing: Listing) => {
    // In a real app, this might wait for a DB refresh, 
    // but here we update local state so the new business shows up.
    setListings(prev => [newListing, ...prev]);
  };

  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/" element={<Home listings={listings} />} />
          <Route path="/listing/:slug" element={<ListingDetail listings={listings} />} />
          <Route path="/category/:slug" element={<CategoryPlaceholder />} />
          <Route path="/admin" element={<AdminDashboard listings={listings} />} />
          <Route path="/add-listing" element={<AddListing onAdd={handleAddListing} />} />
          <Route path="*" element={<div className="p-20 text-center">Page Not Found</div>} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
