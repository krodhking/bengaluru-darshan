export const dynamic = 'force-dynamic';
import { Clock, Hotel, Car, UtensilsCrossed, MapPin } from 'lucide-react';
import { getPackages } from '@/lib/data';

const bgColors = ['bg-orange-200', 'bg-blue-200', 'bg-green-200', 'bg-pink-200'];

export default async function PackagesPage() {
  const packages = await getPackages();

  return (
    <main className="min-h-screen">
      <section className="bg-[#e85d04] text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Tour Packages</h1>
        <p className="mt-2 text-orange-100">Curated experiences for every kind of traveler</p>
      </section>

      <section className="max-w-5xl mx-auto px-4 py-8 space-y-8">
        {packages.map((pkg, i) => (
          <div key={pkg.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
            <div className="md:flex">
              <div className={`md:w-1/3 h-56 md:h-auto ${bgColors[i % bgColors.length]} flex items-center justify-center`}>
                <MapPin className="w-16 h-16 text-white/40" />
              </div>
              <div className="p-6 md:w-2/3">
                <div className="flex items-center gap-3 mb-2">
                  <h2 className="text-2xl font-bold">{pkg.name}</h2>
                  <span className="bg-[#e85d04] text-white text-xs px-3 py-1 rounded-full flex items-center gap-1">
                    <Clock className="w-3 h-3" />{pkg.duration}
                  </span>
                </div>
                <p className="text-3xl font-bold text-[#e85d04] mb-3">₹{pkg.price.toLocaleString()}<span className="text-sm font-normal text-gray-500">/person</span></p>
                <p className="text-gray-600 text-sm mb-4">{pkg.description}</p>

                <div className="flex gap-4 mb-4">
                  {pkg.includes_hotel && <span className="flex items-center gap-1 text-sm text-gray-600"><Hotel className="w-4 h-4 text-[#e85d04]" />Hotel</span>}
                  {pkg.includes_cab && <span className="flex items-center gap-1 text-sm text-gray-600"><Car className="w-4 h-4 text-[#e85d04]" />Cab</span>}
                  <span className="flex items-center gap-1 text-sm text-gray-600"><UtensilsCrossed className="w-4 h-4 text-[#e85d04]" />Meals</span>
                </div>

                <div className="bg-gray-50 rounded-lg p-4 mb-4">
                  <h3 className="font-semibold text-sm mb-2">Itinerary</h3>
                  {pkg.itinerary.map((day: { day: number; title: string; activities: string[] }) => (
                    <div key={day.day} className="mb-2 last:mb-0">
                      <p className="text-sm font-medium text-[#e85d04]">Day {day.day}: {day.title}</p>
                      <p className="text-xs text-gray-500">{day.activities.join(' → ')}</p>
                    </div>
                  ))}
                </div>

                <button className="bg-[#e85d04] text-white px-6 py-2.5 rounded-lg font-medium hover:bg-orange-700 transition">
                  Book This Package
                </button>
              </div>
            </div>
          </div>
        ))}
      </section>
    </main>
  );
}
