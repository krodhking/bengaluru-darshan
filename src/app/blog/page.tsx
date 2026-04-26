export const dynamic = 'force-dynamic';
import { getBlogs } from '@/lib/data';
import BlogListClient from './BlogListClient';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Travel Blog | Guides, Tips & Itineraries',
  description: 'Detailed travel guides, food trails, temple tours, trek itineraries, and hidden gems across South India.',
};

export default async function BlogPage() {
  const blogs = await getBlogs();

  return (
    <main className="min-h-screen">
      <section className="relative text-white py-20 text-center px-4 overflow-hidden">
        <img src="/images/destinations/mysore.jpg" alt="South India travel" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative">
          <h1 className="text-4xl font-bold drop-shadow-lg">Travel Blog</h1>
          <p className="mt-2 text-white/90 max-w-xl mx-auto">Stories, guides, and hidden gems from across South India</p>
        </div>
      </section>

      <BlogListClient blogs={blogs} />
    </main>
  );
}
