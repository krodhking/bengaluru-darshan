'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Star, MapPin, IndianRupee } from 'lucide-react';
import type { Place } from '@/lib/types';

const places: Place[] = [
  { id: '1', name: 'Lalbagh Botanical Garden', description: 'A sprawling 240-acre garden with rare plants, a stunning glass house, and a beautiful lake. One of Bangalore\'s most iconic green spaces, perfect for morning walks and nature lovers.', image_url: null, category: 'park', location: 'Mavalli, Bangalore', entry_fee: 25, timings: '6:00 AM - 7:00 PM', rating: 4.5, created_at: '' },
  { id: '2', name: 'ISKCON Temple', description: 'A magnificent temple dedicated to Lord Krishna, featuring stunning architecture, spiritual ambiance, and delicious prasadam. A must-visit for spiritual seekers.', image_url: null, category: 'temple', location: 'Rajajinagar, Bangalore', entry_fee: 0, timings: '4:15 AM - 1:00 PM, 4:00 PM - 8:30 PM', rating: 4.7, created_at: '' },
  { id: '3', name: 'Bangalore Palace', description: 'A royal palace inspired by England\'s Windsor Castle, featuring Tudor-style architecture, elegant woodcarvings, and beautiful gardens spread across 45,000 sq ft.', image_url: null, category: 'palace', location: 'Vasanth Nagar, Bangalore', entry_fee: 230, timings: '10:00 AM - 5:30 PM', rating: 4.2, created_at: '' },
  { id: '4', name: 'Cubbon Park', description: 'A lush green park in the heart of the city spanning 300 acres, home to the State Library, museums, and a variety of flora and fauna.', image_url: null, category: 'park', location: 'Kasturba Road, Bangalore', entry_fee: 0, timings: '6:00 AM - 6:00 PM', rating: 4.4, created_at: '' },
  { id: '5', name: 'KR Market', description: 'One of the oldest and largest markets in Bangalore, famous for fresh flowers, fruits, vegetables, and spices. A vibrant sensory experience.', image_url: null, category: 'market', location: 'Kalasipalya, Bangalore', entry_fee: 0, timings: '5:00 AM - 9:00 PM', rating: 4.0, created_at: '' },
  { id: '6', name: 'Ulsoor Lake', description: 'A picturesque lake in the heart of the city offering boating facilities and serene walking paths. Ideal for a peaceful evening outing.', image_url: null, category: 'lake', location: 'Ulsoor, Bangalore', entry_fee: 0, timings: '6:00 AM - 8:00 PM', rating: 4.1, created_at: '' },
  { id: '7', name: 'Bull Temple', description: 'An ancient temple housing one of the largest Nandi statues in the world, carved from a single granite boulder. A remarkable piece of Dravidian architecture.', image_url: null, category: 'temple', location: 'Basavanagudi, Bangalore', entry_fee: 0, timings: '6:00 AM - 8:00 PM', rating: 4.3, created_at: '' },
  { id: '8', name: 'Tipu Sultan\'s Summer Palace', description: 'An ornate Indo-Islamic palace built in teak, once the summer retreat of Tipu Sultan. Features beautiful frescoes, arches, and balconies.', image_url: null, category: 'palace', location: 'Albert Victor Road, Bangalore', entry_fee: 15, timings: '8:30 AM - 5:30 PM', rating: 4.0, created_at: '' },
];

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

export default function PlacesPage() {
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
