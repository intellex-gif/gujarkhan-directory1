
import React from 'react';

export const CATEGORIES = [
  { id: '1', name: 'Restaurants', slug: 'restaurants', icon: 'fa-utensils', listing_count: 45 },
  { id: '2', name: 'Hotels', slug: 'hotels', icon: 'fa-hotel', listing_count: 12 },
  { id: '3', name: 'Shopping', slug: 'shopping', icon: 'fa-shopping-bag', listing_count: 89 },
  { id: '4', name: 'Education', slug: 'education', icon: 'fa-graduation-cap', listing_count: 24 },
  { id: '5', name: 'Healthcare', slug: 'healthcare', icon: 'fa-hospital', listing_count: 31 },
  { id: '6', name: 'Automotive', slug: 'automotive', icon: 'fa-car', listing_count: 18 },
  { id: '7', name: 'Real Estate', slug: 'real-estate', icon: 'fa-home', listing_count: 15 },
  { id: '8', name: 'Services', slug: 'services', icon: 'fa-concierge-bell', listing_count: 62 },
];

export const MOCK_LISTINGS = [
  {
    id: 'l1',
    name: 'Gujar Khan Bakers',
    slug: 'gujar-khan-bakers',
    category_id: '3',
    category_name: 'Shopping',
    description: 'The most famous bakery in Gujar Khan offering fresh sweets and snacks since 1985.',
    address: 'Main Bazar, Gujar Khan',
    phone: '+92 300 1234567',
    whatsapp: '923001234567',
    is_verified: true,
    is_featured: true,
    primary_image: 'https://picsum.photos/seed/bakery/600/400',
    status: 'approved' as const,
    views_count: 1250,
    created_at: '2023-10-01'
  },
  {
    id: 'l2',
    name: 'Al-Madina Hotel & Restaurant',
    slug: 'al-madina-hotel',
    category_id: '1',
    category_name: 'Restaurants',
    description: 'Delicious desi food and comfortable staying options in the heart of the city.',
    address: 'GT Road, Gujar Khan',
    phone: '+92 312 9876543',
    whatsapp: '923129876543',
    is_verified: true,
    is_featured: false,
    primary_image: 'https://picsum.photos/seed/hotel/600/400',
    status: 'approved' as const,
    views_count: 890,
    created_at: '2023-11-15'
  },
  {
    id: 'l3',
    name: 'Zia Medical Store',
    slug: 'zia-medical-store',
    category_id: '5',
    category_name: 'Healthcare',
    description: 'Providing genuine medicines and healthcare products 24/7.',
    address: 'Tehsil Road, Gujar Khan',
    phone: '+92 51 3512345',
    whatsapp: '92513512345',
    is_verified: false,
    is_featured: false,
    primary_image: 'https://picsum.photos/seed/medical/600/400',
    status: 'approved' as const,
    views_count: 450,
    created_at: '2024-01-20'
  }
];
