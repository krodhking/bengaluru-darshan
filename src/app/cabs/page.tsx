'use client';

import { useState } from 'react';
import { Users, IndianRupee, Car } from 'lucide-react';
import type { Cab } from '@/lib/types';

const cabs: Cab[] = [
  { id: '1', vehicle_type: 'hatchback', name: 'Swift Dzire', capacity: 4, price_per_km: 12, price_per_day: 1800, image_url: null, available: true, created_at: '' },
  { id: '2', vehicle_type: 'sedan', name: 'Honda City', capacity: 4, price_per_km: 15, price_per_day: 2500, image_url: null, available: true, created_at: '' },
  { id: '3', vehicle_type: 'suv', name: 'Toyota Innova', capacity: 7, price_per_km: 18, price_per_day: 3500, image_url: null, available: true, created_at: '' },
  { id: '4', vehicle_type: 'tempo_traveller', name: 'Force Traveller', capacity: 12, price_per_km: 22, price_per_day: 5000, image_url: null, available: false, created_at: '' },
  { id: '5', vehicle_type: 'bus', name: 'Mini Bus', capacity: 30, price_per_km: 35, price_per_day: 8000, image_url: null, available: true, created_at: '' },
];

const typeLabels: Record<string, string> = {
  hatchback: 'Hatchback', sedan: 'Sedan', suv: 'SUV', tempo_traveller: 'Tempo Traveller', bus: 'Bus',
};

const typeColors: Record<string, string> = {
  hatchback: 'bg-green-100 text-green-700', sedan: 'bg-blue-100 text-blue-700', suv: 'bg-purple-100 text-purple-700',
  tempo_traveller: 'bg-orange-100 text-orange-700', bus: 'bg-red-100 text-red-700',
};

const placeholderBg: Record<string, string> = {
  hatchback: 'bg-green-200', sedan: 'bg-blue-200', suv: 'bg-purple-200', tempo_traveller: 'bg-orange-200', bus: 'bg-red-200',
};

export default function CabsPage() {
  const [form, setForm] = useState({ name: '', phone: '', pickup: '', drop: '', date: '', vehicle: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    alert('Booking inquiry submitted! We will contact you shortly.');
    setForm({ name: '', phone: '', pickup: '', drop: '', date: '', vehicle: '' });
  };

  return (
    <main className="min-h-screen">
      <section className="bg-[#e85d04] text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Cab Services</h1>
        <p className="mt-2 text-orange-100">Comfortable rides across Bangalore and beyond</p>
      </section>

      <section className="max-w-6xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {cabs.map(cab => (
            <div key={cab.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
              <div className={`h-40 ${placeholderBg[cab.vehicle_type]} flex items-center justify-center`}>
                <Car className="w-12 h-12 text-white/50" />
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-lg">{cab.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${typeColors[cab.vehicle_type]}`}>
                    {typeLabels[cab.vehicle_type]}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-600 mb-2">
                  <Users className="w-4 h-4" /> {cab.capacity} passengers
                </div>
                <div className="flex items-center gap-4 text-sm mb-3">
                  <span className="flex items-center gap-1"><IndianRupee className="w-3 h-3" />{cab.price_per_km}/km</span>
                  <span className="flex items-center gap-1"><IndianRupee className="w-3 h-3" />{cab.price_per_day.toLocaleString()}/day</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="flex items-center gap-1.5 text-sm">
                    <span className={`w-2.5 h-2.5 rounded-full ${cab.available ? 'bg-green-500' : 'bg-red-500'}`} />
                    {cab.available ? 'Available' : 'Unavailable'}
                  </span>
                  <button
                    disabled={!cab.available}
                    className="bg-[#e85d04] text-white px-4 py-1.5 rounded-lg text-sm font-medium hover:bg-orange-700 transition disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    Book Now
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="max-w-2xl mx-auto bg-white rounded-xl shadow-md p-6">
          <h2 className="text-2xl font-bold mb-6 text-center">Booking Inquiry</h2>
          <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input type="text" placeholder="Your Name" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
            <input type="tel" placeholder="Phone Number" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
            <input type="text" placeholder="Pickup Location" required value={form.pickup} onChange={e => setForm({ ...form, pickup: e.target.value })} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
            <input type="text" placeholder="Drop Location" required value={form.drop} onChange={e => setForm({ ...form, drop: e.target.value })} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
            <input type="date" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
            <select value={form.vehicle} onChange={e => setForm({ ...form, vehicle: e.target.value })} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]">
              <option value="">Select Vehicle</option>
              {cabs.filter(c => c.available).map(c => (
                <option key={c.id} value={c.vehicle_type}>{c.name} ({typeLabels[c.vehicle_type]})</option>
              ))}
            </select>
            <button type="submit" className="md:col-span-2 bg-[#e85d04] text-white py-2.5 rounded-lg font-medium hover:bg-orange-700 transition">
              Submit Inquiry
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
