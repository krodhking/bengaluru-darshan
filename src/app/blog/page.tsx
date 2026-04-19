export const dynamic = 'force-dynamic';
import Link from 'next/link';
import { User, Calendar } from 'lucide-react';
import { getBlogs } from '@/lib/data';

const bgColors = ['bg-rose-200', 'bg-amber-200', 'bg-teal-200', 'bg-indigo-200'];

export default async function BlogPage() {
  const blogs = await getBlogs();

  return (
    <main className="min-h-screen">
      <section className="bg-[#e85d04] text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Travel Blog</h1>
        <p className="mt-2 text-orange-100">Stories, tips, and guides for exploring Bangalore</p>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {blogs.map((post, i) => (
            <div key={post.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
              <div className={`h-48 ${bgColors[i % bgColors.length]} flex items-center justify-center`}>
                <span className="text-4xl opacity-30">✍️</span>
              </div>
              <div className="p-5">
                <h2 className="text-xl font-bold mb-2">{post.title}</h2>
                <p className="text-gray-600 text-sm mb-4 line-clamp-2">{post.excerpt}</p>
                <div className="flex items-center justify-between text-sm text-gray-500 mb-3">
                  <span className="flex items-center gap-1"><User className="w-3 h-3" />{post.author}</span>
                  <span className="flex items-center gap-1"><Calendar className="w-3 h-3" />{new Date(post.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}</span>
                </div>
                <Link href={`/blog/${post.slug}`} className="text-[#e85d04] font-medium text-sm hover:underline">
                  Read More →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
