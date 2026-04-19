'use client';

import { useState } from 'react';
import { Users, IndianRupee, Car, Calculator, Phone, MapPin, Calendar, Clock, Link2, Route } from 'lucide-react';
import type { Cab } from '@/lib/types';

const typeLabels: Record<string, string> = {
  hatchback: 'Hatchback', sedan: 'Sedan', suv: 'SUV',
  tempo_traveller: 'Tempo Traveller', bus: 'Bus',
};

const typeColors: Record<string, string> = {
  hatchback: 'bg-green-100 text-green-700', sedan: 'bg-blue-100 text-blue-700',
  suv: 'bg-purple-100 text-purple-700', tempo_traveller: 'bg-orange-100 text-orange-700',
  bus: 'bg-red-100 text-red-700',
};

type TripType = 'local' | 'outstation_round' | 'outstation_oneway';

function calcPrice(cab: Cab, tripType: TripType, days: number, km: number) {
  if (tripType === 'local') {
    if (!cab.local_8hr_80km) return null;
    const baseKm = 80 * days;
    const baseHr = 8 * days;
    const base = cab.local_8hr_80km * days;
    const extraKm = Math.max(0, km - baseKm) * (cab.local_extra_km ?? 0);
    return { base, extraKm, extraHr: 0, driverBatta: 0, baseKm, baseHr, total: base + extraKm };
  }
  const minKm = cab.min_km_per_day * days;
  const effectiveKm = Math.max(minKm, km);
  const base = effectiveKm * cab.price_per_km;
  const driverBatta = cab.driver_batta * days;
  const multiplier = tripType === 'outstation_oneway' ? 1.5 : 1;
  const total = base * multiplier + driverBatta;
  return { base: base * multiplier, extraKm: 0, extraHr: 0, driverBatta, baseKm: minKm, baseHr: 0, total };
}

function fmt(n: number) {
  return '₹' + n.toLocaleString('en-IN');
}

