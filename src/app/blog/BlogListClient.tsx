'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Calendar, Clock, ArrowRight } from 'lucide-react';
import type { Blog } from '@/lib/types';

const categories = [
  { key: 'all', label: 'All', emoji: '📚' },
  { key: 'travel', label: 'Travel', emoji: '🌍' },
  { key: 'temples', label: 'Temples', emoji: '🛕' },
  { key: 'food', label: 'Food', emoji: '🍛' },
  { key: 'nature', label: 'Nature', emoji: '🌿' },
  { key: 'heritage', label: 'Heritage', emoji: '🏛️' },
  { key: 'tips', label: 'Tips', emoji: '💡' },
];

export default function BlogListClient({ blogs }: { blogs: Blog[] }) {
  const [active, setActive] = useState('all');
  const filtered = active === 'all' ? blogs : blogs.filter(b => b.category === active);

  return (
    <section className="max-w-5xl mx-auto px-4 py-10">
      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8 justify-center">
        {categories.map(cat => (
          <button
            key={cat.key}
            onClick={() => setActive(cat.key)}
            className={`px-4 py-2 rounded-full text-sm font-medium transition ${
              active === cat.key
                ? 'bg-[#e85d04] text-white shadow-md'
                : 'bg-gray-100 text-gray-600 hover:bg-gray-200'
            }`}
          >
            {cat.emoji} {cat.label}
          </button>
        ))}
      </div>

      {filtered.length === 0 ? (
        <div className="text-center py-16">
          <span className="text-5xl">📝</span>
          <p className="mt-4 text-gray-500">No posts in this category yet.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filtered.map(post => {
            const cat = categories.find(c => c.key === post.category) ?? categories[1];
            return (
              <Link key={post.id} href={`/blog/${post.slug}`}
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl transition">
                <div className="h-52 bg-gradient-to-br from-gray-100 to-gray-200 relative overflow-hidden">
                  {post.cover_image ? (
                    <img src={post.cover_image} alt={post.title} loading="lazy" decoding="async" className="w-full h-full object-cover group-hover:scale-105 transition duration-500" />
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
  );
}
