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
  star_rating INTEGER NOT NULL CHECK (star_rating >= 1 AND star_rating <= 5),
  price_per_night NUMERIC(10, 2) NOT NULL,
  amenities TEXT[] DEFAULT '{}',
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
  image_url TEXT,
  author TEXT NOT NULL,
  published BOOLEAN DEFAULT false,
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
INSERT INTO hotels (id, name, description, image_url, star_rating, price_per_night, amenities, location, contact) VALUES
  ('b2c3d4e5-0002-4000-8000-000000000001', 'Taj West End', 'A heritage luxury hotel set amidst 20 acres of tropical gardens in the heart of Bangalore.', '/images/hotels/taj-west-end.jpg', 5, 12000.00, ARRAY['WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Valet Parking'], 'Race Course Road, Bangalore 560001', '+91-80-66605660'),
  ('b2c3d4e5-0002-4000-8000-000000000002', 'ITC Gardenia', 'A LEED Platinum-certified luxury hotel offering world-class dining and impeccable service.', '/images/hotels/itc-gardenia.jpg', 5, 10000.00, ARRAY['WiFi', 'Pool', 'Spa', 'Restaurant', 'Gym', 'Business Center'], 'Residency Road, Bangalore 560025', '+91-80-22119898'),
  ('b2c3d4e5-0002-4000-8000-000000000003', 'Lemon Tree Premier', 'A contemporary upscale hotel with vibrant interiors and excellent connectivity to the city center.', '/images/hotels/lemon-tree.jpg', 4, 4500.00, ARRAY['WiFi', 'Pool', 'Restaurant', 'Gym', 'Parking'], 'Whitefield, Bangalore 560066', '+91-80-41371234'),
  ('b2c3d4e5-0002-4000-8000-000000000004', 'OYO Townhouse', 'A budget-friendly hotel with modern amenities, ideal for solo travelers and short business trips.', '/images/hotels/oyo-townhouse.jpg', 3, 1800.00, ARRAY['WiFi', 'AC', 'TV', 'Parking'], 'Koramangala, Bangalore 560034', '+91-9313931393');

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
INSERT INTO blogs (id, title, slug, content, excerpt, image_url, author, published) VALUES
  ('e5f6a7b8-0005-4000-8000-000000000001', '10 Must-Visit Places in Bangalore', 'must-visit-places-bangalore',
    'Bangalore, the Silicon Valley of India, is not just about IT parks and startups. The city has a rich cultural heritage, beautiful gardens, and a vibrant food scene. Here are 10 places you absolutely must visit when in Bangalore...',
    'Discover the top 10 attractions that make Bangalore a must-visit destination for every traveler.',
    '/images/blogs/must-visit.jpg', 'Priya Sharma', true),
  ('e5f6a7b8-0005-4000-8000-000000000002', 'A Food Lover''s Guide to Bangalore', 'food-guide-bangalore',
    'From the iconic masala dosa at Vidyarthi Bhavan to the biryanis of Shivajinagar, Bangalore is a paradise for food lovers. This guide takes you through the best eateries across the city, from street food stalls to fine dining restaurants...',
    'Explore Bangalore''s incredible food scene — from legendary dosa joints to modern craft breweries.',
    '/images/blogs/food-guide.jpg', 'Rahul Menon', true),
  ('e5f6a7b8-0005-4000-8000-000000000003', 'Weekend Getaways from Bangalore', 'weekend-getaways-bangalore',
    'Living in Bangalore gives you access to some of the best weekend getaway destinations in South India. Whether you want misty hills, serene beaches, or ancient temples, there''s something within a few hours'' drive. Nandi Hills, Coorg, Mysore, and Chikmagalur top the list...',
    'Plan your perfect weekend escape from Bangalore with these top nearby destinations.',
    '/images/blogs/weekend-getaways.jpg', 'Ananya Rao', true);

-- Bookings (sample)
INSERT INTO bookings (customer_name, email, phone, booking_type, reference_id, booking_date, num_guests, total_amount, status, notes) VALUES
  ('Amit Kumar', '[email]', '[phone]', 'package', 'd4e5f6a7-0004-4000-8000-000000000002', '2026-05-10', 2, 13000.00, 'confirmed', 'Anniversary trip'),
  ('Sneha Reddy', '[email]', '[phone]', 'hotel', 'b2c3d4e5-0002-4000-8000-000000000001', '2026-05-15', 1, 24000.00, 'pending', '2 nights stay'),
  ('Rajesh Nair', '[email]', '[phone]', 'cab', 'c3d4e5f6-0003-4000-8000-000000000003', '2026-05-20', 5, 3500.00, 'confirmed', 'Airport pickup + city tour'),
  ('Fatima Sheikh', '[email]', '[phone]', 'package', 'd4e5f6a7-0004-4000-8000-000000000003', '2026-06-01', 4, 48000.00, 'pending', 'Family vacation');
