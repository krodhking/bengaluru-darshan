import Link from 'next/link';
import { MapPin } from 'lucide-react';

const explore = [
  { href: '/destinations', label: 'Destinations' },
  { href: '/blog', label: 'Travel Blog' },
  { href: '/about', label: 'About Us' },
  // Hidden for Phase 1. Uncomment when ready:
  // { href: '/places', label: 'Places' },
  // { href: '/hotels', label: 'Hotels' },
  // { href: '/cabs', label: 'Cabs' },
  // { href: '/packages', label: 'Packages' },
];

const popular = [
  { href: '/blog/lepakshi-temple-guide', label: 'Lepakshi Temple' },
  { href: '/blog/nandi-hills-sunrise-guide', label: 'Nandi Hills' },
  { href: '/blog/coorg-2-day-trip-plan', label: 'Coorg Trip Plan' },
  { href: '/blog/hampi-3-day-itinerary', label: 'Hampi Itinerary' },
];

export default function Footer() {
  return (
    <footer className="bg-[#1a1a2e] text-gray-300">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-12 sm:grid-cols-2 lg:grid-cols-3">
        {/* Brand */}
        <div>
          <div className="mb-3 flex items-center gap-2 text-lg font-bold text-white">
            <MapPin className="h-5 w-5 text-primary" />
            Bengaluru Darshan
          </div>
          <p className="text-sm">Your guide to Bangalore and South India: temples, treks, food, and hidden gems.</p>
        </div>

        {/* Explore */}
        <div>
          <h4 className="mb-3 font-semibold text-white">Explore</h4>
          <ul className="space-y-2 text-sm">
            {explore.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-primary transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        {/* Popular Guides */}
        <div>
          <h4 className="mb-3 font-semibold text-white">Popular Guides</h4>
          <ul className="space-y-2 text-sm">
            {popular.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-primary transition-colors">
                  {l.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="border-t border-gray-700 py-4 text-center text-xs text-gray-500">
        © {new Date().getFullYear()} Bengaluru Darshan. All rights reserved. · <Link href="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
      </div>
    </footer>
  );
}
