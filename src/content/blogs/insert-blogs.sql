-- Insert 10 new blog metadata rows
-- Run this in Supabase SQL Editor after uploading the .md files to the 'blogs' storage bucket

INSERT INTO blogs (title, slug, excerpt, cover_image, image_url, category, tags, read_time, author, published) VALUES
  ('Nandi Hills Sunrise Guide: Bangalore''s Favourite Morning Escape', 'nandi-hills-sunrise-guide',
    'Wake up at 3 AM, drive 60 km, and witness the most magical sunrise near Bangalore. Complete guide to Nandi Hills with cycling, Tipu''s palace, and practical tips.',
    NULL, NULL, 'travel', ARRAY['Nandi Hills', 'Sunrise', 'Day Trip', 'Bangalore', 'Cycling', 'Trekking'], 10, 'Bengaluru Darshan', true),

  ('Mysore Palace One-Day Itinerary from Bangalore', 'mysore-palace-one-day-itinerary',
    'A complete one-day guide to Mysore covering the magnificent palace, Chamundi Hills, Devaraja Market, Brindavan Gardens, and the best Mysore food.',
    NULL, NULL, 'heritage', ARRAY['Mysore', 'Palace', 'Day Trip', 'Heritage', 'Karnataka'], 10, 'Bengaluru Darshan', true),

  ('Coorg 2-Day Trip Plan from Bangalore', 'coorg-2-day-trip-plan',
    'Plan the perfect weekend getaway to Coorg — Abbey Falls, Raja''s Seat, coffee plantations, elephant camp, and authentic Kodava cuisine.',
    NULL, NULL, 'nature', ARRAY['Coorg', 'Weekend Trip', 'Coffee', 'Nature', 'Karnataka', 'Kodagu'], 10, 'Bengaluru Darshan', true),

  ('Best Street Food in Bangalore: A Foodie''s Walking Guide', 'best-street-food-in-bangalore',
    'From VV Puram''s legendary dosa street to Shivajinagar''s biryani lane — the ultimate guide to Bangalore''s best street food with prices and timings.',
    NULL, NULL, 'food', ARRAY['Bangalore', 'Street Food', 'Food', 'VV Puram', 'Dosa', 'Biryani'], 10, 'Bengaluru Darshan', true),

  ('Hampi 3-Day Itinerary from Bangalore', 'hampi-3-day-itinerary',
    'Explore the ruins of the Vijayanagara Empire over 3 days — Vittala Temple, stone chariot, Hippie Island, coracle rides, and budget tips.',
    NULL, NULL, 'heritage', ARRAY['Hampi', 'Heritage', 'Ruins', 'Karnataka', 'UNESCO', 'History'], 12, 'Bengaluru Darshan', true),

  ('Chamundeshwari Temple Mysore: Complete Visitor Guide', 'chamundeshwari-temple-mysore-guide',
    'Everything you need to know about the 1000-year-old Chamundeshwari Temple — the climb, the deity, Nandi statue, Dasara festival, and practical tips.',
    NULL, NULL, 'temples', ARRAY['Chamundeshwari', 'Mysore', 'Temple', 'Dasara', 'Navratri', 'Karnataka'], 10, 'Bengaluru Darshan', true),

  ('Skandagiri Night Trek Guide from Bangalore', 'skandagiri-night-trek-guide',
    'Trek through darkness, reach the summit at dawn, and watch the sunrise above the clouds. Complete guide to Skandagiri with permits, fitness tips, and what to carry.',
    NULL, NULL, 'nature', ARRAY['Skandagiri', 'Night Trek', 'Trekking', 'Sunrise', 'Bangalore', 'Adventure'], 10, 'Bengaluru Darshan', true),

  ('Ooty-Coonoor Weekend Guide from Bangalore', 'ooty-coonoor-weekend-guide',
    'Escape to the Nilgiris for a weekend — toy train rides, tea gardens, misty peaks, and colonial charm. A 2-day itinerary covering Ooty and Coonoor.',
    NULL, NULL, 'travel', ARRAY['Ooty', 'Coonoor', 'Nilgiris', 'Weekend Trip', 'Hill Station', 'Tamil Nadu'], 10, 'Bengaluru Darshan', true),

  ('Hidden Gems in Bangalore: 10 Places Tourists Miss', 'hidden-gems-bangalore',
    'Beyond Lalbagh and Cubbon Park — discover Bangalore''s best-kept secrets from ancient rock parks to dance villages and Sholay filming locations.',
    NULL, NULL, 'travel', ARRAY['Bangalore', 'Hidden Gems', 'Off-beat', 'Local', 'Explore'], 10, 'Bengaluru Darshan', true),

  ('Chikmagalur Coffee Estate Tour from Bangalore', 'chikmagalur-coffee-estate-tour',
    'From bean to cup — visit coffee plantations, trek Mullayanagiri, chase waterfalls, and stay in estate homestays. The complete Chikmagalur guide.',
    NULL, NULL, 'nature', ARRAY['Chikmagalur', 'Coffee', 'Mullayanagiri', 'Homestay', 'Karnataka', 'Trekking'], 12, 'Bengaluru Darshan', true),

  ('Udupi: Temples, Beaches & South Indian Cuisine', 'udupi-temples-beaches-cuisine',
   'Where the masala dosa was born — Sri Krishna Temple, volcanic St. Mary''s Island, Kaup Lighthouse, and the best vegetarian food in Karnataka.',
   NULL, NULL, 'travel', ARRAY['Udupi', 'Beaches', 'Temples', 'Food', 'Karnataka', 'St Marys Island'], 12, 'Bengaluru Darshan', true),

  ('Adiyogi Shiva Statue & Isha Yoga Center: A Spiritual Day Trip', 'adiyogi-isha-yoga-center-guide',
   'The world''s largest bust sculpture, the multi-faith Dhyanalinga, and a volunteer-run kitchen feeding thousands — a unique spiritual experience near Coimbatore.',
   NULL, NULL, 'temples', ARRAY['Adiyogi', 'Isha', 'Shiva', 'Coimbatore', 'Yoga', 'Spiritual'], 12, 'Bengaluru Darshan', true),

  ('Gokarna Beach Guide: The Hippie Paradise of Karnataka', 'gokarna-beach-guide',
   'Five pristine beaches connected by cliff-top treks — Om Beach, Kudle, Half Moon, Paradise, and the ancient Mahabaleshwar Temple.',
   NULL, NULL, 'nature', ARRAY['Gokarna', 'Beaches', 'Karnataka', 'Trekking', 'Budget Travel'], 12, 'Bengaluru Darshan', true),

  ('Tirupati Balaji Temple: Complete Darshan Guide from Bangalore', 'tirupati-balaji-darshan-guide',
   'Everything you need to know — darshan types, online booking, the tonsuring tradition, famous laddu, and tips to avoid 20-hour queues.',
   NULL, NULL, 'temples', ARRAY['Tirupati', 'Balaji', 'Temple', 'Darshan', 'Andhra Pradesh', 'Pilgrimage'], 12, 'Bengaluru Darshan', true),

  ('Rameshwaram: The Sacred Island of Tamil Nadu', 'rameshwaram-sacred-island-guide',
   'Where Rama built a bridge to Lanka — the longest temple corridor, 22 sacred wells, Pamban Bridge, and the ghost town of Dhanushkodi.',
   NULL, NULL, 'temples', ARRAY['Rameshwaram', 'Temple', 'Tamil Nadu', 'Ramayana', 'Pilgrimage', 'Dhanushkodi'], 12, 'Bengaluru Darshan', true),

  ('Pondicherry Weekend Guide from Bangalore', 'pondicherry-weekend-guide',
   'French colonial streets, Auroville''s golden Matrimandir, sunrise at Promenade Beach, and the best croissants outside Paris.',
   NULL, NULL, 'travel', ARRAY['Pondicherry', 'French Quarter', 'Auroville', 'Beaches', 'Weekend Trip', 'Tamil Nadu'], 12, 'Bengaluru Darshan', true);
