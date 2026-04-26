import Link from 'next/link';
import { MapPin, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Destinations | Explore South India',
  description: 'Browse travel guides by destination: Bangalore, Mysore, Coorg, Hampi, Ooty, Gokarna, Tirupati, Pondicherry and more.',
};

const destinations = [
  {
    name: 'Bangalore',
    tag: 'The Garden City',
    emoji: '🏙️',
    description: 'Tech capital meets heritage: gardens, palaces, street food, and craft beer.',
    color: 'from-green-500 to-emerald-600',
    image: '/images/destinations/bangalore.jpg',
    blogs: [
      { slug: 'must-visit-places-bangalore', title: '10 Must-Visit Places' },
      { slug: 'best-street-food-in-bangalore', title: 'Best Street Food Guide' },
      { slug: 'hidden-gems-bangalore', title: 'Hidden Gems Tourists Miss' },
      { slug: 'food-guide-bangalore', title: "Food Lover's Guide" },
    ],
  },
  {
    name: 'Mysore',
    tag: 'City of Palaces',
    emoji: '🏰',
    description: 'Royal heritage, grand palaces, Chamundi Hills, and the famous Mysore Pak.',
    color: 'from-amber-500 to-orange-600', image: '/images/destinations/mysore.jpg',
    blogs: [
      { slug: 'mysore-palace-one-day-itinerary', title: 'One-Day Palace Itinerary' },
      { slug: 'chamundeshwari-temple-mysore-guide', title: 'Chamundeshwari Temple Guide' },
    ],
  },
  {
    name: 'Coorg',
    tag: 'Scotland of India',
    emoji: '🌿',
    description: 'Misty hills, coffee plantations, waterfalls, and authentic Kodava cuisine.',
    color: 'from-emerald-500 to-teal-600', image: '/images/destinations/coorg.jpg',
    blogs: [
      { slug: 'coorg-2-day-trip-plan', title: '2-Day Trip Plan' },
    ],
  },
  {
    name: 'Hampi',
    tag: 'Ancient Ruins',
    emoji: '🛕',
    description: 'UNESCO World Heritage ruins of the Vijayanagara Empire: stone chariots, temples, and boulders.',
    color: 'from-orange-500 to-red-600', image: '/images/destinations/hampi.jpg',
    blogs: [
      { slug: 'hampi-3-day-itinerary', title: '3-Day Itinerary' },
    ],
  },
  {
    name: 'Ooty & Coonoor',
    tag: 'Queen of the Nilgiris',
    emoji: '⛰️',
    description: 'Toy trains, tea gardens, misty peaks, and colonial charm in the Nilgiri hills.',
    color: 'from-blue-500 to-indigo-600', image: '/images/destinations/ooty.jpg',
    blogs: [
      { slug: 'ooty-coonoor-weekend-guide', title: 'Weekend Guide' },
    ],
  },
  {
    name: 'Chikmagalur',
    tag: 'Coffee Country',
    emoji: '☕',
    description: "Birthplace of Indian coffee: estate homestays, Mullayanagiri peak, and misty treks.",
    color: 'from-yellow-600 to-amber-700', image: '/images/destinations/chikmagalur.jpg',
    blogs: [
      { slug: 'chikmagalur-coffee-estate-tour', title: 'Coffee Estate Tour' },
    ],
  },
  {
    name: 'Lepakshi',
    tag: 'Architectural Marvel',
    emoji: '🏛️',
    description: 'The hanging pillar, giant Nandi, 500-year-old murals, and the legend of Jatayu.',
    color: 'from-rose-500 to-pink-600', image: '/images/destinations/lepakshi.jpg',
    blogs: [
      { slug: 'lepakshi-temple-guide', title: 'Complete Temple Guide' },
    ],
  },
  {
    name: 'Near Bangalore',
    tag: 'Day Trips & Treks',
    emoji: '🥾',
    description: 'Sunrise points, night treks, and quick escapes within 2 hours of the city.',
    color: 'from-violet-500 to-purple-600', image: '/images/destinations/nandi-hills.jpg',
    blogs: [
      { slug: 'nandi-hills-sunrise-guide', title: 'Nandi Hills Sunrise Guide' },
      { slug: 'skandagiri-night-trek-guide', title: 'Skandagiri Night Trek' },
      { slug: 'adiyogi-isha-yoga-center-guide', title: 'Adiyogi & Isha Yoga Center' },
    ],
  },
  {
    name: 'Gokarna',
    tag: 'Hippie Beach Paradise',
    emoji: '🏖️',
    description: 'Five pristine beaches connected by cliff-top treks, ancient temples, and the peace that Goa lost decades ago.',
    color: 'from-cyan-500 to-blue-600', image: '/images/destinations/gokarna.jpg',
    blogs: [
      { slug: 'gokarna-beach-guide', title: 'Complete Beach Guide' },
    ],
  },
  {
    name: 'Udupi',
    tag: 'Temples, Beaches & Dosas',
    emoji: '🌊',
    description: 'Birthplace of the masala dosa, volcanic rock islands, ancient Krishna temple, and Karnataka\'s cleanest beaches.',
    color: 'from-teal-500 to-cyan-600', image: '/images/destinations/udupi.jpg',
    blogs: [
      { slug: 'udupi-temples-beaches-cuisine', title: 'Temples, Beaches & Cuisine' },
    ],
  },
  {
    name: 'Tirupati',
    tag: 'The Richest Temple',
    emoji: '🙏',
    description: 'The most visited religious site on Earth, with 50,000 pilgrims daily, sacred seven hills, and the legendary laddu.',
    color: 'from-yellow-500 to-amber-600', image: '/images/destinations/tirupati.jpg',
    blogs: [
      { slug: 'tirupati-balaji-darshan-guide', title: 'Complete Darshan Guide' },
    ],
  },
  {
    name: 'Rameshwaram',
    tag: 'The Sacred Island',
    emoji: '🕉️',
    description: 'Where Rama built a bridge to Lanka: longest temple corridor, 22 sacred wells, ghost town at India\'s tip.',
    color: 'from-red-500 to-rose-600', image: '/images/destinations/rameshwaram.jpg',
    blogs: [
      { slug: 'rameshwaram-sacred-island-guide', title: 'Sacred Island Guide' },
    ],
  },
  {
    name: 'Pondicherry',
    tag: 'French Riviera of India',
    emoji: '🇫🇷',
    description: 'Yellow colonial streets, French bakeries, Auroville\'s golden globe, and sunrise over the Bay of Bengal.',
    color: 'from-amber-400 to-yellow-500', image: '/images/destinations/pondicherry.jpg',
    blogs: [
      { slug: 'pondicherry-weekend-guide', title: 'Weekend Guide' },
    ],
  },
];

