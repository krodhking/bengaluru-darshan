import Link from 'next/link';
import { Star, BookOpen, MapPin, Compass, ArrowRight } from 'lucide-react';

const places = [
  { name: 'Lalbagh Botanical Garden', desc: 'A sprawling 240-acre garden with rare plants and a stunning glass house.', rating: 4.7, color: 'bg-green-600' },
  { name: 'Bangalore Palace', desc: 'Tudor-style palace inspired by England\'s Windsor Castle.', rating: 4.5, color: 'bg-amber-700' },
  { name: 'Cubbon Park', desc: 'A lush green lung in the heart of the city, perfect for morning walks.', rating: 4.6, color: 'bg-emerald-700' },
  { name: 'ISKCON Temple', desc: 'One of the largest ISKCON temples in the world, a spiritual marvel.', rating: 4.8, color: 'bg-rose-700' },
];

const features = [
  { icon: MapPin, title: 'Detailed Guides', desc: 'In-depth travel guides with practical tips, timings, and insider info.' },
  { icon: Compass, title: 'Hidden Gems', desc: 'Discover off-beat destinations that most tourists miss.' },
  { icon: BookOpen, title: 'Trip Itineraries', desc: 'Ready-made day trip and weekend plans from Bangalore.' },
];

function Stars({ rating }: { rating: number }) {
  return (
    <span className="flex items-center gap-1 text-sm text-amber-500">
      {Array.from({ length: 5 }, (_, i) => (
        <Star key={i} className={`h-4 w-4 ${i < Math.round(rating) ? 'fill-amber-500' : 'fill-gray-200 text-gray-200'}`} />
      ))}
      <span className="ml-1 text-gray-600">{rating}</span>
    </span>
  );
}

export default function Home() {
  return (
    <>
      {/* Hero */}
      <section className="relative overflow-hidden bg-gradient-to-br from-[#e85d04] via-[#dc2f02] to-[#9d0208] px-4 py-24 text-white md:py-36">
        <div className="absolute -right-20 -top-20 h-72 w-72 rounded-full bg-white/10" />
        <div className="absolute -bottom-16 -left-16 h-56 w-56 rounded-full bg-white/10" />
        <div className="relative mx-auto max-w-4xl text-center">
          <h1 className="text-4xl font-extrabold tracking-tight md:text-6xl">
            Discover South India
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90 md:text-xl">
            Temples, treks, beaches, food trails, and hidden gems — from Bangalore to Rameshwaram. Your ultimate travel guide to South India.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <Link
              href="/blog"
              className="rounded-full bg-white px-6 py-3 font-semibold text-[#e85d04] shadow-lg transition hover:scale-105 hover:shadow-xl"
            >
              Read Travel Guides
            </Link>
            <Link
              href="/places"
              className="rounded-full border-2 border-white px-6 py-3 font-semibold transition hover:bg-white hover:text-[#e85d04]"
            >
              Explore Places
            </Link>
          </div>
        </div>
      </section>

      {/* Featured Places */}
      <section className="mx-auto max-w-7xl px-4 py-16">
        <h2 className="text-center text-3xl font-bold">Popular Destinations</h2>
        <p className="mx-auto mt-2 max-w-xl text-center text-gray-500">
          Explore Bangalore&apos;s most loved spots handpicked for you.
        </p>
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {places.map((p) => (
            <div
              key={p.name}
              className="group overflow-hidden rounded-2xl bg-white shadow-md transition hover:-translate-y-1 hover:shadow-xl"
            >
              <div className={`${p.color} flex h-48 items-center justify-center text-lg font-semibold text-white`}>
                {p.name}
              </div>
              <div className="p-4">
                <h3 className="font-bold">{p.name}</h3>
                <p className="mt-1 text-sm text-gray-500 line-clamp-2">{p.desc}</p>
                <div className="mt-2">
                  <Stars rating={p.rating} />
                </div>
                <Link
                  href="/places"
                  className="mt-3 inline-flex items-center gap-1 text-sm font-medium text-primary transition hover:gap-2"
                >
                  Explore <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="bg-gray-50 px-4 py-16">
        <div className="mx-auto max-w-5xl text-center">
          <h2 className="text-3xl font-bold">Your Travel Companion</h2>
          <div className="mt-10 grid gap-8 sm:grid-cols-3">
            {features.map((f) => (
              <div
                key={f.title}
                className="rounded-2xl bg-white p-6 shadow-md transition hover:-translate-y-1 hover:shadow-lg"
              >
                <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-primary/10">
                  <f.icon className="h-7 w-7 text-primary" />
                </div>
                <h3 className="mt-4 font-bold">{f.title}</h3>
                <p className="mt-2 text-sm text-gray-500">{f.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="bg-gradient-to-r from-[#e85d04] to-[#dc2f02] px-4 py-16 text-center text-white">
        <h2 className="text-3xl font-bold">Ready to explore?</h2>
        <p className="mx-auto mt-2 max-w-lg text-white/90">
          Read our detailed travel guides, discover hidden gems, and plan your next adventure from Bangalore.
        </p>
        <Link
          href="/blog"
          className="mt-6 inline-block rounded-full bg-white px-8 py-3 font-semibold text-[#e85d04] shadow-lg transition hover:scale-105 hover:shadow-xl"
        >
          Browse All Guides
        </Link>
      </section>
    </>
  );
}
