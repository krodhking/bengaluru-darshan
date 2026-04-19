import type { Blog } from '@/lib/types';

// Blog metadata — content is in .md files in this same folder
// To add a new blog: 1) Add entry here  2) Create <slug>.md file
export const blogs: Omit<Blog, 'content'>[] = [
  {
    id: 'lepakshi-temple-guide',
    title: 'Lepakshi Temple: The Architectural Marvel of Andhra Pradesh',
    slug: 'lepakshi-temple-guide',
    excerpt: 'Discover the mysteries of Lepakshi Temple — from the gravity-defying hanging pillar to 500-year-old ceiling paintings. A must-visit day trip from Bangalore.',
    cover_image: '/images/blogs/lepakshi/cover.jpg',
    image_url: '/images/blogs/lepakshi/cover.jpg',
    category: 'temples',
    tags: ['Lepakshi', 'Temples', 'Day Trip', 'Andhra Pradesh', 'Architecture', 'History'],
    read_time: 15,
    author: 'Bengaluru Darshan',
    published: true,
    created_at: '2026-04-19T00:00:00Z',
  },
  {
    id: 'must-visit-places-bangalore',
    title: '10 Must-Visit Places in Bangalore',
    slug: 'must-visit-places-bangalore',
    excerpt: 'Discover the top 10 attractions that make Bangalore a must-visit destination for every traveler.',
    cover_image: null,
    image_url: '/images/blogs/must-visit.jpg',
    category: 'travel',
    tags: ['Bangalore', 'Places', 'Top 10', 'Sightseeing'],
    read_time: 8,
    author: 'Priya Sharma',
    published: true,
    created_at: '2026-04-18T00:00:00Z',
  },
  {
    id: 'food-guide-bangalore',
    title: "A Food Lover's Guide to Bangalore",
    slug: 'food-guide-bangalore',
    excerpt: "Explore Bangalore's incredible food scene — from legendary dosa joints to modern craft breweries.",
    cover_image: null,
    image_url: '/images/blogs/food-guide.jpg',
    category: 'food',
    tags: ['Bangalore', 'Food', 'Restaurants', 'Street Food', 'Craft Beer'],
    read_time: 7,
    author: 'Rahul Menon',
    published: true,
    created_at: '2026-04-17T00:00:00Z',
  },
];
