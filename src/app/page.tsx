import Link from 'next/link';
import { MapPin, Compass, BookOpen, ArrowRight } from 'lucide-react';
import { getBlogs } from '@/lib/data';

export const dynamic = 'force-dynamic';

const destinations = [
  { name: 'Hampi', emoji: '🛕', desc: 'Ancient ruins of the Vijayanagara Empire', color: 'from-orange-500 to-red-600', slug: 'hampi-3-day-itinerary', image: '/images/destinations/hampi.svg' },
  { name: 'Coorg', emoji: '🌿', desc: 'Misty hills and coffee plantations', color: 'from-emerald-500 to-teal-600', slug: 'coorg-2-day-trip-plan', image: '/images/destinations/coorg.svg' },
  { name: 'Gokarna', emoji: '🏖️', desc: 'Pristine beaches and cliff-top treks', color: 'from-cyan-500 to-blue-600', slug: 'gokarna-beach-guide', image: '/images/destinations/gokarna.svg' },
  { name: 'Pondicherry', emoji: '🇫🇷', desc: 'French streets and sunrise promenades', color: 'from-amber-400 to-yellow-500', slug: 'pondicherry-weekend-guide', image: '/images/destinations/pondicherry.svg' },
  { name: 'Lepakshi', emoji: '🏛️', desc: 'The hanging pillar and 500-year-old murals', color: 'from-rose-500 to-pink-600', slug: 'lepakshi-temple-guide', image: '/images/destinations/lepakshi.svg' },
  { name: 'Mysore', emoji: '🏰', desc: 'Royal palaces and Chamundi Hills', color: 'from-amber-500 to-orange-600', slug: 'mysore-palace-one-day-itinerary', image: '/images/destinations/mysore.svg' },
];

const features = [
  { icon: MapPin, title: 'Detailed Guides', desc: 'In-depth travel guides with practical tips, timings, and insider info.' },
  { icon: Compass, title: 'Hidden Gems', desc: 'Discover off-beat destinations that most tourists miss.' },
  { icon: BookOpen, title: 'Trip Itineraries', desc: 'Ready-made day trip and weekend plans from Bangalore.' },
];

export default async function Home() {
  const blogs = await getBlogs();
  const latestBlogs = blogs.slice(0, 4);

  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#e85d04] via-[#dc2f02] to-[#9d0208] px-4 py-24 text-white md:py-36">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10" />
        <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/10" />
        <div className="relative mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
            Discover South India
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90 md:text-xl">
            Temples, treks, beaches, food trails, and hidden gems — from Bangalore to Rameshwaram. Your ultimate travel guide to South India.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/blog" className="rounded-full bg-white px-6 py-3 font-semibold text-[#e85d04] shadow-lg transition hover:scale-105 hover:shadow-xl">
              Read Travel Guides
            </Link>
            <Link href="/destinations" className="rounded-full border-2 border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-[#e85d04]">
              Explore Destinations
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Destinations */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold">Popular Destinations</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-gray-500">
          Handpicked destinations with detailed travel guides
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map(d => (
            <Link key={d.name} href={`/blog/${d.slug}`}
              className="group relative overflow-hidden rounded-2xl shadow-md transition hover:-translate-y-1 hover:shadow-xl">
              <div className={`relative bg-gradient-to-br ${d.color} min-h-[180px] flex flex-col justify-end text-white`}>
                <img src={d.image} alt={d.name} className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60" />
                <div className="relative p-6">
                  <h3 className="text-xl font-bold">{d.name}</h3>
                  <p className="text-sm text-white/80 mt-1">{d.desc}</p>
                  <span className="mt-3 inline-flex items-center gap-1 text-sm font-medium opacity-0 group-hover:opacity-100 transition">
                    Read Guide <ArrowRight className="w-4 h-4" />
                  </span>
                </div>
              </div>
            </Link>
          ))}
        </div>
        <div className="text-center mt-8">
          <Link href="/destinations" className="text-[#e85d04] font-medium hover:underline inline-flex items-center gap-1">
            View all 14 destinations <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold">Your Travel Companion</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {features.map(f => (
              <div key={f.title} className="rounded-2xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg">
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <f.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-4 font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Guides */}
      {latestBlogs.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-center text-3xl font-bold">Latest Guides</h2>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {latestBlogs.map(post => (
              <Link key={post.id} href={`/blog/${post.slug}`}
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
                <div className="h-36 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                  {post.cover_image ? (
                    <img src={post.cover_image} alt={post.title} className="w-full h-full object-cover" />
                  ) : (
                    <span className="text-3xl opacity-20">✍️</span>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-sm group-hover:text-[#e85d04] transition line-clamp-2">{post.title}</h3>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2">{post.excerpt}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Link href="/blog" className="text-[#e85d04] font-medium hover:underline inline-flex items-center gap-1">
              View all guides <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      )}

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-[#e85d04] to-[#dc2f02] px-4 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">Ready to explore?</h2>
        <p className="mx-auto mt-2 max-w-lg text-white/90">
          Read our detailed travel guides, discover hidden gems, and plan your next adventure from Bangalore.
        </p>
        <Link href="/blog" className="mt-6 inline-block rounded-full bg-white px-8 py-3 font-semibold text-[#e85d04] shadow-lg transition hover:scale-105 hover:shadow-xl">
          Browse All Guides
        </Link>
      </section>
    </>
  );
}
