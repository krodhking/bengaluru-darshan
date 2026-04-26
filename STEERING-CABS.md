# Cab Feature — Steering File

> Last updated: 2026-04-26

## Overview

The cab page (`/cabs`) lets users browse vehicles, estimate fares, and submit booking inquiries for local and outstation trips from Bangalore.

## Page Sections (top to bottom)

1. **Hero Banner** — gradient header with title
2. **Vehicle Tariff Table** — all vehicles with rates in a clean table
3. **Fare Estimator** — interactive calculator
4. **Our Fleet** — vehicle cards with images and "Book Now" button
5. **Booking Inquiry Form** — detailed trip inquiry form

## Files

| File | Purpose |
|------|---------|
| `src/app/cabs/page.tsx` | Server component, fetches cabs from Supabase |
| `src/app/cabs/CabsClient.tsx` | Client component with all UI, calculator, form |
| `src/lib/types.ts` | `Cab` interface |
| `src/lib/data.ts` | `getCabs()` function |
| `supabase/schema.sql` | Table schema + seed data |
| `public/images/cabs/` | Vehicle images (hatchback, sedan, suv, tempo, bus) |

## Database: `cabs` Table

| Column | Type | Description |
|--------|------|-------------|
| id | UUID | Primary key |
| vehicle_type | TEXT | sedan, suv, hatchback, tempo_traveller, bus |
| name | TEXT | Display name (e.g. "Toyota Innova Crysta") |
| capacity | INTEGER | Passenger count |
| price_per_km | NUMERIC | Outstation per-km rate |
| price_per_day | NUMERIC | Outstation per-day rate |
| min_km_per_day | INTEGER | Minimum km charged per day (default 250) |
| driver_batta | NUMERIC | Driver allowance per night |
| local_8hr_80km | NUMERIC | Local day package rate (8hrs/80km). NULL if not available |
| local_extra_km | NUMERIC | Extra km charge beyond 80km (local) |
| local_extra_hr | NUMERIC | Extra hour charge beyond 8hrs (local) |
| image_url | TEXT | Path to vehicle image |
| available | BOOLEAN | Show/hide on site |

## Pricing Model

### Local (within Bangalore)
```
Base = local_8hr_80km × number_of_days
Extra km = max(0, total_km - 80 × days) × local_extra_km
Total = Base + Extra km
```
- Package: 8 hours / 80 km per day
- No driver batta for local trips

### Outstation (Round Trip)
```
Effective km = max(min_km_per_day × days, actual_km)
Distance charge = effective_km × price_per_km
Driver batta = driver_batta × days
Total = Distance charge + Driver batta
```
- Minimum 250 km/day applies (300 for larger vehicles)

### Outstation (One Way)
```
Same as round trip but distance charge × 1.5 multiplier
```

### Not included in estimate
- Toll charges
- Parking fees
- State permit charges
- Night driving charges (if applicable)

## Current Vehicles (7)

| Vehicle | Type | Seats | Local/day | Outstation/km |
|---------|------|-------|-----------|---------------|
| Swift Dzire | Hatchback | 4 | ₹1,800 | ₹12 |
| Toyota Etios | Sedan | 4 | ₹2,200 | ₹14 |
| Toyota Innova | SUV | 7 | ₹2,800 | ₹16 |
| Toyota Innova Crysta | SUV | 7 | ₹3,200 | ₹18 |
| Force Traveller 12-seat | Tempo | 12 | ₹4,500 | ₹22 |
| Force Traveller 17-seat | Tempo | 17 | ₹5,500 | ₹26 |
| Mini Bus 25-seat | Bus | 25 | N/A | ₹32 |

## Booking Inquiry Form Fields

**Personal:** Name, Phone
**Trip:** Trip type (Local/Outstation), Pickup address, Google Maps link (optional), Destinations/itinerary (outstation only), Pickup date, Pickup time, Number of days, Preferred vehicle, Number of passengers
**Other:** Special requirements (free text)

Currently form just shows an alert — not connected to Supabase or email notifications yet.

## TODO

- [ ] Save inquiry to Supabase (new `cab_inquiries` table)
- [ ] Send email notification to owner on new inquiry
- [ ] Send confirmation to customer
- [ ] Add actual vehicle images (current ones are stock photos)
- [ ] Airport transfer as a separate trip type with fixed pricing
- [ ] Popular routes with pre-calculated prices (e.g. Bangalore → Mysore ₹X)
