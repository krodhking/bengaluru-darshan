import { supabase } from './supabase';
import type { Place, Hotel, Cab, Package, Blog, Booking } from './types';
import { readFile } from 'fs/promises';
import { join } from 'path';
import { existsSync } from 'fs';

function blogImageFolder(slug: string): string {
  const dir = join(process.cwd(), 'public', 'images', 'blogs');
  // Try progressively shorter prefixes of the slug to find the matching folder
  const parts = slug.split('-');
  for (let len = parts.length; len >= 1; len--) {
    const candidate = parts.slice(0, len).join('-');
    if (existsSync(join(dir, candidate, 'cover.jpg'))) return candidate;
  }
  return slug;
}

export async function getPlaces(): Promise<Place[]> {
  if (!supabase) return [];
  const { data } = await supabase.from('places').select('*').order('name');
  return data ?? [];
}

export async function getPlace(id: string): Promise<Place | null> {
  if (!supabase) return null;
  const { data } = await supabase.from('places').select('*').eq('id', id).single();
  return data;
}

export async function getHotels(): Promise<Hotel[]> {
  if (!supabase) return [];
  const { data, error } = await supabase.from('hotels').select('id, name, description, image_url, city, property_type, star_rating, price_per_night, amenities, room_types, location, contact, created_at').order('star_rating', { ascending: false });
  if (error) console.error('Hotels fetch error:', error);
  return data ?? [];
}

export async function getCabs(): Promise<Cab[]> {
  if (!supabase) return [];
  const { data } = await supabase.from('cabs').select('*').order('price_per_day');
  return data ?? [];
}

export async function getPackages(): Promise<Package[]> {
  if (!supabase) return [];
  const { data } = await supabase.from('packages').select('*').order('price');
  return data ?? [];
}

export async function getBlogs(): Promise<Blog[]> {
  if (!supabase) return [];
  const { data, error } = await supabase.from('blogs').select('id, title, slug, excerpt, cover_image, image_url, category, tags, read_time, author, published, created_at').eq('published', true).order('created_at', { ascending: false });
  if (error) console.error('Blogs fetch error:', error);
  return (data ?? []).map(b => ({
    ...b,
    cover_image: b.cover_image || `/images/blogs/${blogImageFolder(b.slug)}/cover.jpg`,
    content: null,
  }));
}

async function loadLocalMarkdown(slug: string): Promise<string | null> {
  try {
    const filePath = join(process.cwd(), 'src', 'content', 'blogs', `${slug}.md`);
    return await readFile(filePath, 'utf-8');
  } catch {
    return null;
  }
}

export async function getBlogBySlug(slug: string): Promise<Blog | null> {
  if (!supabase) return null;
  const { data: meta } = await supabase.from('blogs').select('id, title, slug, excerpt, cover_image, image_url, category, tags, read_time, author, published, created_at').eq('slug', slug).eq('published', true).single();
  if (!meta) return null;

  // Local-first: check content/blogs/<slug>.md, fall back to Supabase Storage
  const content = await loadLocalMarkdown(slug)
    ?? (await supabase.storage.from('blogs').download(`${slug}.md`).then(({ data }) => data?.text() ?? null));

  return { ...meta, cover_image: meta.cover_image || `/images/blogs/${blogImageFolder(slug)}/cover.jpg`, content };
}

export async function createBooking(booking: Omit<Booking, 'id' | 'created_at'>): Promise<Booking | null> {
  if (!supabase) return null;
  const { data } = await supabase.from('bookings').insert(booking).select().single();
  return data;
}
