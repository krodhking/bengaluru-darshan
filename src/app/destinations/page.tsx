import Link from 'next/link';
import { MapPin, ArrowRight } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Destinations — Explore South India',
  description: 'Browse travel guides by destination — Bangalore, Mysore, Coorg, Hampi, Ooty, Gokarna, Tirupati, Pondicherry and more.',
};

const destinations = [
  {
    name: 'Bangalore',
    tag: 'The Garden City',
    emoji: '🏙️',
    description: 'Tech capital meets heritage — gardens, palaces, street food, and craft beer.',
    color: 'from-green-500 to-emerald-600',
    image: '/images/destinations/bangalore.svg',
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
    color: 'from-amber-500 to-orange-600', image: '/images/destinations/mysore.svg',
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
    color: 'from-emerald-500 to-teal-600', image: '/images/destinations/coorg.svg',
    blogs: [
      { slug: 'coorg-2-day-trip-plan', title: '2-Day Trip Plan' },
    ],
  },
  {
    name: 'Hampi',
    tag: 'Ancient Ruins',
    emoji: '🛕',
    description: 'UNESCO World Heritage ruins of the Vijayanagara Empire — stone chariots, temples, and boulders.',
    color: 'from-orange-500 to-red-600', image: '/images/destinations/hampi.svg',
    blogs: [
      { slug: 'hampi-3-day-itinerary', title: '3-Day Itinerary' },
    ],
  },
  {
    name: 'Ooty & Coonoor',
    tag: 'Queen of the Nilgiris',
    emoji: '⛰️',
    description: 'Toy trains, tea gardens, misty peaks, and colonial charm in the Nilgiri hills.',
    color: 'from-blue-500 to-indigo-600', image: '/images/destinations/ooty.svg',
    blogs: [
      { slug: 'ooty-coonoor-weekend-guide', title: 'Weekend Guide' },
    ],
  },
  {
    name: 'Chikmagalur',
    tag: 'Coffee Country',
    emoji: '☕',
    description: "Birthplace of Indian coffee — estate homestays, Mullayanagiri peak, and misty treks.",
    color: 'from-yellow-600 to-amber-700', image: '/images/destinations/chikmagalur.svg',
    blogs: [
      { slug: 'chikmagalur-coffee-estate-tour', title: 'Coffee Estate Tour' },
    ],
  },
  {
    name: 'Lepakshi',
    tag: 'Architectural Marvel',
    emoji: '🏛️',
    description: 'The hanging pillar, giant Nandi, 500-year-old murals, and the legend of Jatayu.',
    color: 'from-rose-500 to-pink-600', image: '/images/destinations/lepakshi.svg',
    blogs: [
      { slug: 'lepakshi-temple-guide', title: 'Complete Temple Guide' },
    ],
  },
  {
    name: 'Near Bangalore',
    tag: 'Day Trips & Treks',
    emoji: '🥾',
    description: 'Sunrise points, night treks, and quick escapes within 2 hours of the city.',
    color: 'from-violet-500 to-purple-600', image: '/images/destinations/nandi-hills.svg',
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
    color: 'from-cyan-500 to-blue-600', image: '/images/destinations/gokarna.svg',
    blogs: [
      { slug: 'gokarna-beach-guide', title: 'Complete Beach Guide' },
    ],
  },
  {
    name: 'Udupi',
    tag: 'Temples, Beaches & Dosas',
    emoji: '🌊',
    description: 'Birthplace of the masala dosa, volcanic rock islands, ancient Krishna temple, and Karnataka\'s cleanest beaches.',
    color: 'from-teal-500 to-cyan-600', image: '/images/destinations/udupi.svg',
    blogs: [
      { slug: 'udupi-temples-beaches-cuisine', title: 'Temples, Beaches & Cuisine' },
    ],
  },
  {
    name: 'Tirupati',
    tag: 'The Richest Temple',
    emoji: '🙏',
    description: 'The most visited religious site on Earth — 50,000 pilgrims daily, sacred seven hills, and the legendary laddu.',
    color: 'from-yellow-500 to-amber-600', image: '/images/destinations/tirupati.svg',
    blogs: [
      { slug: 'tirupati-balaji-darshan-guide', title: 'Complete Darshan Guide' },
    ],
  },
  {
    name: 'Rameshwaram',
    tag: 'The Sacred Island',
    emoji: '🕉️',
    description: 'Where Rama built a bridge to Lanka — longest temple corridor, 22 sacred wells, ghost town at India\'s tip.',
    color: 'from-red-500 to-rose-600', image: '/images/destinations/rameshwaram.svg',
    blogs: [
      { slug: 'rameshwaram-sacred-island-guide', title: 'Sacred Island Guide' },
    ],
  },
  {
    name: 'Pondicherry',
    tag: 'French Riviera of India',
    emoji: '🇫🇷',
    description: 'Yellow colonial streets, French bakeries, Auroville\'s golden globe, and sunrise over the Bay of Bengal.',
    color: 'from-amber-400 to-yellow-500', image: '/images/destinations/pondicherry.svg',
    blogs: [
      { slug: 'pondicherry-weekend-guide', title: 'Weekend Guide' },
    ],
  },
];

export default function DestinationsPage() {
  return (
    <main className="min-h-screen">
      <section className="bg-gradient-to-br from-[#e85d04] via-[#dc2f02] to-[#9d0208] text-white py-16 px-4 text-center">
        <h1 className="text-4xl font-bold">Destinations</h1>
        <p className="mt-2 text-orange-100 max-w-xl mx-auto">Explore South India one destination at a time — detailed guides, itineraries, and insider tips</p>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-10 space-y-8">
        {destinations.map(dest => (
          <div key={dest.name} className="bg-white rounded-2xl shadow-md overflow-hidden hover:shadow-lg transition">
            <div className="md:flex">
              <div className={`md:w-1/3 bg-gradient-to-br ${dest.color} p-8 flex flex-col justify-center text-white min-h-[200px] relative overflow-hidden`}>
                <img src={dest.image} alt={dest.name} className="absolute inset-0 w-full h-full object-cover mix-blend-overlay opacity-60" />
                <div className="relative">
                  <span className="text-4xl mb-2">{dest.emoji}</span>
                  <h2 className="text-2xl font-bold">{dest.name}</h2>
                  <p className="text-sm text-white/80 mt-1">{dest.tag}</p>
                </div>
              </div>
              <div className="md:w-2/3 p-6">
                <p className="text-gray-600 mb-4">{dest.description}</p>
                <h3 className="text-sm font-semibold text-gray-400 uppercase tracking-wide mb-3">Travel Guides</h3>
                <div className="space-y-2">
                  {dest.blogs.map(blog => (
                    <Link key={blog.slug} href={`/blog/${blog.slug}`}
                      className="flex items-center justify-between bg-gray-50 rounded-lg px-4 py-3 hover:bg-orange-50 hover:text-[#e85d04] transition group">
                      <span className="flex items-center gap-2 text-sm font-medium">
                        <MapPin className="w-4 h-4 text-gray-400 group-hover:text-[#e85d04]" />
                        {blog.title}
                      </span>
                      <ArrowRight className="w-4 h-4 text-gray-300 group-hover:text-[#e85d04] transition" />
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
