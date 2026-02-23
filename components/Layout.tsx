
import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const navigate = useNavigate();

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      {/* Navigation */}
      <nav className="bg-white border-b sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-16 items-center">
            <div className="flex items-center">
              <Link to="/" className="text-2xl font-bold text-primary flex items-center">
                <i className="fa-solid fa-map-location-dot mr-2"></i>
                <span className="hidden sm:inline">Gujar Khan Directory</span>
                <span className="sm:hidden">GKD</span>
              </Link>
            </div>
            
            <div className="hidden md:flex items-center space-x-8">
              <Link to="/" className="text-gray-600 hover:text-primary transition font-medium">Home</Link>
              <Link to="/#categories" className="text-gray-600 hover:text-primary transition font-medium">Categories</Link>
              <Link to="/admin" className="text-gray-600 hover:text-primary transition font-medium">Admin Panel</Link>
              <Link to="/add-listing" className="bg-primary text-white px-5 py-2 rounded-lg font-semibold hover:bg-blue-800 transition shadow-sm">
                Add Business
              </Link>
            </div>

            <div className="md:hidden">
              <button 
                onClick={() => setIsMenuOpen(!isMenuOpen)}
                className="text-gray-600 focus:outline-none p-2"
              >
                <i className={`fa-solid ${isMenuOpen ? 'fa-xmark' : 'fa-bars'} text-xl`}></i>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Menu */}
        {isMenuOpen && (
          <div className="md:hidden bg-white border-t px-4 py-4 space-y-4 animate-in fade-in slide-in-from-top-4">
            <Link to="/" className="block text-gray-700 font-medium py-2 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>Home</Link>
            <Link to="/#categories" className="block text-gray-700 font-medium py-2 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>Categories</Link>
            <Link to="/admin" className="block text-gray-700 font-medium py-2 border-b border-gray-100" onClick={() => setIsMenuOpen(false)}>Admin Panel</Link>
            <Link to="/add-listing" className="block w-full text-center bg-primary text-white py-3 rounded-lg font-bold" onClick={() => setIsMenuOpen(false)}>
              Add Business
            </Link>
          </div>
        )}
      </nav>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16 pt-12 pb-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            <div className="col-span-1 md:col-span-2">
              <h2 className="text-xl font-bold text-primary mb-4">Gujar Khan Directory</h2>
              <p className="text-gray-500 max-w-sm">
                The leading platform connecting residents of Gujar Khan with top-tier local businesses and services. Verified, reliable, and comprehensive.
              </p>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-gray-800">Quick Links</h3>
              <ul className="space-y-2 text-gray-600">
                <li><Link to="/" className="hover:text-primary">Home</Link></li>
                <li><Link to="/#categories" className="hover:text-primary">All Categories</Link></li>
                <li><Link to="/privacy" className="hover:text-primary">Privacy Policy</Link></li>
                <li><Link to="/contact" className="hover:text-primary">Contact Us</Link></li>
              </ul>
            </div>
            <div>
              <h3 className="font-bold mb-4 text-gray-800">For Businesses</h3>
              <ul className="space-y-2 text-gray-600">
                <li><Link to="/add-listing" className="hover:text-primary">Add Listing</Link></li>
                <li><Link to="/admin" className="hover:text-primary">Claim Listing</Link></li>
                <li><Link to="/pricing" className="hover:text-primary">Featured Pricing</Link></li>
                <li><Link to="/verification" className="hover:text-primary">Get Verified</Link></li>
              </ul>
            </div>
          </div>
          <div className="border-t pt-8 text-center text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} Gujar Khan Directory. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Layout;
