'use client';

import { useState } from 'react';
import { Package, Building2, Car, CheckCircle, ArrowLeft, ArrowRight } from 'lucide-react';

const samplePackages = [
  { id: '1', name: 'Heritage Walk', price: 1500 },
  { id: '2', name: 'Weekend Getaway', price: 5500 },
  { id: '3', name: 'Complete Explorer', price: 12000 },
];
const sampleHotels = [
  { id: '1', name: 'Taj West End', price: 8000 },
  { id: '2', name: 'ITC Gardenia', price: 7500 },
  { id: '3', name: 'Lemon Tree Premier', price: 4000 },
  { id: '4', name: 'OYO Townhouse', price: 1500 },
];
const vehicleTypes = ['sedan', 'suv', 'hatchback', 'tempo_traveller', 'bus'] as const;
const vehiclePrices: Record<string, number> = { sedan: 2500, suv: 3500, hatchback: 1800, tempo_traveller: 5000, bus: 8000 };

const steps = ['Select Type', 'Details', 'Confirm'];

export default function BookingPage() {
  const [step, setStep] = useState(0);
  const [confirmed, setConfirmed] = useState(false);
  const [bookingRef, setBookingRef] = useState('');
  const [form, setForm] = useState({
    type: '' as '' | 'package' | 'hotel' | 'cab',
    name: '', email: '', phone: '', date: '', numGuests: 1,
    packageId: '', hotelId: '', checkIn: '', checkOut: '',
    pickup: '', drop: '', vehicleType: 'sedan',
  });

  const set = (fields: Partial<typeof form>) => setForm(f => ({ ...f, ...fields }));

  const totalAmount = () => {
    if (form.type === 'package') return samplePackages.find(p => p.id === form.packageId)?.price ?? 0;
    if (form.type === 'hotel') {
      const hotel = sampleHotels.find(h => h.id === form.hotelId);
      if (!hotel || !form.checkIn || !form.checkOut) return 0;
      const nights = Math.max(1, Math.ceil((new Date(form.checkOut).getTime() - new Date(form.checkIn).getTime()) / 86400000));
      return hotel.price * nights;
    }
    if (form.type === 'cab') return vehiclePrices[form.vehicleType] ?? 0;
    return 0;
  };

  const handleConfirm = () => {
    setBookingRef('BLR-' + Date.now().toString(36).toUpperCase());
    setConfirmed(true);
  };

  if (confirmed) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 max-w-md w-full text-center">
          <CheckCircle className="w-16 h-16 text-green-500 mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-gray-800 mb-2">Booking Confirmed!</h2>
          <p className="text-gray-500 mb-4">Your reference number</p>
          <p className="text-2xl font-mono font-bold text-orange-500 mb-6">{bookingRef}</p>
          <p className="text-sm text-gray-500 mb-6">A confirmation email will be sent to {form.email}</p>
          <a href="/" className="inline-block bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600">
            Back to Home
          </a>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-3xl font-bold text-center text-gray-800 mb-8">Book Your Experience</h1>

        {/* Step Indicator */}
        <div className="flex items-center justify-center gap-2 mb-10">
          {steps.map((s, i) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold ${i <= step ? 'bg-orange-500 text-white' : 'bg-gray-200 text-gray-500'}`}>
                {i + 1}
              </div>
              <span className={`text-sm ${i <= step ? 'text-orange-600 font-medium' : 'text-gray-400'}`}>{s}</span>
              {i < steps.length - 1 && <div className={`w-10 h-0.5 ${i < step ? 'bg-orange-500' : 'bg-gray-200'}`} />}
            </div>
          ))}
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          {/* Step 1: Select Type */}
          {step === 0 && (
            <div>
              <h2 className="text-xl font-semibold mb-6 text-gray-700">What would you like to book?</h2>
              <div className="grid grid-cols-3 gap-4">
                {([['package', Package, 'Tour Package'], ['hotel', Building2, 'Hotel Stay'], ['cab', Car, 'Cab Rental']] as const).map(([type, Icon, label]) => (
                  <button key={type} onClick={() => { set({ type }); setStep(1); }}
                    className={`p-6 rounded-xl border-2 flex flex-col items-center gap-3 transition-all hover:border-orange-500 hover:shadow-md ${form.type === type ? 'border-orange-500 bg-orange-50' : 'border-gray-200'}`}>
                    <Icon className="w-10 h-10 text-orange-500" />
                    <span className="font-medium text-gray-700">{label}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Step 2: Details */}
          {step === 1 && (
            <div>
              <h2 className="text-xl font-semibold mb-6 text-gray-700">Enter Details</h2>
              <div className="space-y-4">
                <Input label="Full Name" value={form.name} onChange={v => set({ name: v })} />
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Email" type="email" value={form.email} onChange={v => set({ email: v })} />
                  <Input label="Phone" type="tel" value={form.phone} onChange={v => set({ phone: v })} />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <Input label="Date" type="date" value={form.date} onChange={v => set({ date: v })} />
                  <Input label="Guests" type="number" value={String(form.numGuests)} onChange={v => set({ numGuests: Number(v) || 1 })} />
                </div>

                {form.type === 'package' && (
                  <Select label="Select Package" value={form.packageId} onChange={v => set({ packageId: v })}
                    options={samplePackages.map(p => ({ value: p.id, label: `${p.name} - ₹${p.price}` }))} />
                )}
                {form.type === 'hotel' && (
                  <>
                    <Select label="Select Hotel" value={form.hotelId} onChange={v => set({ hotelId: v })}
                      options={sampleHotels.map(h => ({ value: h.id, label: `${h.name} - ₹${h.price}/night` }))} />
                    <div className="grid grid-cols-2 gap-4">
                      <Input label="Check-in" type="date" value={form.checkIn} onChange={v => set({ checkIn: v })} />
                      <Input label="Check-out" type="date" value={form.checkOut} onChange={v => set({ checkOut: v })} />
                    </div>
                  </>
                )}
                {form.type === 'cab' && (
                  <>
                    <div className="grid grid-cols-2 gap-4">
                      <Input label="Pickup Location" value={form.pickup} onChange={v => set({ pickup: v })} />
                      <Input label="Drop Location" value={form.drop} onChange={v => set({ drop: v })} />
                    </div>
                    <Select label="Vehicle Type" value={form.vehicleType} onChange={v => set({ vehicleType: v })}
                      options={vehicleTypes.map(v => ({ value: v, label: `${v.replace('_', ' ')} - ₹${vehiclePrices[v]}/day` }))} />
                  </>
                )}
              </div>
              <div className="flex justify-between mt-6">
                <button onClick={() => setStep(0)} className="flex items-center gap-1 text-gray-500 hover:text-gray-700">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button onClick={() => setStep(2)} className="flex items-center gap-1 bg-orange-500 text-white px-5 py-2 rounded-lg hover:bg-orange-600">
                  Review <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}

          {/* Step 3: Confirm */}
          {step === 2 && (
            <div>
              <h2 className="text-xl font-semibold mb-6 text-gray-700">Review & Confirm</h2>
              <div className="bg-gray-50 rounded-xl p-5 space-y-3 text-sm">
                <Row label="Booking Type" value={form.type} />
                <Row label="Name" value={form.name} />
                <Row label="Email" value={form.email} />
                <Row label="Phone" value={form.phone} />
                <Row label="Date" value={form.date} />
                <Row label="Guests" value={String(form.numGuests)} />
                {form.type === 'package' && <Row label="Package" value={samplePackages.find(p => p.id === form.packageId)?.name ?? ''} />}
                {form.type === 'hotel' && (
                  <>
                    <Row label="Hotel" value={sampleHotels.find(h => h.id === form.hotelId)?.name ?? ''} />
                    <Row label="Check-in" value={form.checkIn} />
                    <Row label="Check-out" value={form.checkOut} />
                  </>
                )}
                {form.type === 'cab' && (
                  <>
                    <Row label="Pickup" value={form.pickup} />
                    <Row label="Drop" value={form.drop} />
                    <Row label="Vehicle" value={form.vehicleType.replace('_', ' ')} />
                  </>
                )}
                <div className="border-t pt-3 mt-3 flex justify-between font-bold text-lg text-gray-800">
                  <span>Total Amount</span>
                  <span className="text-orange-500">₹{totalAmount().toLocaleString()}</span>
                </div>
              </div>
              <div className="flex justify-between mt-6">
                <button onClick={() => setStep(1)} className="flex items-center gap-1 text-gray-500 hover:text-gray-700">
                  <ArrowLeft className="w-4 h-4" /> Back
                </button>
                <button onClick={handleConfirm} className="bg-orange-500 text-white px-6 py-2 rounded-lg hover:bg-orange-600 font-medium">
                  Confirm Booking
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Input({ label, value, onChange, type = 'text' }: { label: string; value: string; onChange: (v: string) => void; type?: string }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
      <input type={type} value={value} onChange={e => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent" />
    </div>
  );
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: { value: string; label: string }[] }) {
  return (
    <div>
      <label className="block text-sm font-medium text-gray-600 mb-1">{label}</label>
      <select value={value} onChange={e => onChange(e.target.value)}
        className="w-full border border-gray-300 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent">
        <option value="">Select...</option>
        {options.map(o => <option key={o.value} value={o.value}>{o.label}</option>)}
      </select>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex justify-between">
      <span className="text-gray-500">{label}</span>
      <span className="font-medium text-gray-800 capitalize">{value}</span>
    </div>
  );
}
