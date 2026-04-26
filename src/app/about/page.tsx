import { MapPin, Heart, Compass, BookOpen } from 'lucide-react';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us',
  description: 'Bengaluru Darshan: your trusted guide to Bangalore and South India. Local knowledge, honest recommendations, and practical travel guides.',
};

const values = [
  { icon: Compass, title: 'Local Knowledge', desc: 'Every guide is written from personal experience, not copied from other sites.' },
  { icon: Heart, title: 'Honest Recommendations', desc: "We only recommend places we've visited and loved. No paid placements." },
  { icon: BookOpen, title: 'Practical & Detailed', desc: 'Timings, entry fees, how to get there, what to eat: everything you need to plan.' },
];

export default function AboutPage() {
  return (
    <main className="min-h-screen">
      <section className="relative text-white py-24 px-4 text-center overflow-hidden">
        <img src="/images/destinations/bangalore.jpg" alt="Bangalore cityscape" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative">
          <h1 className="text-4xl font-bold drop-shadow-lg">About Bengaluru Darshan</h1>
          <p className="mt-3 text-white/90 max-w-xl mx-auto text-lg">Your trusted guide to Bangalore and South India</p>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-12">
        <div className="flex items-center gap-3 mb-6">
          <MapPin className="w-8 h-8 text-[#e85d04]" />
          <h2 className="text-2xl font-bold text-gray-800">Our Story</h2>
        </div>
        <div className="space-y-4 text-gray-600 leading-relaxed">
          <p>
            <strong>Bengaluru Darshan</strong> started with a simple idea: create the travel guides we wished existed when we first explored South India.
          </p>
          <p>
            Too many travel sites give you generic lists without real details. We wanted something different: guides that tell you exactly which bus to take, what time to arrive for sunrise, where to find the best dosa, and which temple has a pillar that doesn&apos;t touch the ground.
          </p>
          <p>
            Based in Bangalore, we explore destinations across Karnataka, Tamil Nadu, Kerala, and Andhra Pradesh. Every guide on this site comes from personal visits. We walk the trails, eat at the restaurants, and take the photos ourselves.
          </p>
          <p>
            Whether you&apos;re a Bangalorean looking for a weekend escape, a tourist planning your first South India trip, or someone who just loves reading about beautiful places, we&apos;re here to help you discover something new.
          </p>
        </div>
      </section>

      <section className="bg-gray-50 py-12 px-4">
        <div className="max-w-5xl mx-auto">
          <h2 className="text-2xl font-bold text-gray-800 text-center mb-8">What We Stand For</h2>
          <div className="grid gap-6 sm:grid-cols-3">
            {values.map(v => (
              <div key={v.title} className="bg-white rounded-xl p-6 shadow-sm">
                <v.icon className="w-8 h-8 text-[#e85d04] mb-3" />
                <h3 className="font-bold text-gray-800">{v.title}</h3>
                <p className="text-sm text-gray-500 mt-2">{v.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-12">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">What We Cover</h2>
        <div className="grid grid-cols-2 gap-3">
          {[
            '🏙️ Bangalore city guides',
            '🛕 Temple & heritage tours',
            '🥾 Treks & adventure',
            '🍛 Food trails & reviews',
            '🏖️ Beach & coastal trips',
            '☕ Coffee estate tours',
            '⛰️ Hill station getaways',
            '🗺️ Multi-day itineraries',
          ].map(item => (
            <div key={item} className="bg-gray-50 rounded-lg px-4 py-3 text-sm text-gray-700">{item}</div>
          ))}
        </div>
      </section>

      <section className="max-w-3xl mx-auto px-4 py-12 border-t border-gray-100">
        <h2 className="text-lg font-bold text-gray-800 mb-3">Disclaimer</h2>
        <div className="text-sm text-gray-500 space-y-2">
          <p>Information on this website is accurate to the best of our knowledge at the time of writing. Timings, entry fees, prices, and conditions may change without notice. Please verify details before traveling.</p>
          <p>Some links on this site are affiliate links. If you book through them, we may earn a small commission at no extra cost to you. This helps us keep the site running and free for everyone.</p>
          <p>Read our <a href="/privacy" className="text-[#e85d04] hover:underline">Privacy Policy</a> for information about how we handle your data.</p>
        </div>
      </section>

      <section className="relative px-4 py-16 text-center text-white overflow-hidden">
        <img src="/images/destinations/pondicherry.jpg" alt="Pondicherry streets" loading="lazy" decoding="async" className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative">
          <h2 className="text-2xl font-bold drop-shadow">Got a suggestion?</h2>
          <p className="mt-2 text-white/90 max-w-md mx-auto">
            Know a hidden gem we should cover? Found an error in our guides? We&apos;d love to hear from you.
          </p>
          <p className="mt-4 text-white/80 text-sm">
            Leave feedback on any blog post using the rating form at the bottom, or reach out to us on Instagram.
          </p>
        </div>
      </section>
    </main>
  );
}
