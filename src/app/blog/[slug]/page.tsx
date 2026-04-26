export const dynamic = 'force-dynamic';
import Link from 'next/link';
import { ArrowLeft, Calendar, Clock, Tag } from 'lucide-react';
import { getBlogBySlug } from '@/lib/data';
import BlogContent from '@/components/BlogContent';
import BlogFeedback from '@/components/BlogFeedback';
import type { Metadata } from 'next';

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);
  if (!post) return { title: 'Post Not Found' };
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://bengalurudarshan.com';
  const ogImage = post.cover_image?.startsWith('http') ? post.cover_image : `${baseUrl}${post.cover_image}`;
  return {
    title: post.title,
    description: post.excerpt || `Read ${post.title} on Bengaluru Darshan`,
    openGraph: {
      title: post.title,
      description: post.excerpt || '',
      type: 'article',
      authors: [post.author],
      ...(post.cover_image && { images: [{ url: ogImage, width: 1200, height: 630, alt: post.title }] }),
    },
    twitter: {
      card: 'summary_large_image',
      title: post.title,
      description: post.excerpt || '',
      ...(post.cover_image && { images: [ogImage] }),
    },
  };
}

const categoryLabels: Record<string, string> = {
  travel: '🌍 Travel', temples: '🛕 Temples', food: '🍛 Food',
  nature: '🌿 Nature', heritage: '🏛️ Heritage', tips: '💡 Tips',
};

export default async function BlogDetailPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = await getBlogBySlug(slug);

  if (!post) {
    return (
      <main className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <span className="text-5xl">📝</span>
          <h1 className="text-2xl font-bold mt-4 mb-2">Post not found</h1>
          <p className="text-gray-500 mb-4">This blog post doesn&apos;t exist or has been removed.</p>
          <Link href="/blog" className="text-[#e85d04] hover:underline">← Back to Blog</Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen">
      {/* Cover Image */}
      {(post.cover_image || post.image_url) ? (
        <div className="relative h-[400px] md:h-[500px]">
          <img src={post.cover_image || post.image_url!} alt={post.title} className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/30 to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 md:p-10 max-w-3xl mx-auto">
            {post.category && (
              <span className="inline-block bg-white/20 backdrop-blur text-white text-xs font-medium px-3 py-1 rounded-full mb-3">
                {categoryLabels[post.category] ?? post.category}
              </span>
            )}
            <h1 className="text-3xl md:text-4xl font-bold text-white leading-tight">{post.title}</h1>
          </div>
        </div>
      ) : (
        <div className="bg-gradient-to-br from-[#e85d04] via-[#dc2f02] to-[#9d0208] py-20 px-4">
          <div className="max-w-3xl mx-auto">
            {post.category && (
              <span className="inline-block bg-white/20 text-white text-xs font-medium px-3 py-1 rounded-full mb-3">
                {categoryLabels[post.category] ?? post.category}
              </span>
            )}
            <h1 className="text-3xl md:text-4xl font-bold text-white">{post.title}</h1>
          </div>
        </div>
      )}

      <article className="max-w-3xl mx-auto px-4 py-8">
        <Link href="/blog" className="inline-flex items-center gap-1 text-[#e85d04] hover:underline mb-6 text-sm">
          <ArrowLeft className="w-4 h-4" /> Back to Blog
        </Link>

        {/* Meta */}
        <div className="flex flex-wrap items-center gap-4 text-sm text-gray-500 mb-8 pb-6 border-b">
          <span className="flex items-center gap-1"><Calendar className="w-4 h-4" />{new Date(post.created_at).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' })}</span>
          {post.read_time && <span className="flex items-center gap-1"><Clock className="w-4 h-4" />{post.read_time} min read</span>}
        </div>

        {/* Tags */}
        {post.tags?.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-8">
            {post.tags.map(tag => (
              <span key={tag} className="inline-flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-2.5 py-1 rounded-full">
                <Tag className="w-3 h-3" />{tag}
              </span>
            ))}
          </div>
        )}

        {/* Content */}
        {post.content ? (
          <BlogContent content={post.content} />
        ) : (
          <p className="text-gray-500 italic">No content available.</p>
        )}

        <BlogFeedback slug={slug} />
      </article>
    </main>
  );
}
