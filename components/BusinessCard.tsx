
import React from 'react';
import { Link } from 'react-router-dom';
import { Listing } from '../types';

interface BusinessCardProps {
  listing: Listing;
}

const BusinessCard: React.FC<BusinessCardProps> = ({ listing }) => {
  return (
    <div className={`bg-white rounded-xl shadow-sm hover:shadow-md transition-all overflow-hidden relative border ${listing.is_featured ? 'border-amber-400 ring-1 ring-amber-400' : 'border-gray-100'}`}>
      {/* Badges */}
      <div className="absolute top-3 left-3 flex flex-col gap-2 z-10">
        {listing.is_featured && (
          <span className="bg-amber-500 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm flex items-center gap-1">
            <i className="fa-solid fa-crown"></i> FEATURED
          </span>
        )}
        {listing.is_verified && (
          <span className="bg-blue-600 text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm flex items-center gap-1">
            <i className="fa-solid fa-circle-check"></i> VERIFIED
          </span>
        )}
      </div>

      {/* Image */}
      <Link to={`/listing/${listing.slug}`} className="block h-48 w-full relative group">
        <img 
          src={listing.primary_image || `https://picsum.photos/seed/${listing.id}/600/400`} 
          alt={listing.name}
          className="w-full h-full object-cover group-hover:scale-105 transition duration-500"
        />
        <div className="absolute inset-0 bg-black opacity-0 group-hover:opacity-10 transition-opacity"></div>
      </Link>

      {/* Content */}
      <div className="p-5">
        <div className="flex justify-between items-start mb-2">
          <Link to={`/category/${listing.category_id}`} className="text-xs font-semibold text-primary uppercase tracking-wider hover:underline">
            {listing.category_name || 'Business'}
          </Link>
          <div className="flex items-center text-xs text-gray-400">
            <i className="fa-solid fa-eye mr-1"></i> {listing.views_count}
          </div>
        </div>

        <Link to={`/listing/${listing.slug}`} className="block mb-2 group">
          <h3 className="text-lg font-bold text-gray-900 group-hover:text-primary transition flex items-center gap-2">
            {listing.name}
            {listing.is_verified && <i className="fa-solid fa-circle-check text-verified text-sm"></i>}
          </h3>
        </Link>

        <p className="text-gray-500 text-sm line-clamp-2 mb-4 h-10">
          {listing.description}
        </p>

        <div className="flex items-center text-sm text-gray-600 mb-4">
          <i className="fa-solid fa-location-dot text-gray-400 mr-2 shrink-0"></i>
          <span className="truncate">{listing.address}</span>
        </div>

        <div className="flex gap-2 border-t pt-4">
          <a 
            href={`tel:${listing.phone}`}
            className="flex-1 bg-gray-50 hover:bg-gray-100 text-gray-700 font-bold py-2 rounded-lg text-sm text-center transition flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-phone"></i> Call
          </a>
          <a 
            href={`https://wa.me/${listing.whatsapp}`}
            target="_blank"
            className="flex-1 bg-green-500 hover:bg-green-600 text-white font-bold py-2 rounded-lg text-sm text-center transition flex items-center justify-center gap-2"
          >
            <i className="fa-brands fa-whatsapp"></i> Chat
          </a>
        </div>
      </div>
    </div>
  );
};

export default BusinessCard;
