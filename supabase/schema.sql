-- Bangalore Tourism Website Schema

CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Places
CREATE TABLE places (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  category TEXT NOT NULL CHECK (category IN ('temple', 'park', 'palace', 'market', 'lake')),
  location TEXT,
  entry_fee NUMERIC(10, 2) DEFAULT 0,
  timings TEXT,
  rating NUMERIC(2, 1) DEFAULT 0 CHECK (rating >= 0 AND rating <= 5),
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Hotels
CREATE TABLE hotels (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  city TEXT NOT NULL DEFAULT 'Bangalore',
  property_type TEXT NOT NULL DEFAULT 'hotel' CHECK (property_type IN ('hotel', 'resort', 'homestay', 'villa', 'lodge')),
  star_rating INTEGER NOT NULL CHECK (star_rating >= 1 AND star_rating <= 5),
  price_per_night NUMERIC(10, 2) NOT NULL,
  amenities TEXT[] DEFAULT '{}',
  room_types JSONB DEFAULT '[]',
  location TEXT,
  contact TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Cabs
CREATE TABLE cabs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  vehicle_type TEXT NOT NULL CHECK (vehicle_type IN ('sedan', 'suv', 'hatchback', 'tempo_traveller', 'bus')),
  name TEXT NOT NULL,
  capacity INTEGER NOT NULL,
  price_per_km NUMERIC(10, 2) NOT NULL,
  price_per_day NUMERIC(10, 2) NOT NULL,
  min_km_per_day INTEGER NOT NULL DEFAULT 250,
  driver_batta NUMERIC(10, 2) NOT NULL DEFAULT 400,
  local_8hr_80km NUMERIC(10, 2),
  local_extra_km NUMERIC(10, 2),
  local_extra_hr NUMERIC(10, 2),
  image_url TEXT,
  available BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Packages
CREATE TABLE packages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name TEXT NOT NULL,
  description TEXT,
  image_url TEXT,
  duration TEXT NOT NULL,
  price NUMERIC(10, 2) NOT NULL,
  includes_hotel BOOLEAN DEFAULT false,
  includes_cab BOOLEAN DEFAULT false,
  places UUID[] DEFAULT '{}',
  itinerary JSONB DEFAULT '[]',
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Blogs
CREATE TABLE blogs (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT,
  excerpt TEXT,
  cover_image TEXT,
  image_url TEXT,
  category TEXT DEFAULT 'travel' CHECK (category IN ('travel', 'temples', 'food', 'nature', 'heritage', 'tips')),
  tags TEXT[] DEFAULT '{}',
  read_time INTEGER DEFAULT 5,
  author TEXT NOT NULL,
  published BOOLEAN DEFAULT false,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Blog Feedback
CREATE TABLE blog_feedback (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  blog_slug TEXT NOT NULL,
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment TEXT,
  name TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- Bookings
CREATE TABLE bookings (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  customer_name TEXT NOT NULL,
  email TEXT NOT NULL,
  phone TEXT,
  booking_type TEXT NOT NULL CHECK (booking_type IN ('package', 'cab', 'hotel')),
  reference_id UUID NOT NULL,
  booking_date DATE NOT NULL,
  num_guests INTEGER DEFAULT 1,
  total_amount NUMERIC(10, 2) NOT NULL,
  status TEXT DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'cancelled')),
  notes TEXT,
  created_at TIMESTAMPTZ DEFAULT now()
);

-- ============================================================
-- Sample Data
-- ============================================================

-- Places
INSERT INTO places (id, name, description, image_url, category, location, entry_fee, timings, rating) VALUES
  ('a1b2c3d4-0001-4000-8000-000000000001', 'Lalbagh Botanical Garden', 'A sprawling 240-acre botanical garden with a stunning glass house, rare plants, and a beautiful lake.', '/images/places/lalbagh.jpg', 'park', 'Mavalli, Bangalore 560004', 25.00, '6:00 AM - 7:00 PM', 4.5),
  ('a1b2c3d4-0001-4000-8000-000000000002', 'Cubbon Park', 'A lush green park spread over 300 acres in the heart of the city, perfect for morning walks and picnics.', '/images/places/cubbon-park.jpg', 'park', 'Kasturba Road, Bangalore 560001', 0.00, '6:00 AM - 6:00 PM', 4.3),
  ('a1b2c3d4-0001-4000-8000-000000000003', 'Bangalore Palace', 'A Tudor-style palace built in 1887, inspired by England''s Windsor Castle, with beautiful woodcarvings and art.', '/images/places/bangalore-palace.jpg', 'palace', 'Vasanth Nagar, Bangalore 560052', 230.00, '10:00 AM - 5:30 PM', 4.2),
  ('a1b2c3d4-0001-4000-8000-000000000004', 'Vidhana Soudha', 'The seat of Karnataka''s state legislature, a magnificent Neo-Dravidian granite building illuminated at night.', '/images/places/vidhana-soudha.jpg', 'palace', 'Dr Ambedkar Veedhi, Bangalore 560001', 0.00, 'Exterior viewable anytime; interior restricted', 4.4),
  ('a1b2c3d4-0001-4000-8000-000000000005', 'ISKCON Temple', 'One of the largest ISKCON temples in the world, a stunning hilltop temple dedicated to Lord Krishna.', '/images/places/iskcon-temple.jpg', 'temple', 'Hare Krishna Hill, Rajajinagar, Bangalore 560010', 0.00, '7:15 AM - 1:00 PM, 4:15 PM - 8:20 PM', 4.6);

-- Hotels
INSERT INTO hotels (id, name, description, image_url, city, property_type, star_rating, price_per_night, amenities, room_types, location, contact) VALUES
  -- Bangalore
  ('b2c3d4e5-0002-4000-8000-000000000001', 'Taj West End', 'A heritage luxury hotel set amidst 20 acres of tropical gardens in the heart of Bangalore.', '/images/hotels/taj-west-end.jpg', 'Bangalore', 'hotel', 5, 12000.00, ARRAY['WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Valet Parking'], '[{"name": "Deluxe Room", "price": 12000, "capacity": 2}, {"name": "Premium Suite", "price": 22000, "capacity": 2}, {"name": "Heritage Suite", "price": 35000, "capacity": 3}]'::JSONB, 'Race Course Road, Bangalore 560001', '+91-80-66605660'),
  ('b2c3d4e5-0002-4000-8000-000000000002', 'ITC Gardenia', 'A LEED Platinum-certified luxury hotel offering world-class dining and impeccable service.', '/images/hotels/itc-gardenia.jpg', 'Bangalore', 'hotel', 5, 10000.00, ARRAY['WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Business Center'], '[{"name": "Executive Room", "price": 10000, "capacity": 2}, {"name": "Tower Suite", "price": 18000, "capacity": 2}, {"name": "Presidential Suite", "price": 45000, "capacity": 4}]'::JSONB, 'Residency Road, Bangalore 560025', '+91-80-22119898'),
  ('b2c3d4e5-0002-4000-8000-000000000003', 'Lemon Tree Premier', 'A contemporary upscale hotel with vibrant interiors and excellent connectivity.', '/images/hotels/lemon-tree.jpg', 'Bangalore', 'hotel', 4, 4500.00, ARRAY['WiFi', 'Pool', 'Restaurant', 'Gym', 'Parking'], '[{"name": "Superior Room", "price": 4500, "capacity": 2}, {"name": "Deluxe Room", "price": 6000, "capacity": 2}]'::JSONB, 'Whitefield, Bangalore 560066', '+91-80-41371234'),
  ('b2c3d4e5-0002-4000-8000-000000000004', 'Treebo Trend Royale', 'A budget-friendly hotel with modern amenities, ideal for solo travelers and short trips.', '/images/hotels/treebo.jpg', 'Bangalore', 'hotel', 3, 1800.00, ARRAY['WiFi', 'AC', 'TV', 'Parking'], '[{"name": "Standard Room", "price": 1800, "capacity": 2}, {"name": "Deluxe Room", "price": 2500, "capacity": 2}]'::JSONB, 'Koramangala, Bangalore 560034', '+91-9313931393'),

  -- Mysore
  ('b2c3d4e5-0002-4000-8000-000000000010', 'Radisson Blu Plaza Mysore', 'Luxury hotel near Mysore Palace with rooftop pool and panoramic city views.', NULL, 'Mysore', 'hotel', 5, 7500.00, ARRAY['WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym'], '[{"name": "Superior Room", "price": 7500, "capacity": 2}, {"name": "Business Suite", "price": 12000, "capacity": 2}]'::JSONB, 'Nazarbad, Mysore 570010', '+91-821-4255566'),
  ('b2c3d4e5-0002-4000-8000-000000000011', 'Royal Orchid Metropole', 'A heritage hotel built in 1920, blending colonial charm with modern luxury.', NULL, 'Mysore', 'hotel', 4, 5000.00, ARRAY['WiFi', 'Pool', 'Restaurant', 'Parking'], '[{"name": "Heritage Room", "price": 5000, "capacity": 2}, {"name": "Royal Suite", "price": 9000, "capacity": 3}]'::JSONB, 'Jhansi Lakshmi Bai Road, Mysore 570005', '+91-821-4255566'),
  ('b2c3d4e5-0002-4000-8000-000000000012', 'Hotel Pai Vista', 'Well-located mid-range hotel walking distance from Mysore Palace.', NULL, 'Mysore', 'hotel', 3, 2200.00, ARRAY['WiFi', 'Restaurant', 'Parking', 'AC'], '[{"name": "Standard Room", "price": 2200, "capacity": 2}, {"name": "Deluxe Room", "price": 3200, "capacity": 2}]'::JSONB, 'Nazarbad Main Road, Mysore 570010', '+91-821-4005500'),

  -- Coorg
  ('b2c3d4e5-0002-4000-8000-000000000020', 'Tamara Coorg', 'An award-winning luxury resort nestled in a 180-acre coffee and spice plantation.', NULL, 'Coorg', 'resort', 5, 18000.00, ARRAY['WiFi', 'Pool', 'Spa', 'Restaurant', 'Nature Trails'], '[{"name": "Luxury Cottage", "price": 18000, "capacity": 2}, {"name": "Pool Villa", "price": 32000, "capacity": 4}]'::JSONB, 'Yavakapadi Village, Madikeri, Coorg', '+91-8272-265555'),
  ('b2c3d4e5-0002-4000-8000-000000000021', 'Ibnii Coorg', 'Eco-luxury resort with stunning valley views and private plunge pools.', NULL, 'Coorg', 'resort', 5, 15000.00, ARRAY['WiFi', 'Pool', 'Spa', 'Restaurant', 'Bonfire'], '[{"name": "Lily Pond Room", "price": 15000, "capacity": 2}, {"name": "Pool Hut", "price": 25000, "capacity": 2}]'::JSONB, 'Madikeri, Coorg 571201', '+91-8272-229900'),
  ('b2c3d4e5-0002-4000-8000-000000000022', 'Coorg Wilderness Resort', 'A nature retreat with treehouse stays and plantation walks.', NULL, 'Coorg', 'resort', 4, 6500.00, ARRAY['WiFi', 'Restaurant', 'Nature Trails', 'Bonfire'], '[{"name": "Cottage", "price": 6500, "capacity": 2}, {"name": "Treehouse", "price": 9000, "capacity": 2}]'::JSONB, 'Virajpet, Coorg 571218', '+91-9845012345'),

  -- Ooty
  ('b2c3d4e5-0002-4000-8000-000000000030', 'Savoy Hotel Ooty', 'A grand heritage hotel from 1829 surrounded by 5.5 acres of botanical gardens.', NULL, 'Ooty', 'hotel', 5, 9000.00, ARRAY['WiFi', 'Restaurant', 'Spa', 'Garden', 'Fireplace'], '[{"name": "Classic Room", "price": 9000, "capacity": 2}, {"name": "Heritage Suite", "price": 16000, "capacity": 3}]'::JSONB, 'Sylks Road, Ooty 643001', '+91-423-2225500'),
  ('b2c3d4e5-0002-4000-8000-000000000031', 'Sterling Ooty Elk Hill', 'Hillside resort with panoramic views of the Nilgiri mountains.', NULL, 'Ooty', 'resort', 4, 5500.00, ARRAY['WiFi', 'Restaurant', 'Indoor Games', 'Parking'], '[{"name": "Studio Room", "price": 5500, "capacity": 2}, {"name": "Valley View Suite", "price": 8000, "capacity": 3}]'::JSONB, 'Elk Hill, Ooty 643001', '+91-423-2225000'),

  -- Mangalore
  ('b2c3d4e5-0002-4000-8000-000000000040', 'The Gateway Hotel Mangalore', 'Beachside luxury hotel with ocean views and multi-cuisine dining.', NULL, 'Mangalore', 'hotel', 4, 5500.00, ARRAY['WiFi', 'Pool', 'Restaurant', 'Gym', 'Beach Access'], '[{"name": "Superior Room", "price": 5500, "capacity": 2}, {"name": "Sea View Suite", "price": 9000, "capacity": 2}]'::JSONB, 'Old Port Road, Mangalore 575001', '+91-824-6660420'),
  ('b2c3d4e5-0002-4000-8000-000000000041', 'Hotel Moti Mahal', 'Well-known budget hotel in the heart of Mangalore city.', NULL, 'Mangalore', 'hotel', 3, 2000.00, ARRAY['WiFi', 'Restaurant', 'AC', 'Parking'], '[{"name": "Standard Room", "price": 2000, "capacity": 2}, {"name": "Deluxe Room", "price": 3000, "capacity": 2}]'::JSONB, 'Falnir Road, Mangalore 575002', '+91-824-2441411'),

  -- Hampi
  ('b2c3d4e5-0002-4000-8000-000000000050', 'Evolve Back Hampi', 'Ultra-luxury resort inspired by Vijayanagara architecture with private pools.', NULL, 'Hampi', 'resort', 5, 25000.00, ARRAY['WiFi', 'Pool', 'Spa', 'Restaurant', 'Heritage Tours'], '[{"name": "Royal Suite", "price": 25000, "capacity": 2}, {"name": "Grand Royal Suite", "price": 40000, "capacity": 4}]'::JSONB, 'Kamalapura, Hampi 583221', '+91-8394-241777'),
  ('b2c3d4e5-0002-4000-8000-000000000051', 'Clarks Inn Hampi', 'Comfortable mid-range hotel close to the Hampi ruins.', NULL, 'Hampi', 'hotel', 3, 2500.00, ARRAY['WiFi', 'Restaurant', 'AC', 'Parking'], '[{"name": "Standard Room", "price": 2500, "capacity": 2}, {"name": "Deluxe Room", "price": 3500, "capacity": 2}]'::JSONB, 'Hospet, Hampi 583201', '+91-8394-228838'),

  -- Tirupati
  ('b2c3d4e5-0002-4000-8000-000000000060', 'Marasa Sarovar Premiere Tirupati', 'Premium hotel near Tirumala with temple shuttle service.', NULL, 'Tirupati', 'hotel', 4, 4500.00, ARRAY['WiFi', 'Pool', 'Restaurant', 'Temple Shuttle', 'Parking'], '[{"name": "Deluxe Room", "price": 4500, "capacity": 2}, {"name": "Suite", "price": 7500, "capacity": 3}]'::JSONB, 'Renigunta Road, Tirupati 517501', '+91-877-6622222'),
  ('b2c3d4e5-0002-4000-8000-000000000061', 'Hotel Bliss Tirupati', 'Budget-friendly hotel with easy access to Tirumala bus stand.', NULL, 'Tirupati', 'hotel', 3, 1500.00, ARRAY['WiFi', 'AC', 'TV', 'Parking'], '[{"name": "Standard Room", "price": 1500, "capacity": 2}, {"name": "Deluxe Room", "price": 2200, "capacity": 2}]'::JSONB, 'TP Area, Tirupati 517501', '+91-877-2252222'),

  -- Udupi
  ('b2c3d4e5-0002-4000-8000-000000000070', 'Paradise Isle Beach Resort', 'Beachfront resort on the pristine Malpe Beach with water sports.', NULL, 'Udupi', 'resort', 4, 6000.00, ARRAY['WiFi', 'Pool', 'Beach Access', 'Restaurant', 'Water Sports'], '[{"name": "Sea View Room", "price": 6000, "capacity": 2}, {"name": "Beach Cottage", "price": 9000, "capacity": 3}]'::JSONB, 'Malpe Beach, Udupi 576108', '+91-820-2537601'),

  -- Rameshwaram
  ('b2c3d4e5-0002-4000-8000-000000000080', 'Hyatt Place Rameswaram', 'Modern hotel with sea views, close to Ramanathaswamy Temple.', NULL, 'Rameshwaram', 'hotel', 4, 5000.00, ARRAY['WiFi', 'Pool', 'Restaurant', 'Temple Shuttle'], '[{"name": "Standard Room", "price": 5000, "capacity": 2}, {"name": "Sea View Room", "price": 7000, "capacity": 2}]'::JSONB, 'Rameswaram 623526', '+91-4573-221111'),
  ('b2c3d4e5-0002-4000-8000-000000000081', 'Daiwik Hotels Rameswaram', 'Pilgrim-friendly hotel with vegetarian restaurant and temple proximity.', NULL, 'Rameshwaram', 'hotel', 3, 2500.00, ARRAY['WiFi', 'Restaurant', 'AC', 'Parking'], '[{"name": "Standard Room", "price": 2500, "capacity": 2}, {"name": "Deluxe Room", "price": 3500, "capacity": 3}]'::JSONB, 'Near Ramanathaswamy Temple, Rameswaram', '+91-4573-223456');

-- Cabs
INSERT INTO cabs (id, vehicle_type, name, capacity, price_per_km, price_per_day, min_km_per_day, driver_batta, local_8hr_80km, local_extra_km, local_extra_hr, image_url, available) VALUES
  ('c3d4e5f6-0003-4000-8000-000000000001', 'hatchback', 'Swift Dzire', 4, 12.00, 2400.00, 250, 400.00, 1800.00, 12.00, 150.00, '/images/cabs/hatchback.jpg', true),
  ('c3d4e5f6-0003-4000-8000-000000000002', 'sedan', 'Toyota Etios', 4, 14.00, 2800.00, 250, 400.00, 2200.00, 14.00, 175.00, '/images/cabs/sedan.jpg', true),
  ('c3d4e5f6-0003-4000-8000-000000000003', 'suv', 'Toyota Innova Crysta', 7, 18.00, 3800.00, 250, 500.00, 3200.00, 18.00, 200.00, '/images/cabs/suv.jpg', true),
  ('c3d4e5f6-0003-4000-8000-000000000004', 'suv', 'Toyota Innova', 7, 16.00, 3500.00, 250, 500.00, 2800.00, 16.00, 200.00, '/images/cabs/suv.jpg', true),
  ('c3d4e5f6-0003-4000-8000-000000000005', 'tempo_traveller', 'Force Traveller (12-seater)', 12, 22.00, 5500.00, 250, 600.00, 4500.00, 22.00, 250.00, '/images/cabs/tempo.jpg', true),
  ('c3d4e5f6-0003-4000-8000-000000000006', 'tempo_traveller', 'Force Traveller (17-seater)', 17, 26.00, 6500.00, 300, 600.00, 5500.00, 26.00, 300.00, '/images/cabs/tempo.jpg', true),
  ('c3d4e5f6-0003-4000-8000-000000000007', 'bus', 'Mini Bus (25-seater)', 25, 32.00, 9000.00, 300, 800.00, NULL, NULL, NULL, '/images/cabs/bus.jpg', true);

-- Packages
INSERT INTO packages (id, name, description, image_url, duration, price, includes_hotel, includes_cab, places, itinerary) VALUES
  ('d4e5f6a7-0004-4000-8000-000000000001', 'Bangalore Heritage Walk', 'Explore the rich heritage and history of Bangalore with visits to iconic landmarks and palaces.', '/images/packages/heritage.jpg', '1 Day', 2500.00, false, true,
    ARRAY['a1b2c3d4-0001-4000-8000-000000000003', 'a1b2c3d4-0001-4000-8000-000000000004']::UUID[],
    '[{"day": 1, "title": "Heritage Tour", "activities": ["Visit Bangalore Palace", "Photo stop at Vidhana Soudha", "Lunch at MTR", "Evening at Cubbon Park"]}]'::JSONB),
  ('d4e5f6a7-0004-4000-8000-000000000002', 'Bangalore Weekend Getaway', 'A 2-day package covering the best of Bangalore — gardens, temples, and nightlife.', '/images/packages/weekend.jpg', '2 Days / 1 Night', 6500.00, true, true,
    ARRAY['a1b2c3d4-0001-4000-8000-000000000001', 'a1b2c3d4-0001-4000-8000-000000000002', 'a1b2c3d4-0001-4000-8000-000000000005']::UUID[],
    '[{"day": 1, "title": "Gardens & Culture", "activities": ["Morning at Lalbagh", "Lunch at Vidyarthi Bhavan", "Cubbon Park walk", "Evening at MG Road"]}, {"day": 2, "title": "Temples & Shopping", "activities": ["ISKCON Temple darshan", "Lunch at Nagarjuna", "Commercial Street shopping", "Departure"]}]'::JSONB),
  ('d4e5f6a7-0004-4000-8000-000000000003', 'Complete Bangalore Explorer', 'The ultimate 3-day Bangalore experience covering heritage, nature, food, and nightlife.', '/images/packages/explorer.jpg', '3 Days / 2 Nights', 12000.00, true, true,
    ARRAY['a1b2c3d4-0001-4000-8000-000000000001', 'a1b2c3d4-0001-4000-8000-000000000002', 'a1b2c3d4-0001-4000-8000-000000000003', 'a1b2c3d4-0001-4000-8000-000000000004', 'a1b2c3d4-0001-4000-8000-000000000005']::UUID[],
    '[{"day": 1, "title": "Heritage Day", "activities": ["Bangalore Palace", "Vidhana Soudha", "Lunch at Koshy''s", "Cubbon Park", "MG Road evening"]}, {"day": 2, "title": "Nature & Spirituality", "activities": ["Lalbagh morning walk", "Lunch at Mavalli Tiffin Rooms", "ISKCON Temple", "Nandi Hills sunset"]}, {"day": 3, "title": "Local Flavors", "activities": ["VV Puram food street breakfast", "Commercial Street shopping", "Lunch at Nagarjuna", "Departure"]}]'::JSONB);

-- Blogs
INSERT INTO blogs (id, title, slug, content, excerpt, cover_image, image_url, category, tags, read_time, author, published) VALUES
  ('e5f6a7b8-0005-4000-8000-000000000001', 'Lepakshi Temple: The Architectural Marvel of Andhra Pradesh', 'lepakshi-temple-guide',
    '## A Temple Frozen in Time

Tucked away in the small town of Lepakshi in Andhra Pradesh, about 120 km from Bangalore, lies one of India''s most extraordinary temple complexes. The **Veerabhadra Temple** at Lepakshi is not just a place of worship — it''s a living museum of Vijayanagara art, architecture, and mystery.

Built in the 16th century by two brothers, **Virupanna and Viranna**, who were governors under the Vijayanagara Empire, this temple is a testament to the artistic brilliance of a bygone era. Every inch of the temple tells a story — through its massive sculptures, intricate carvings, and ceiling paintings that have survived nearly 500 years.

![Veerabhadra Temple at Lepakshi](/images/blogs/lepakshi/temple.jpg)

## The Legendary Nandi Bull

The first thing that greets you at Lepakshi is the **massive monolithic Nandi bull** — one of the largest in India. Carved from a single granite rock, this magnificent sculpture stands about **4.5 meters tall and 8 meters long**.

What makes this Nandi special isn''t just its size — it''s the incredible detail. Look closely and you''ll see ornamental chains, bells, and decorative motifs carved with astonishing precision. The Nandi faces the temple from about 200 meters away, sitting majestically on an open platform.

![The giant Nandi bull at Lepakshi](/images/blogs/lepakshi/nandi.jpg)

> Local legend says that this Nandi was growing larger every day, and a blacksmith struck it with a hammer to stop its growth. You can still see a mark on the Nandi that locals attribute to this legend.

## The Mysterious Hanging Pillar

Perhaps the most famous attraction at Lepakshi is the **hanging pillar** — a stone column that doesn''t fully rest on the ground. You can pass a thin cloth or sheet of paper beneath it, and it will slide through from one side to the other.

![The famous hanging pillar](/images/blogs/lepakshi/pillar.jpg)

How did 16th-century architects create a pillar that defies gravity? Engineers and architects have studied it for decades. Some believe it was designed to demonstrate the builders'' mastery over stone construction. Others think it may have been displaced during a British-era attempt to understand its engineering.

### What You''ll Notice

- The pillar is slightly tilted but firmly holds the ceiling above
- A thin gap is visible at the base on one side
- Visitors often slide paper underneath to verify the gap
- The pillar has survived earthquakes and centuries of weathering

## Ceiling Paintings That Rival the Sistine Chapel

The temple''s ceiling is covered with **stunning frescoes** — some of the finest examples of Vijayanagara mural art. These paintings depict scenes from the Ramayana, Mahabharata, and various Puranic legends.

![Ancient ceiling murals at Lepakshi](/images/blogs/lepakshi/murals.jpg)

The colors — made from natural vegetable and mineral dyes — have remarkably survived nearly 500 years. You''ll see:

- **Lord Shiva and Parvati** in various forms
- Scenes from the **Ramayana** including Rama''s coronation
- Dancing figures, musicians, and celestial beings
- Intricate floral and geometric patterns

### The Unfinished Painting

One fascinating detail — there''s an **unfinished painting** on the ceiling. Legend has it that the artist Virupanna was accused of misusing temple funds. When the king ordered his eyes to be gouged out, Virupanna did it himself in protest, flinging his eyes at the walls. The spots where they supposedly landed are still pointed out by guides. The painting was never completed.

## Sita''s Footprint

Near the Nandi bull, you''ll find a large **footprint carved into the rock**. Local legend attributes this to **Goddess Sita** from the Ramayana. The story goes that when Ravana was carrying Sita away, the bird Jatayu tried to rescue her and fell here wounded. Rama arrived and told the dying bird, *"Le Pakshi"* (Rise, bird) — which is how the town got its name.

Whether you believe the legend or not, the footprint is impressively large and perfectly carved, adding to the mystical atmosphere of the place.

## Practical Information for Visitors

### How to Get There

- **From Bangalore:** 120 km, about 2.5 hours by car via NH44
- **From Hyderabad:** 475 km, about 7 hours by car
- **Nearest railway station:** Hindupur (15 km)
- **Best way:** Hire a cab from Bangalore for a day trip

### Timings & Entry

- **Open:** 6:00 AM to 6:00 PM daily
- **Entry fee:** Free (no tickets required)
- **Best time to visit:** October to March (pleasant weather)
- **Time needed:** 2-3 hours to explore thoroughly

### Tips for Your Visit

- Wear comfortable shoes — the temple complex is spread out
- Carry water, especially in summer — it gets very hot
- Hire a local guide (₹200-300) — the stories make the visit 10x better
- Visit early morning for the best light for photography
- Combine with a visit to **Penukonda Fort** (30 km away)

---

## Why Lepakshi Deserves More Attention

Despite being one of India''s most architecturally significant temples, Lepakshi remains relatively unknown compared to Hampi or Khajuraho. It doesn''t have the tourist infrastructure or the crowds — which is both its charm and its challenge.

The temple is a **protected monument under the Archaeological Survey of India**, but conservation efforts need more support. When you visit, you''re not just seeing a temple — you''re witnessing a masterpiece that deserves to be on every traveler''s bucket list.

If you''re in Bangalore and looking for a meaningful day trip that goes beyond the usual Nandi Hills or Mysore route, **Lepakshi should be your next destination**.',
    'Discover the mysteries of Lepakshi Temple — from the gravity-defying hanging pillar to 500-year-old ceiling paintings that rival the Sistine Chapel. A must-visit day trip from Bangalore.',
    '/images/blogs/lepakshi/cover.jpg', '/images/blogs/lepakshi/cover.jpg', 'temples',
    ARRAY['Lepakshi', 'Temples', 'Day Trip', 'Andhra Pradesh', 'Architecture', 'History'], 12,
    'Bengaluru Darshan', true),

  ('e5f6a7b8-0005-4000-8000-000000000002', '10 Must-Visit Places in Bangalore', 'must-visit-places-bangalore',
    '## The Garden City Awaits

Bangalore, the Silicon Valley of India, is not just about IT parks and startups. The city has a rich cultural heritage, beautiful gardens, and a vibrant food scene. Here are 10 places you absolutely must visit when in Bangalore.

## 1. Lalbagh Botanical Garden

A sprawling 240-acre botanical garden with a stunning glass house, rare plants from around the world, and a beautiful lake. The biannual flower shows are legendary.

## 2. Cubbon Park

A lush green park spread over 300 acres in the heart of the city. Perfect for morning walks, jogging, and picnics under ancient trees.

## 3. Bangalore Palace

A Tudor-style palace built in 1887, inspired by England''s Windsor Castle. The woodcarvings, paintings, and architecture transport you to a different era.

## 4. ISKCON Temple

One of the largest ISKCON temples in the world. The hilltop location, stunning architecture, and spiritual atmosphere make it a must-visit.

## 5. Vidhana Soudha

The seat of Karnataka''s state legislature. This magnificent Neo-Dravidian granite building is especially beautiful when illuminated at night.

## 6. Nandi Hills

A perfect sunrise spot just 60 km from the city. The misty mornings and panoramic views make the early drive worth it.

## 7. Bannerghatta National Park

A biological park with a zoo, safari, butterfly park, and rescue center. Great for families and nature lovers.

## 8. Commercial Street

The ultimate shopping destination. From silk sarees to street food, this bustling market has everything.

## 9. VV Puram Food Street

A paradise for food lovers. Try the iconic dosa varieties, chaat, and local sweets at this famous food street.

## 10. MG Road & Brigade Road

The heart of Bangalore''s social scene. Great for evening walks, shopping, and dining at iconic restaurants.',
    'Discover the top 10 attractions that make Bangalore a must-visit destination for every traveler.',
    NULL, '/images/blogs/must-visit.jpg', 'travel',
    ARRAY['Bangalore', 'Places', 'Top 10', 'Sightseeing'], 8,
    'Priya Sharma', true),

  ('e5f6a7b8-0005-4000-8000-000000000003', 'A Food Lover''s Guide to Bangalore', 'food-guide-bangalore',
    '## Bangalore on a Plate

From the iconic masala dosa at Vidyarthi Bhavan to the biryanis of Shivajinagar, Bangalore is a paradise for food lovers. This guide takes you through the best eateries across the city.

## Breakfast Legends

### Vidyarthi Bhavan (Basavanagudi)
The **crispy masala dosa** here has been a Bangalore institution since 1943. Arrive early — the queue gets long.

### MTR (Mavalli Tiffin Rooms)
Another legendary spot. Their **rava idli** was invented here, and the filter coffee is perfection.

### Brahmin''s Coffee Bar (Shankarapuram)
No-frills, standing-only joint famous for **idli-vada-coffee**. A true Bangalore experience.

## Lunch Favorites

### Nagarjuna (Multiple locations)
The **Andhra-style meals** with fiery gunpowder and ghee-laden rice will make you sweat and smile simultaneously.

### Meghana Foods (Multiple locations)
Known for their **biryani** — generous portions, bold flavors, and always packed.

## Street Food Trail

### VV Puram Food Street
- **Dosa varieties** you never knew existed
- **Churmuri** (puffed rice snack)
- **Holige** (sweet flatbread)
- Fresh sugarcane juice

## Craft Beer Scene

Bangalore is India''s craft beer capital. Don''t miss:

- **Toit** (Indiranagar) — the OG craft brewery
- **Arbor Brewing Company** (Brigade Road)
- **Windmills Craftworks** (Whitefield)',
    'Explore Bangalore''s incredible food scene — from legendary dosa joints to modern craft breweries.',
    NULL, '/images/blogs/food-guide.jpg', 'food',
    ARRAY['Bangalore', 'Food', 'Restaurants', 'Street Food', 'Craft Beer'], 7,
    'Rahul Menon', true);

-- Bookings (sample)
INSERT INTO bookings (customer_name, email, phone, booking_type, reference_id, booking_date, num_guests, total_amount, status, notes) VALUES
  ('Amit Kumar', '[email]', '[phone]', 'package', 'd4e5f6a7-0004-4000-8000-000000000002', '2026-05-10', 2, 13000.00, 'confirmed', 'Anniversary trip'),
  ('Sneha Reddy', '[email]', '[phone]', 'hotel', 'b2c3d4e5-0002-4000-8000-000000000001', '2026-05-15', 1, 24000.00, 'pending', '2 nights stay'),
  ('Rajesh Nair', '[email]', '[phone]', 'cab', 'c3d4e5f6-0003-4000-8000-000000000003', '2026-05-20', 5, 3500.00, 'confirmed', 'Airport pickup + city tour'),
  ('Fatima Sheikh', '[email]', '[phone]', 'package', 'd4e5f6a7-0004-4000-8000-000000000003', '2026-06-01', 4, 48000.00, 'pending', 'Family vacation');
