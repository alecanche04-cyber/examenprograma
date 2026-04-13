export type PropertyType = 'Residential' | 'Commercial' | 'Land' | 'Industrial' | 'Villa' | 'Penthouse' | 'House' | 'Apartment';

export type ListingStatus = 'FOR SALE' | 'FOR RENT' | 'Exclusive' | 'New Arrival' | 'Featured' | 'Premium' | 'New';

export interface Property {
  id: string;
  title: string;
  price: number;
  location: string;
  address: string;
  type: PropertyType;
  status: ListingStatus;
  bedrooms: number;
  bathrooms: number;
  area: number;
  yearBuilt?: number;
  parking?: number;
  images: string[];
  description: string;
  amenities: string[];
  isFeatured?: boolean;
  latitude?: number;
  longitude?: number;
  slug: string;
  category_id?: string;
  created_at?: string;
  updated_at?: string;
}

export interface PropertyFilter {
  location?: string;
  type?: PropertyType;
  minPrice?: number;
  maxPrice?: number;
  bedrooms?: number;
  bathrooms?: number;
  amenities?: string[];
}
