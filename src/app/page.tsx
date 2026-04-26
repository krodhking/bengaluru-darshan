import Link from 'next/link';
import { MapPin, Compass, BookOpen, ArrowRight, Clock } from 'lucide-react';
import { getBlogs } from '@/lib/data';

export const dynamic = 'force-dynamic';

const destinations = [
  { name: 'Hampi', desc: 'Ancient ruins of the Vijayanagara Empire', slug: 'hampi-3-day-itinerary', image: '/images/destinations/hampi.jpg' },
  { name: 'Coorg', desc: 'Misty hills and coffee plantations', slug: 'coorg-2-day-trip-plan', image: '/images/destinations/coorg.jpg' },
  { name: 'Gokarna', desc: 'Pristine beaches and cliff-top treks', slug: 'gokarna-beach-guide', image: '/images/destinations/gokarna.jpg' },
  { name: 'Pondicherry', desc: 'French streets and sunrise promenades', slug: 'pondicherry-weekend-guide', image: '/images/destinations/pondicherry.jpg' },
  { name: 'Lepakshi', desc: 'The hanging pillar and 500-year-old murals', slug: 'lepakshi-temple-guide', image: '/images/destinations/lepakshi.jpg' },
  { name: 'Mysore', desc: 'Royal palaces and Chamundi Hills', slug: 'mysore-palace-one-day-itinerary', image: '/images/destinations/mysore.jpg' },
];

const features = [
  { icon: MapPin, title: 'Detailed Guides', desc: 'In-depth travel guides with practical tips, timings, and insider info.', image: '/images/destinations/hampi.jpg' },
  { icon: Compass, title: 'Hidden Gems', desc: 'Discover off-beat destinations that most tourists miss.', image: '/images/destinations/gokarna.jpg' },
  { icon: BookOpen, title: 'Trip Itineraries', desc: 'Ready-made day trip and weekend plans from Bangalore.', image: '/images/destinations/coorg.jpg' },
];

export default async function Home() {
  const blogs = await getBlogs();
  const latestBlogs = blogs.slice(0, 4);

  return (
    <>
      {/* Hero with background image */}
      <section className="relative overflow-hidden px-4 py-28 text-white md:py-40">
        <img
          src="/images/destinations/hampi.jpg"
          alt="South India landscape"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="relative mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight drop-shadow-lg md:text-6xl">
            Discover South India
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90 drop-shadow md:text-xl">
            Temples, treks, beaches, food trails, and hidden gems. Your ultimate travel guide from Bangalore.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link href="/blog" className="rounded-full bg-[#e85d04] px-6 py-3 font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-[#dc2f02]">
              Read Travel Guides
            </Link>
            <Link href="/destinations" className="rounded-full border-2 border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-gray-900">
              Explore Destinations
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Destinations — real images, no color overlay */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold">Popular Destinations</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-gray-500">
          Handpicked destinations with detailed travel guides
        </p>
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {destinations.map(d => (
            <Link key={d.name} href={`/blog/${d.slug}`}
              className="group relative overflow-hidden rounded-2xl shadow-md transition hover:-translate-y-1 hover:shadow-xl">
              <div className="relative min-h-[220px] flex flex-col justify-end">
                <img src={d.image} alt={d.name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover transition duration-500 group-hover:scale-105" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent" />
                <div className="relative p-6 text-white">
                  <h3 className="text-xl font-bold drop-shadow">{d.name}</h3>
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

      {/* Why Choose Us — with background images */}
      <section className="bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold">Your Travel Companion</h2>
          <p className="mx-auto mt-2 max-w-lg text-gray-500">Everything you need to plan your next South India adventure</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-3">
            {features.map(f => (
              <div key={f.title} className="group rounded-2xl overflow-hidden bg-white shadow-md transition hover:-translate-y-1 hover:shadow-lg">
                <div className="relative h-36 overflow-hidden">
                  <img src={f.image} alt={f.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
                  <div className="absolute inset-0 bg-black/30" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/90 shadow">
                      <f.icon className="h-7 w-7 text-[#e85d04]" />
                    </div>
                  </div>
                </div>
                <div className="p-5">
                  <h3 className="font-bold">{f.title}</h3>
                  <p className="mt-2 text-sm text-gray-500">{f.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Latest Guides */}
      {latestBlogs.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-16">
          <h2 className="text-center text-3xl font-bold">Latest Guides</h2>
          <p className="mx-auto mt-2 max-w-lg text-center text-gray-500">Fresh travel stories and itineraries</p>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {latestBlogs.map(post => (
              <Link key={post.id} href={`/blog/${post.slug}`}
                className="group bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition hover:-translate-y-1">
                <div className="h-40 overflow-hidden">
                  {post.cover_image ? (
                    <img src={post.cover_image} alt={post.title} loading="lazy" decoding="async" className="w-full h-full object-cover transition duration-500 group-hover:scale-105" />
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center">
                      <span className="text-3xl opacity-20">✍️</span>
                    </div>
                  )}
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-sm group-hover:text-[#e85d04] transition line-clamp-2">{post.title}</h3>
                  <p className="text-xs text-gray-400 mt-1 line-clamp-2">{post.excerpt}</p>
                  {post.read_time && (
                    <span className="mt-2 inline-flex items-center gap-1 text-xs text-gray-400">
                      <Clock className="w-3 h-3" /> {post.read_time} min read
                    </span>
                  )}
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

      {/* CTA Banner with background image */}
      <section className="relative px-4 py-20 text-center text-white overflow-hidden">
        <img
          src="/images/destinations/coorg.jpg"
          alt="Coorg landscape"
          loading="lazy"
          decoding="async"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative">
          <h2 className="text-3xl font-bold drop-shadow">Ready to explore?</h2>
          <p className="mx-auto mt-2 max-w-lg text-white/90">
            Read our detailed travel guides, discover hidden gems, and plan your next adventure from Bangalore.
          </p>
          <Link href="/blog" className="mt-6 inline-block rounded-full bg-[#e85d04] px-8 py-3 font-semibold text-white shadow-lg transition hover:scale-105 hover:bg-[#dc2f02]">
            Browse All Guides
          </Link>
        </div>
      </section>
    </>
  );
}
