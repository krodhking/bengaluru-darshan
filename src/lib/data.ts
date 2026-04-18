import { supabase } from './supabase';
import type { Place, Hotel, Cab, Package, Blog, Booking } from './types';

export async function getPlaces(): Promise<Place[]> {
  const { data } = await supabase.from('places').select('*').order('name');
  return data ?? [];
}

export async function getPlace(id: string): Promise<Place | null> {
  const { data } = await supabase.from('places').select('*').eq('id', id).single();
  return data;
}

export async function getHotels(): Promise<Hotel[]> {
  const { data } = await supabase.from('hotels').select('*').order('star_rating', { ascending: false });
  return data ?? [];
}

export async function getCabs(): Promise<Cab[]> {
  const { data } = await supabase.from('cabs').select('*').order('price_per_day');
  return data ?? [];
}

export async function getPackages(): Promise<Package[]> {
  const { data } = await supabase.from('packages').select('*').order('price');
  return data ?? [];
}

export async function getBlogs(): Promise<Blog[]> {
  const { data } = await supabase.from('blogs').select('*').eq('published', true).order('created_at', { ascending: false });
  return data ?? [];
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  const { data } = await supabase.from('blogs').select('*').eq('slug', slug).eq('published', true).single();
  return data;
}

export async function createBooking(booking: Omit<Booking, 'id' | 'created_at'>): Promise<Booking | null> {
  const { data } = await supabase.from('bookings').insert(booking).select().single();
  return data;
}
