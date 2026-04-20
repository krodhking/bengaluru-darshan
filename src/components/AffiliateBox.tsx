import { Building2, ExternalLink } from 'lucide-react';

// Set these in .env.local when you get approved:
// NEXT_PUBLIC_BOOKING_AID=your_booking_com_affiliate_id
// NEXT_PUBLIC_MMT_TRACKING_ID=your_makemytrip_tracking_id

const bookingAid = process.env.NEXT_PUBLIC_BOOKING_AID || 'PENDING';
const mmtId = process.env.NEXT_PUBLIC_MMT_TRACKING_ID || '';

interface AffiliateBoxProps {
  destination: string;
  checkin?: string;
  checkout?: string;
}

function buildBookingUrl(destination: string, checkin?: string, checkout?: string) {
  const params = new URLSearchParams({
    aid: bookingAid,
    ss: destination,
    lang: 'en-us',
    src: 'bengalurudarshan',
  });
  if (checkin) params.set('checkin', checkin);
  if (checkout) params.set('checkout', checkout);
  return `https://www.booking.com/searchresults.html?${params}`;
}

function buildMMTUrl(destination: string) {
  const params = new URLSearchParams({ city: destination });
  if (mmtId) params.set('trackingId', mmtId);
  return `https://www.makemytrip.com/hotels/hotel-listing/?${params}`;
}

export default function AffiliateBox({ destination, checkin, checkout }: AffiliateBoxProps) {
  // Hidden until affiliate IDs are configured. Set NEXT_PUBLIC_BOOKING_AID in .env.local to enable.
  if (!bookingAid || bookingAid === 'PENDING') return null;

  return (
    <div className="my-8 rounded-xl border border-orange-200 bg-orange-50 p-5">
      <div className="flex items-center gap-2 mb-3">
        <Building2 className="w-5 h-5 text-[#e85d04]" />
        <h3 className="font-bold text-gray-800">Plan Your Stay in {destination}</h3>
      </div>
      <p className="text-sm text-gray-600 mb-4">Find the best hotel deals for your {destination} trip:</p>
      <div className="flex flex-wrap gap-3">
        <a href={buildBookingUrl(destination, checkin, checkout)}
          target="_blank" rel="noopener noreferrer nofollow"
          className="inline-flex items-center gap-1.5 bg-[#003580] text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition">
          Booking.com <ExternalLink className="w-3.5 h-3.5" />
        </a>
        <a href={buildMMTUrl(destination)}
          target="_blank" rel="noopener noreferrer nofollow"
          className="inline-flex items-center gap-1.5 bg-[#eb2026] text-white px-4 py-2 rounded-lg text-sm font-medium hover:opacity-90 transition">
          MakeMyTrip <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>
      <p className="text-xs text-gray-400 mt-3">We may earn a small commission if you book through these links — at no extra cost to you.</p>
    </div>
  );
}
