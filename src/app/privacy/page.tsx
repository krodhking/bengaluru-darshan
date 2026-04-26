import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How Bengaluru Darshan collects, uses, and protects your personal information.',
};

export default function PrivacyPage() {
  return (
    <main className="min-h-screen">
      <section className="bg-gray-50 py-16 px-4 text-center">
        <h1 className="text-3xl font-bold text-gray-800">Privacy Policy</h1>
        <p className="mt-2 text-gray-500">Last updated: April 2026</p>
      </section>

      <article className="max-w-3xl mx-auto px-4 py-12 prose-sm">
        <div className="space-y-8 text-gray-600 leading-relaxed">

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">Who We Are</h2>
            <p>Bengaluru Darshan is a travel guide website for South India. We publish travel guides, itineraries, and destination information to help travelers plan their trips.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">What Data We Collect</h2>
            <p>We collect personal information only when you voluntarily provide it:</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li><strong>Blog feedback:</strong> Name (optional), star rating, and comment when you leave feedback on a blog post.</li>
              <li><strong>Booking inquiries:</strong> Name, email, phone number, and trip details when you submit a booking inquiry for cabs, hotels, or packages.</li>
            </ul>
            <p className="mt-2">We do not collect data from users who simply browse the website.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">How We Use Your Data</h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>Booking inquiries are used solely to respond to your travel request and arrange services.</li>
              <li>Blog feedback helps us improve our content and understand what readers find useful.</li>
              <li>We may send you a confirmation email when you submit a booking inquiry.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">What We Don&apos;t Do</h2>
            <ul className="list-disc ml-6 space-y-1">
              <li>We do not sell your personal information to anyone.</li>
              <li>We do not share your data with third parties for marketing purposes.</li>
              <li>We do not send unsolicited emails or spam.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">Data Storage</h2>
            <p>Your data is stored securely on Supabase (hosted on AWS). We retain booking inquiries and feedback indefinitely to improve our services, unless you request deletion.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">Affiliate Links</h2>
            <p>Some pages contain affiliate links to Booking.com, MakeMyTrip, and other travel platforms. When you click these links, those platforms may set their own cookies and collect data according to their own privacy policies. We earn a small commission if you make a booking through these links, at no extra cost to you.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">Cookies</h2>
            <p>This website uses minimal cookies required for basic functionality. If we use analytics tools (such as Google Analytics), they may set cookies to understand how visitors use the site. No personally identifiable information is collected through analytics.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">Your Rights</h2>
            <p>You have the right to:</p>
            <ul className="list-disc ml-6 mt-2 space-y-1">
              <li>Request access to the personal data we hold about you.</li>
              <li>Request deletion of your data.</li>
              <li>Withdraw consent for data processing at any time.</li>
            </ul>
            <p className="mt-2">To exercise any of these rights, leave a message on any blog post&apos;s feedback form or contact us on Instagram.</p>
          </section>

          <section>
            <h2 className="text-xl font-bold text-gray-800 mb-3">Changes to This Policy</h2>
            <p>We may update this privacy policy from time to time. Changes will be posted on this page with an updated date.</p>
          </section>

        </div>
      </article>
    </main>
  );
}
