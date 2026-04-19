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
