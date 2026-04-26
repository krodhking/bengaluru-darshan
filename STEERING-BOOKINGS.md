# Booking Feature — Steering File

> Last updated: 2026-04-26

## Overview

All bookings (cabs, hotels, packages) flow through a single API route. Each booking is saved to Supabase and triggers email notifications via Gmail.

## Flow

```
User fills form → POST /api/bookings → Save to Supabase → Send emails
                                                          ├─ Owner notification (booking details)
                                                          └─ Customer confirmation
```

Email failure does NOT block the booking — the record is saved regardless.

## Files

| File | Purpose |
|------|---------|
| `src/app/api/bookings/route.ts` | POST handler — saves to DB + sends emails |
| `src/lib/email.ts` | Nodemailer Gmail transport + HTML email templates |
| `src/app/cabs/CabsClient.tsx` | Cab inquiry form → submits to API |
| `src/app/hotels/HotelsClient.tsx` | Hotel booking modal → submits to API |
| `src/components/PackageBookButton.tsx` | Package booking modal → submits to API |

## Booking Sources

### Cab Inquiry (inline form on `/cabs`)
- Fields: Name, Phone, Trip type, Pickup address, Google Maps link, Destinations, Date, Time, Days, Vehicle, Passengers, Notes
- No modal — form is at bottom of page
- Shows success message inline after submit

### Hotel Booking (modal on `/hotels`)
- Triggered by "Book Now" on hotel card
- Fields: Name, Email, Phone, Check-in, Check-out, Room type (from hotel data), Guests, Notes
- Shows total based on hotel's price_per_night

### Package Booking (modal on `/packages`)
- Triggered by "Book This Package" button
- Fields: Name, Email, Phone, Travel date, Guests, Notes
- Auto-calculates total: price × guests

## API: POST /api/bookings

**Request body:**
```json
{
  "bookingType": "cab" | "hotel" | "package",
  "customerName": "string",
  "customerEmail": "string",
  "customerPhone": "string",
  "details": { "key": "value pairs shown in email" },
  "totalAmount": 0
}
```

**Response:** `{ "success": true, "bookingId": "uuid" }`

**Saves to `bookings` table:**
- customer_name, email, phone
- booking_type (cab/hotel/package)
- booking_date (from details)
- num_guests (from details)
- total_amount
- status: "pending"
- notes: stringified details

## Email Notifications

Uses **Gmail SMTP** via Nodemailer.

**Owner email:** HTML table with all booking details, orange branded header
**Customer email:** Confirmation with booking summary, "we'll get back in 30 minutes" message

### Gmail Setup (⚠️ PENDING)

1. Log in to the Gmail account you want to send from
2. Go to https://myaccount.google.com/security
3. Enable **2-Step Verification** (required for app passwords)
4. Go to https://myaccount.google.com/apppasswords
5. Select "Other" → name it "Bengaluru Darshan" → click Generate
6. Copy the 16-character password (e.g. `abcd efgh ijkl mnop`)
7. Add to `.env.local`:
   ```
   GMAIL_USER=your-gmail@gmail.com
   GMAIL_APP_PASSWORD=abcdefghijklmnop
   ```
   (remove spaces from the app password)
8. Restart dev server (`npm run dev`)

## Database: `bookings` Table

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| customer_name | TEXT | Customer name |
| email | TEXT | Customer email |
| phone | TEXT | Customer phone |
| booking_type | TEXT | cab, hotel, package |
| reference_id | UUID | ID of the hotel/package (placeholder for cabs) |
| booking_date | DATE | Travel/check-in date |
| num_guests | INTEGER | Number of guests |
| total_amount | NUMERIC | Estimated total |
| status | TEXT | pending, confirmed, cancelled |
| notes | TEXT | Booking details as text |

## TODO

- [ ] Configure Gmail credentials (see setup steps above)
- [ ] Admin dashboard: view/manage bookings, change status
- [ ] Payment integration (Razorpay)
- [ ] Booking confirmation page with reference number
- [ ] Cancel/modify booking flow for customers
- [ ] Rate limiting on API to prevent spam
