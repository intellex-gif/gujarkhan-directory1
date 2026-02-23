
export enum UserRole {
  SUPER_ADMIN = 'super_admin',
  ADMIN = 'admin',
  BUSINESS_OWNER = 'business_owner',
  PUBLIC = 'public'
}

export enum VerificationStatus {
  PENDING = 'pending',
  APPROVED = 'approved',
  REJECTED = 'rejected'
}

export interface Category {
  id: string;
  name: string;
  slug: string;
  icon: string;
  description?: string;
  listing_count: number;
}

export interface Listing {
  id: string;
  category_id: string;
  name: string;
  slug: string;
  description: string;
  address: string;
  phone: string;
  whatsapp: string;
  website?: string;
  is_verified: boolean;
  is_featured: boolean;
  status: 'pending' | 'approved' | 'rejected';
  views_count: number;
  created_at: string;
  category_name?: string;
  primary_image?: string;
}

export interface Review {
  id: string;
  listing_id: string;
  user_name: string;
  rating: number;
  comment: string;
  status: 'pending' | 'approved';
  created_at: string;
}

export interface Lead {
  id: string;
  listing_id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  is_read: boolean;
  created_at: string;
  listing_name?: string;
}

export interface VerificationRequest {
  id: string;
  listing_id: string;
  business_proof_url: string;
  status: VerificationStatus;
  admin_notes?: string;
  created_at: string;
  listing_name?: string;
}
