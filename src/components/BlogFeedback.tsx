'use client';

import { useState } from 'react';
import { Star } from 'lucide-react';

export default function BlogFeedback({ slug }: { slug: string }) {
  const [rating, setRating] = useState(0);
  const [hover, setHover] = useState(0);
  const [comment, setComment] = useState('');
  const [name, setName] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rating) return;
    setSubmitting(true);
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ slug, rating, comment, name }),
      });
      setSubmitted(true);
    } catch { /* ignore */ }
    setSubmitting(false);
  };

  if (submitted) {
    return (
      <div className="mt-12 border-t pt-8">
        <div className="bg-green-50 border border-green-200 rounded-xl p-6 text-center">
          <span className="text-3xl">🙏</span>
          <h3 className="text-lg font-bold text-gray-800 mt-2">Thank you for your feedback!</h3>
          <p className="text-sm text-gray-500 mt-1">Your input helps us improve our guides.</p>
        </div>
      </div>
    );
  }

  return (
    <div className="mt-12 border-t pt-8">
      <h3 className="text-xl font-bold text-gray-800 mb-1">Rate this guide</h3>
      <p className="text-sm text-gray-400 mb-4">Your feedback helps us improve</p>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Stars */}
        <div className="flex items-center gap-1">
          {[1, 2, 3, 4, 5].map(star => (
            <button key={star} type="button"
              onClick={() => setRating(star)}
              onMouseEnter={() => setHover(star)}
              onMouseLeave={() => setHover(0)}
              className="p-0.5 transition"
              aria-label={`Rate ${star} star${star > 1 ? 's' : ''}`}>
              <Star className={`w-8 h-8 transition ${
                star <= (hover || rating)
                  ? 'fill-yellow-400 text-yellow-400'
                  : 'fill-gray-200 text-gray-200'
              }`} />
            </button>
          ))}
          {rating > 0 && (
            <span className="ml-2 text-sm text-gray-500">
              {['', 'Poor', 'Fair', 'Good', 'Very Good', 'Excellent'][rating]}
            </span>
          )}
        </div>

        <textarea
          placeholder="What did you like? What can we improve? (optional)"
          rows={3} value={comment} onChange={e => setComment(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]"
        />

        <input type="text" placeholder="Your name (optional)" value={name} onChange={e => setName(e.target.value)}
          className="w-full border rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-[#e85d04]" />

        <button type="submit" disabled={!rating || submitting}
          className="bg-[#e85d04] text-white px-6 py-2 rounded-lg text-sm font-medium hover:bg-orange-700 transition disabled:opacity-50">
          {submitting ? 'Submitting...' : 'Submit Feedback'}
        </button>
      </form>
    </div>
  );
}
