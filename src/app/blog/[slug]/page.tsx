export const dynamic = 'force-dynamic';
import Link from 'next/link';
import { ArrowLeft, User, Calendar } from 'lucide-react';
import { getBlogBySlug } from '@/lib/data';

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Post not found</h1>
          <Link href="/blog" className="text-[#e85d04] hover:underline">← Back to Blog</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      <div className="h-64 bg-orange-200 flex items-center justify-center">
        <span className="text-6xl opacity-30">✍️</span>
      </div>

      <article className="max-w-3xl mx-auto px-4 py-8">
        <Link href="/blog" className="inline-flex items-center gap-1 text-[#e85d04] hover:underline mb-6">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>

        <h1 className="text-3xl font-bold mb-4">{post.title}</h1>

        <div className="flex items-center gap-4 text-sm text-gray-500 mb-8">
          <span className="flex items-center gap-1"><User className="w-4 h-4" />{post.author}</span>
          <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{new Date(post.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
        </div>

        <div className="prose prose-gray max-w-none">
          {post.content?.split('\n\n').map((para, i) => {
            if (para.startsWith('**') && para.includes('**\n')) {
              const [heading, ...rest] = para.split('\n');
              return (
                <div key={i} className="mb-6">
                  <h2 className="text-xl font-bold mb-2">{heading.replace(/\*\*/g, '')}</h2>
                  <p className="text-gray-700 leading-relaxed">{rest.join(' ')}</p>
                </div>
              );
            }
            return <p key={i} className="text-gray-700 leading-relaxed mb-4">{para.replace(/\*\*/g, '')}</p>;
          })}
        </div>
      </article>
    </main>
  );
}