export default function DestinationsPage() {
  return (
    <main className="min-h-screen">
      <section className="relative text-white py-20 px-4 text-center overflow-hidden">
        <img src="/images/destinations/ooty.jpg" alt="South India destinations" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative">
          <h1 className="text-4xl font-bold drop-shadow-lg">Destinations</h1>
          <p className="mt-2 text-white/90 max-w-xl mx-auto">Explore South India one destination at a time, with detailed guides, itineraries, and insider tips</p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10 space-y-8">
        {destinations.map(dest => (
          <div key={dest.name} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="md:flex">
              <div className="md:w-2/5 min-h-[240px] relative overflow-hidden">
                <img src={dest.image} alt={dest.name} loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/20 to-transparent" />
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                  <span className="text-3xl">{dest.emoji}</span>
                  <h2 className="text-2xl font-bold mt-1 drop-shadow">{dest.name}</h2>
                  <p className="text-sm text-white/80 mt-1">{dest.tag}</p>
                </div>
              </div>
              <div className="md:w-3/5 p-6 flex flex-col justify-between">
                <div>
                  <p className="text-gray-600 leading-relaxed">{dest.description}</p>
                  <div className="mt-4 space-y-2">
                    {dest.blogs.map(blog => (
                      <Link key={blog.slug} href={`/blog/${blog.slug}`}
                        className="flex items-center justify-between rounded-lg border border-gray-100 px-4 py-3 hover:border-[#e85d04]/30 hover:bg-orange-50 transition group">
                        <span className="flex items-center gap-3 text-sm font-medium text-gray-700 group-hover:text-[#e85d04]">
                          <span className="flex h-8 w-8 items-center justify-center rounded-full bg-orange-50 group-hover:bg-[#e85d04]/10">
                            <MapPin className="w-4 h-4 text-[#e85d04]" />
                          </span>
                          {blog.title}
                        </span>
                        <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#e85d04] transition" />
                      </Link>
                    ))}
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-gray-100 flex items-center justify-between">
                  <span className="text-xs text-gray-400">{dest.blogs.length} {dest.blogs.length === 1 ? 'guide' : 'guides'} available</span>
                  <Link href={`/blog/${dest.blogs[0].slug}`} className="text-sm font-medium text-[#e85d04] hover:underline inline-flex items-center gap-1">
                    Start exploring <ArrowRight className="w-3 h-3" />
                  </Link>
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
