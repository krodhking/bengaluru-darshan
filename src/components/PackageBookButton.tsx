'use client';

import { useState } from 'react';
import { X } from 'lucide-react';
import type { Package } from '@/lib/types';

export default function PackageBookButton({ pkg }: { pkg: Package }) {
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', date: '', guests: 1, notes: '' });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          bookingType: 'package',
          customerName: form.name,
          customerEmail: form.email,
          customerPhone: form.phone,
          details: {
            'Package': pkg.name,
            'Duration': pkg.duration,
            'Travel Date': form.date,
            'Guests': String(form.guests),
            'Includes Hotel': pkg.includes_hotel ? 'Yes' : 'No',
            'Includes Cab': pkg.includes_cab ? 'Yes' : 'No',
            'Notes': form.notes || 'None',
            date: form.date,
            numGuests: String(form.guests),
            referenceId: pkg.id,
          },
          totalAmount: pkg.price * form.guests,
        }),
      });
      setSubmitted(true);
    } catch { /* ignore */ }
    setSubmitting(false);
  };

  return (
    <>
      <button onClick={() => { setOpen(true); setSubmitted(false); setForm({ name: '', email: '', phone: '', date: '', guests: 1, notes: '' }); }}
        className="bg-[#e85d04] text-white px-6 py-2.5 rounded-lg font-medium hover:bg-orange-700 transition">
        Book This Package
      </button>

      {open && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl w-full max-w-md max-h-[90vh] overflow-y-auto">
            <div className="p-5 border-b flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold">{pkg.name}</h3>
                <p className="text-sm text-gray-400">{pkg.duration} · ₹{pkg.price.toLocaleString('en-IN')}/person</p>
              </div>
              <button onClick={() => setOpen(false)} className="text-gray-400 hover:text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            {submitted ? (
              <div className="p-8 text-center">
                <span className="text-4xl">✅</span>
                <h3 className="text-lg font-bold mt-3">Booking Submitted!</h3>
                <p className="text-gray-500 text-sm mt-1">We&apos;ll confirm your booking within 30 minutes.</p>
                <button onClick={() => setOpen(false)} className="mt-4 bg-[#e85d04] text-white px-6 py-2 rounded-lg text-sm">Close</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="p-5 space-y-3">
                <input type="text" placeholder="Full Name *" required value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                <div className="grid grid-cols-2 gap-3">
                  <input type="email" placeholder="Email" value={form.email} onChange={e => setForm({ ...form, email: e.target.value })} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                  <input type="tel" placeholder="Phone *" required value={form.phone} onChange={e => setForm({ ...form, phone: e.target.value })} className="border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                </div>
                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Travel Date *</label>
                    <input type="date" required value={form.date} onChange={e => setForm({ ...form, date: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                  </div>
                  <div>
                    <label className="block text-xs text-gray-500 mb-1">Number of Guests</label>
                    <input type="number" min={1} value={form.guests} onChange={e => setForm({ ...form, guests: +e.target.value || 1 })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                  </div>
                </div>
                <p className="text-sm text-gray-600">Total: <span className="font-bold text-[#e85d04]">₹{(pkg.price * form.guests).toLocaleString('en-IN')}</span></p>
                <textarea placeholder="Special requests..." rows={2} value={form.notes} onChange={e => setForm({ ...form, notes: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />
                <button type="submit" disabled={submitting} className="w-full bg-[#e85d04] text-white py-2.5 rounded-lg font-medium hover:bg-orange-700 transition disabled:opacity-50">
                  {submitting ? 'Submitting...' : 'Confirm Booking'}
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </>
  );
}
