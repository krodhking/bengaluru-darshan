export interface Place {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  category: 'temple' | 'park' | 'palace' | 'market' | 'lake';
  location: string | null;
  entry_fee: number;
  timings: string | null;
  rating: number;
  created_at: string;
}

export interface RoomType {
  name: string;
  price: number;
  capacity: number;
}

export interface Hotel {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  city: string;
  property_type: 'hotel' | 'resort' | 'homestay' | 'villa' | 'lodge';
  star_rating: 1 | 2 | 3 | 4 | 5;
  price_per_night: number;
  amenities: string[];
  room_types: RoomType[];
  location: string | null;
  contact: string | null;
  created_at: string;
}

export interface Cab {
  id: string;
  vehicle_type: 'sedan' | 'suv' | 'hatchback' | 'tempo_traveller' | 'bus';
  name: string;
  capacity: number;
  price_per_km: number;
  price_per_day: number;
  min_km_per_day: number;
  driver_batta: number;
  local_8hr_80km: number | null;
  local_extra_km: number | null;
  local_extra_hr: number | null;
  image_url: string | null;
  available: boolean;
  created_at: string;
}

export interface ItineraryDay {
  day: number;
  title: string;
  activities: string[];
}

export interface Package {
  id: string;
  name: string;
  description: string | null;
  image_url: string | null;
  duration: string;
  price: number;
  includes_hotel: boolean;
  includes_cab: boolean;
  places: string[];
  itinerary: ItineraryDay[];
  created_at: string;
}

export interface Blog {
  id: string;
  title: string;
  slug: string;
  content: string | null;
  excerpt: string | null;
  cover_image: string | null;
  image_url: string | null;
  category: 'travel' | 'temples' | 'food' | 'nature' | 'heritage' | 'tips';
  tags: string[];
  read_time: number;
  author: string;
  published: boolean;
  created_at: string;
}

export interface Booking {
  id: string;
  customer_name: string;
  email: string;
  phone: string | null;
  booking_type: 'package' | 'cab' | 'hotel';
  reference_id: string;
  booking_date: string;
  num_guests: number;
  total_amount: number;
  status: 'pending' | 'confirmed' | 'cancelled';
  notes: string | null;
  created_at: string;
}
