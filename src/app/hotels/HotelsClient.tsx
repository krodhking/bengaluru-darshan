'use client';

import { useState } from 'react';
import { Star, MapPin, Wifi, Car, Coffee, Dumbbell, Wind } from 'lucide-react';
import type { Hotel } from '@/lib/types';

const amenityIcons: Record<string, React.ReactNode> = {
  WiFi: <Wifi className="w-3 h-3" />,
  Parking: <Car className="w-3 h-3" />,
  Restaurant: <Coffee className="w-3 h-3" />,
  Gym: <Dumbbell className="w-3 h-3" />,
  AC: <Wind className="w-3 h-3" />,
};

const filters = ['All', '3★', '4★', '5★'] as const;

const starColors = ['bg-gray-200', 'bg-gray-200', 'bg-yellow-100', 'bg-blue-100', 'bg-purple-100', 'bg-amber-100'];

export default function HotelsClient({ hotels }: { hotels: Hotel[] }) {
  const [active, setActive] = useState<string>('All');

  const filtered = active === 'All'
    ? hotels
    : hotels.filter(h => h.star_rating === parseInt(active));

  return (
    <main className="min-h-screen">
      <section className="bg-[#e85d04] text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Hotels in Bangalore</h1>
        <p className="mt-2 text-orange-100">Find the perfect stay for your trip</p>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="flex flex-wrap gap-2 justify-center mb-8">
          {filters.map(f => (
            <button
              key={f}
              onClick={() => setActive(f)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${active === f ? 'bg-[#e85d04] text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
            >
              {f}
            </button>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(hotel => (
            <div key={hotel.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
              <div className={`h-48 ${starColors[hotel.star_rating]} flex items-center justify-center`}>
                <span className="text-4xl opacity-40">🏨</span>
              </div>
              <div className="p-4">
                <h3 className="font-semibold text-lg">{hotel.name}</h3>
                <div className="flex items-center gap-0.5 my-1">
                  {Array.from({ length: hotel.star_rating }).map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                  ))}
                </div>
                <p className="text-2xl font-bold text-[#e85d04]">
                  ₹{hotel.price_per_night.toLocaleString()}<span className="text-sm font-normal text-gray-500">/night</span>
                </p>
                <div className="flex flex-wrap gap-1 my-3">
                  {hotel.amenities.map(a => (
                    <span key={a} className="inline-flex items-center gap-1 text-xs bg-gray-100 text-gray-600 px-2 py-1 rounded-full">
                      {amenityIcons[a] || null}{a}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-gray-500 flex items-center gap-1 mb-3">
                  <MapPin className="w-3 h-3" />{hotel.location}
                </p>
                <button className="w-full bg-[#e85d04] text-white py-2 rounded-lg font-medium hover:bg-orange-700 transition">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
