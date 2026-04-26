export const dynamic = 'force-dynamic';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import { getBlogs } from '@/lib/data';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Travel Blog | Guides, Tips & Itineraries',
  description: 'Detailed travel guides, food trails, temple tours, trek itineraries, and hidden gems across South India.',
};

const categoryLabels: Record<string, { label: string; emoji: string }> = {
  travel: { label: 'Travel', emoji: '🌍' },
  temples: { label: 'Temples', emoji: '🛕' },
  food: { label: 'Food', emoji: '🍛' },
  nature: { label: 'Nature', emoji: '🌿' },
  heritage: { label: 'Heritage', emoji: '🏛️' },
  tips: { label: 'Tips', emoji: '💡' },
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

      <section className="max-w-5xl mx-auto px-4 py-10">
        {blogs.length === 0 ? (
          <div className="text-center py-16">
            <span className="text-5xl">📝</span>
            <p className="mt-4 text-gray-500">No blog posts yet. Check back soon!</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {blogs.map(post => {
              const cat = categoryLabels[post.category ?? 'travel'] ?? categoryLabels.travel;
              return (
                <Link key={post.id} href={`/blog/${post.slug}`}
                  className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
                  <div className="h-52 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                    {(post.cover_image || post.image_url) ? (
                      <img src={post.cover_image || post.image_url!} alt={post.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center">
                        <span className="text-5xl opacity-20">✍️</span>
                      </div>
                    )}
                    <span className="absolute top-3 left-3 bg-white/90 backdrop-blur text-xs font-medium px-2.5 py-1 rounded-full">
                      {cat.emoji} {cat.label}
                    </span>
                  </div>
                  <div className="p-5">
                    <h2 className="text-xl font-bold mb-2 group-hover:text-[#e85d04] transition">{post.title}</h2>
                    <p className="text-gray-500 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                    <div className="flex items-center justify-between text-xs text-gray-400">
                      <div className="flex items-center gap-3">
                        <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(post.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                        {post.read_time && <span className="flex items-center gap-1"><Clock className="w-3 h-3" />{post.read_time} min</span>}
                      </div>
                      <span className="text-[#e85d04] font-medium flex items-center gap-1 opacity-0 group-hover:opacity-100 transition">
                        Read <ArrowRight className="w-3 h-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        )}
      </section>
    </main>
  );
}
