'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Star, MapPin, IndianRupee } from 'lucide-react';
import type { Place } from '@/lib/types';

const categories = ['All', 'Temples', 'Parks', 'Palaces', 'Markets', 'Lakes'] as const;

const categoryColors: Record<string, string> = {
  temple: 'bg-red-100 text-red-700',
  park: 'bg-green-100 text-green-700',
  palace: 'bg-purple-100 text-purple-700',
  market: 'bg-yellow-100 text-yellow-700',
  lake: 'bg-blue-100 text-blue-700',
};

const placeholderColors: Record<string, string> = {
  temple: 'bg-red-200',
  park: 'bg-green-200',
  palace: 'bg-purple-200',
  market: 'bg-yellow-200',
  lake: 'bg-blue-200',
};

export default function PlacesClient({ places }: { places: Place[] }) {
  const [active, setActive] = useState<string>('All');

  const filtered = active === 'All'
    ? places
    : places.filter(p => p.category === active.toLowerCase().slice(0, -1));

  return (
    <main className="min-h-screen">
      <section className="bg-[#e85d04] text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Tourist Places in Bangalore</h1>
        <p className="mt-2 text-orange-100">Discover the Garden City&apos;s finest attractions</p>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActive(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${active === cat ? 'bg-[#e85d04] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(place => (
            <div key={place.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
              <div className={`h-48 ${placeholderColors[place.category]} flex items-center justify-center`}>
                <MapPin className="w-12 h-12 text-white/60" />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-lg">{place.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${categoryColors[place.category]}`}>
                    {place.category}
                  </span>
                </div>
                <p className="text-gray-600 text-sm line-clamp-2 mb-3">{place.description}</p>
                <div className="flex items-center justify-between text-sm text-gray-500">
                  <span className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    {place.rating}
                  </span>
                  <span className="flex items-center gap-1">
                    <IndianRupee className="w-3 h-3" />
                    {place.entry_fee === 0 ? 'Free' : place.entry_fee}
                  </span>
                </div>
                <Link href={`/places/${place.id}`} className="mt-3 block text-center text-sm font-medium text-[#e85d04] hover:underline">
                  View Details →
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