export default function CabsClient({ cabs }: { cabs: Cab[] }) {
  const [tripType, setTripType] = useState<TripType>('outstation_round');
  const [days, setDays] = useState(1);
  const [km, setKm] = useState(300);
  const [selectedCab, setSelectedCab] = useState('');
  const [form, setForm] = useState({ name: '', phone: '', email: '', pickupAddress: '', pickupMapLink: '', tripType: '' as '' | 'local' | 'outstation', destinations: '', days: 1, date: '', time: '', vehicle: '', passengers: 1, notes: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleCabSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const cabName = available.find(c => c.id === form.vehicle)?.name;
      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingType: 'cab',
          customerName: form.name,
          customerEmail: form.email,
          customerPhone: form.phone,
          details: {
            'Trip Type': form.tripType || 'Not specified',
            'Pickup Address': form.pickupAddress,
            'Google Maps': form.pickupMapLink || 'Not provided',
            'Destinations': form.destinations || 'Local',
            'Pickup Date': form.date,
            'Pickup Time': form.time,
            'Days': String(form.days),
            'Vehicle': cabName || 'Any',
            'Passengers': String(form.passengers),
            'Notes': form.notes || 'None',
            date: form.date,
            passengers: String(form.passengers),
          },
        }),
      });
      setSubmitted(true);
    } catch { /* ignore */ }
    setSubmitting(false);
  };

  const available = cabs.filter(c => c.available);
  const cab = available.find(c => c.id === selectedCab);

  return (
    <main className="min-h-screen">
      {/* Hero */}
      <section className="bg-gradient-to-br from-[#e85d04] via-[#dc2f02] to-[#9d0208] text-white py-16 text-center">
        <h1 className="text-4xl font-bold">Cab Services</h1>
        <p className="mt-2 text-orange-100 max-w-xl mx-auto">
          Reliable cabs for local sightseeing and outstation trips from Bangalore
        </p>
      </section>

      {/* Tariff Table */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-2">Vehicle Tariff</h2>
        <p className="text-gray-500 mb-6 text-sm">All rates are inclusive of AC. Toll, parking, and state permit charges extra.</p>

        <div className="overflow-x-auto rounded-xl border">
          <table className="w-full text-sm">
            <thead>
              <tr className="bg-gray-50 text-left">
                <th className="px-4 py-3 font-semibold text-gray-700">Vehicle</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Seats</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Local (8hr/80km)</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Outstation /km</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Outstation /day</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Min km/day</th>
                <th className="px-4 py-3 font-semibold text-gray-700">Driver Batta</th>
              </tr>
            </thead>
            <tbody>
              {available.map(c => (
                <tr key={c.id} className="border-t hover:bg-orange-50/50 transition">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <Car className="w-4 h-4 text-gray-400" />
                      <span className="font-medium text-gray-800">{c.name}</span>
                      <span className={`text-xs px-1.5 py-0.5 rounded ${typeColors[c.vehicle_type]}`}>
                        {typeLabels[c.vehicle_type]}
                      </span>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-gray-600">{c.capacity}</td>
                  <td className="px-4 py-3 text-gray-800 font-medium">{c.local_8hr_80km ? fmt(c.local_8hr_80km) : '—'}</td>
                  <td className="px-4 py-3 text-gray-800">{fmt(c.price_per_km)}</td>
                  <td className="px-4 py-3 text-gray-800 font-medium">{fmt(c.price_per_day)}</td>
                  <td className="px-4 py-3 text-gray-600">{c.min_km_per_day} km</td>
                  <td className="px-4 py-3 text-gray-600">{fmt(c.driver_batta)}/night</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-3 text-xs text-gray-400 space-y-1">
          <p>* Local package: Extra km at per-km rate, extra hour at per-hour rate beyond 8hr/80km.</p>
          <p>* Outstation: Minimum {available[0]?.min_km_per_day ?? 250} km/day applies. Driver batta charged per night.</p>
        </div>
      </section>

      {/* Pricing Calculator */}
      <section className="bg-gray-50 py-12">
        <div className="max-w-4xl mx-auto px-4">
          <div className="flex items-center gap-2 mb-6">
            <Calculator className="w-6 h-6 text-[#e85d04]" />
            <h2 className="text-2xl font-bold text-gray-800">Fare Estimator</h2>
          </div>

          <div className="bg-white rounded-xl shadow-md p-6">
            {/* Trip type */}
            <div className="mb-6">
              <label className="block text-sm font-medium text-gray-600 mb-2">Trip Type</label>
              <div className="flex flex-wrap gap-2">
                {([
                  ['local', 'Local (within city)'],
                  ['outstation_round', 'Outstation (Round Trip)'],
                  ['outstation_oneway', 'Outstation (One Way)'],
                ] as const).map(([val, label]) => (
                  <button key={val} onClick={() => { setTripType(val); setKm(val === 'local' ? 80 : 300); }}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition ${tripType === val ? 'bg-[#e85d04] text-white' : 'bg-gray-100 text-gray-600 hover:bg-gray-200'}`}>
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Vehicle</label>
                <select value={selectedCab} onChange={e => setSelectedCab(e.target.value)}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]">
                  <option value="">Select vehicle</option>
                  {available.map(c => (
                    <option key={c.id} value={c.id}>{c.name} ({c.capacity} seats)</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Number of Days</label>
                <input type="number" min={1} max={30} value={days} onChange={e => setDays(Math.max(1, +e.target.value))}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-600 mb-1">Estimated Distance (km)</label>
                <input type="number" min={1} value={km} onChange={e => setKm(Math.max(1, +e.target.value))}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
              </div>
            </div>

            {/* Result */}
            {cab ? (() => {
              const result = calcPrice(cab, tripType, days, km);
              if (!result) return (
                <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 text-sm text-yellow-700">
                  Local package not available for this vehicle. Try outstation.
                </div>
              );
              return (
                <div className="bg-orange-50 rounded-xl p-5">
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-semibold text-gray-800">{cab.name} — {days} day{days > 1 ? 's' : ''}</h3>
                    <span className={`text-xs px-2 py-1 rounded-full ${typeColors[cab.vehicle_type]}`}>
                      {typeLabels[cab.vehicle_type]}
                    </span>
                  </div>
                  <div className="space-y-2 text-sm">
                    {tripType === 'local' ? (
                      <>
                        <Row label={`Base (${result.baseKm} km / ${result.baseHr} hrs included)`} value={fmt(result.base)} />
                        {result.extraKm > 0 && <Row label={`Extra km (${km - result.baseKm} km × ${fmt(cab.local_extra_km ?? 0)})`} value={fmt(result.extraKm)} />}
                      </>
                    ) : (
                      <>
                        <Row label={`Distance charge (${Math.max(result.baseKm, km)} km × ${fmt(cab.price_per_km)}${tripType === 'outstation_oneway' ? ' × 1.5' : ''})`} value={fmt(result.base)} />
                        {km < result.baseKm && <p className="text-xs text-gray-400">Min {result.baseKm} km applies ({cab.min_km_per_day} km/day × {days} days)</p>}
                        <Row label={`Driver batta (${days} night${days > 1 ? 's' : ''} × ${fmt(cab.driver_batta)})`} value={fmt(result.driverBatta)} />
                      </>
                    )}
                    <div className="border-t pt-3 mt-3 flex justify-between font-bold text-lg text-gray-800">
                      <span>Estimated Total</span>
                      <span className="text-[#e85d04]">{fmt(Math.round(result.total))}</span>
                    </div>
                    <p className="text-xs text-gray-400 mt-1">* Toll, parking, state permit charges extra</p>
                  </div>
                </div>
              );
            })() : (
              <div className="bg-gray-50 rounded-xl p-8 text-center text-gray-400 text-sm">
                Select a vehicle to see fare estimate
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Vehicle Cards */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-6">Our Fleet</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {available.map(c => (
            <div key={c.id} className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-lg transition">
              <div className={`h-36 bg-gradient-to-br from-gray-100 to-gray-200 flex items-center justify-center overflow-hidden`}>
                {c.image_url ? (
                  <img src={c.image_url} alt={c.name} className="w-full h-full object-cover" />
                ) : (
                  <Car className="w-16 h-16 text-gray-300" />
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="font-semibold text-lg">{c.name}</h3>
                  <span className={`text-xs px-2 py-1 rounded-full ${typeColors[c.vehicle_type]}`}>
                    {typeLabels[c.vehicle_type]}
                  </span>
                </div>
                <div className="flex items-center gap-1 text-sm text-gray-600 mb-3">
                  <Users className="w-4 h-4" /> {c.capacity} passengers
                </div>
                <div className="grid grid-cols-2 gap-2 text-sm mb-3">
                  {c.local_8hr_80km && (
                    <div className="bg-gray-50 rounded-lg p-2 text-center">
                      <p className="text-xs text-gray-400">Local/day</p>
                      <p className="font-semibold text-gray-800">{fmt(c.local_8hr_80km)}</p>
                    </div>
                  )}
                  <div className="bg-gray-50 rounded-lg p-2 text-center">
                    <p className="text-xs text-gray-400">Outstation/km</p>
                    <p className="font-semibold text-gray-800">{fmt(c.price_per_km)}</p>
                  </div>
                </div>
                <button onClick={() => { setSelectedCab(c.id); document.getElementById('inquiry')?.scrollIntoView({ behavior: 'smooth' }); }}
                  className="w-full bg-[#e85d04] text-white py-2 rounded-lg text-sm font-medium hover:bg-orange-700 transition">
                  Book Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Booking Inquiry */}
      <section id="inquiry" className="bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4">
          <div className="bg-white rounded-xl shadow-md p-6">
            <h2 className="text-2xl font-bold mb-2 text-center text-gray-800">Book a Cab</h2>
            <p className="text-center text-sm text-gray-400 mb-6">Fill in your trip details and we&apos;ll get back to you with a quote</p>
            <form onSubmit={handleCabSubmit}
              className="space-y-5">

              {/* Personal Info */}
              <fieldset>
                <legend className="text-sm font-semibold text-gray-700 mb-3">Personal Details</legend>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="relative">
                    <Users className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                    <input type="text" placeholder="Full Name *" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })}
                      className="w-full border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                  </div>
                  <div className="relative">
                    <Phone className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                    <input type="tel" placeholder="Phone Number *" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })}
                      className="w-full border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                  </div>
                </div>
              </fieldset>

              {/* Trip Type */}
              <fieldset>
                <legend className="text-sm font-semibold text-gray-700 mb-3">Trip Details</legend>
                <div className="flex gap-3 mb-4">
                  {([['local', 'Local (within Bangalore)'], ['outstation', 'Outstation']] as const).map(([val, label]) => (
                    <button type="button" key={val} onClick={() => setForm({ ...form, tripType: val })}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition border ${form.tripType === val ? 'bg-[#e85d04] text-white border-[#e85d04]' : 'bg-white text-gray-600 border-gray-200 hover:border-gray-300'}`}>
                      {label}
                    </button>
                  ))}
                </div>

                {/* Pickup */}
                <div className="space-y-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Pickup Address *</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                      <input type="text" placeholder="e.g. Hotel Taj West End, Race Course Road" required value={form.pickupAddress} onChange={e => setForm({ ...form, pickupAddress: e.target.value })}
                        className="w-full border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Google Maps Link <span className="text-gray-300">(optional — helps us locate you exactly)</span></label>
                    <div className="relative">
                      <Link2 className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                      <input type="url" placeholder="Paste Google Maps link here" value={form.pickupMapLink} onChange={e => setForm({ ...form, pickupMapLink: e.target.value })}
                        className="w-full border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                    </div>
                  </div>
                </div>

                {/* Outstation destinations */}
                {form.tripType === 'outstation' && (
                  <div className="mt-3">
                    <label className="block text-xs font-medium text-gray-500 mb-1">Destinations / Itinerary *</label>
                    <div className="relative">
                      <Route className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                      <textarea placeholder="e.g. Bangalore → Mysore → Coorg → back to Bangalore" required rows={2} value={form.destinations} onChange={e => setForm({ ...form, destinations: e.target.value })}
                        className="w-full border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                    </div>
                  </div>
                )}

                {/* Date, Time, Days */}
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 mt-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Pickup Date *</label>
                    <div className="relative">
                      <Calendar className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                      <input type="date" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })}
                        className="w-full border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Pickup Time *</label>
                    <div className="relative">
                      <Clock className="absolute left-3 top-2.5 w-4 h-4 text-gray-400" />
                      <input type="time" required value={form.time} onChange={e => setForm({ ...form, time: e.target.value })}
                        className="w-full border rounded-lg pl-9 pr-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Number of Days</label>
                    <input type="number" min={1} max={30} value={form.days} onChange={e => setForm({ ...form, days: Math.max(1, +e.target.value) })}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                  </div>
                </div>

                {/* Vehicle & Passengers */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-3">
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Preferred Vehicle</label>
                    <select value={form.vehicle} onChange={e => setForm({ ...form, vehicle: e.target.value })}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]">
                      <option value="">Any / Not sure</option>
                      {available.map(c => (
                        <option key={c.id} value={c.id}>{c.name} ({c.capacity} seats)</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500 mb-1">Number of Passengers</label>
                    <input type="number" min={1} max={50} value={form.passengers} onChange={e => setForm({ ...form, passengers: Math.max(1, +e.target.value) })}
                      className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                  </div>
                </div>
              </fieldset>

              {/* Notes */}
              <div>
                <label className="block text-xs font-medium text-gray-500 mb-1">Special Requirements</label>
                <textarea placeholder="e.g. Need child seat, early morning pickup, luggage details..." rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })}
                  className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
              </div>

              <button type="submit" disabled={submitting} className="w-full bg-[#e85d04] text-white py-3 rounded-lg font-semibold hover:bg-orange-700 transition text-base disabled:opacity-50">
                {submitting ? 'Submitting...' : 'Submit Booking Inquiry'}
              </button>
              <p className="text-xs text-gray-400 text-center">We&apos;ll call you within 30 minutes to confirm your booking and share the final quote.</p>
              {submitted && (
                <div className="bg-green-50 border border-green-200 rounded-lg p-4 text-center">
                  <p className="text-green-700 font-medium">✅ Inquiry submitted successfully!</p>
                  <p className="text-green-600 text-sm mt-1">We&apos;ll contact you shortly. A confirmation email has been sent.</p>
                </div>
              )}
            </form>
          </div>
        </div>
      </section>
    </main>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-600">{label}</span>
      <span className="font-medium text-gray-800">{value}</span>
    </div>
  );
}
