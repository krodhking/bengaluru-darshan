import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';
import { sendBookingNotification } from '@/lib/email';

const supabase = (() => {
  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;
  return url && key ? createClient(url, key) : null;
})();

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { bookingType, customerName, customerEmail, customerPhone, details, totalAmount } = body;

    if (!bookingType || !customerName || !customerPhone) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    // Save to Supabase
    let bookingId = null;
    if (supabase) {
      const { data } = await supabase.from('bookings').insert({
        customer_name: customerName,
        email: customerEmail || '',
        phone: customerPhone,
        booking_type: bookingType,
        reference_id: details.referenceId || '00000000-0000-0000-0000-000000000000',
        booking_date: details.date || new Date().toISOString().split('T')[0],
        num_guests: parseInt(details.passengers || details.numGuests || '1') || 1,
        total_amount: totalAmount || 0,
        status: 'pending',
        notes: details.notes || JSON.stringify(details),
      }).select('id').single();
      bookingId = data?.id;
    }

    // Send email notifications
    try {
      await sendBookingNotification({
        customerName,
        customerEmail: customerEmail || '',
        customerPhone,
        bookingType,
        details,
        totalAmount,
      });
    } catch (emailErr) {
      console.error('Email send failed:', emailErr);
      // Don't fail the booking if email fails
    }

    return NextResponse.json({ success: true, bookingId });
  } catch (err) {
    console.error('Booking error:', err);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
