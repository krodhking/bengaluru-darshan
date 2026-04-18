'use client';

import Link from 'next/link';
import { ShieldCheck } from 'lucide-react';

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-gray-100">
      <header className="bg-white border-b shadow-sm px-6 py-4 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <ShieldCheck className="w-6 h-6 text-orange-500" />
          <h1 className="text-xl font-bold text-gray-800">Admin Panel</h1>
        </div>
        <Link href="/" className="text-orange-500 hover:text-orange-600 text-sm font-medium">
          ← Back to Site
        </Link>
      </header>
      {children}
    </div>
  );
}
