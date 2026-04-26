import Link from 'next/link';
import { Home, BookOpen, MapPin } from 'lucide-react';

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-4">
      <div className="text-center max-w-md">
        <span className="text-7xl">🗺️</span>
        <h1 className="text-4xl font-bold mt-6 text-gray-800">Lost your way?</h1>
        <p className="mt-3 text-gray-500">
          This page doesn't exist. Maybe the URL changed, or you took a wrong turn. Let's get you back on track.
        </p>
        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/" className="inline-flex items-center justify-center gap-2 rounded-full bg-[#e85d04] px-5 py-2.5 text-sm font-medium text-white hover:bg-[#dc2f02] transition">
            <Home className="w-4 h-4" /> Go Home
          </Link>
          <Link href="/blog" className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
            <BookOpen className="w-4 h-4" /> Read Guides
          </Link>
          <Link href="/destinations" className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 px-5 py-2.5 text-sm font-medium text-gray-700 hover:bg-gray-50 transition">
            <MapPin className="w-4 h-4" /> Destinations
          </Link>
        </div>
      </div>
    </main>
  );
}
