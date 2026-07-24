import React, { useState } from 'react';
import { Review } from '../types';
import { REVIEWS } from '../data';
import { Star, MessageSquare, Quote, User, PlusCircle, Check } from 'lucide-react';

interface CustomerReviewsProps {
  reviews: Review[];
  onAddReview: (review: Omit<Review, 'id' | 'date'>) => void;
}

export default function CustomerReviews({ reviews, onAddReview }: CustomerReviewsProps) {
  const [showForm, setShowForm] = useState(false);
  const [name, setName] = useState('');
  const [rating, setRating] = useState(5);
  const [comment, setComment] = useState('');
  const [device, setDevice] = useState('');
  const [successMessage, setSuccessMessage] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !comment) return;

    onAddReview({
      name,
      rating,
      comment,
      device: device || undefined,
    });

    setSuccessMessage(true);
    setName('');
    setComment('');
    setDevice('');
    setRating(5);
    
    setTimeout(() => {
      setSuccessMessage(false);
      setShowForm(false);
    }, 1500);
  };

  return (
    <section id="reviews-section" className="w-full py-16 md:py-24 bg-gray-50 border-t border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="space-y-2 text-center md:text-left">
            <span className="text-[11px] font-black tracking-widest text-blue-600 uppercase">Client Testimonials</span>
            <h2 id="reviews-section-heading" className="text-3xl font-display font-black text-gray-900 tracking-tight">
              Customer Experiences
            </h2>
            <p className="text-xs text-gray-400 font-medium max-w-sm">
              Read real feedback from device owners and shoppers across Accra.
            </p>
          </div>

          <button
            id="write-review-toggle"
            onClick={() => setShowForm(!showForm)}
            className="self-center md:self-end bg-white border border-gray-100 hover:border-gray-200 text-gray-700 font-bold text-xs py-3 px-5 rounded-xl shadow-xs transition-colors flex items-center gap-1.5"
          >
            <PlusCircle className="w-4.5 h-4.5 text-blue-600" />
            {showForm ? 'Close Form' : 'Write a Review'}
          </button>
        </div>

        {/* Dynamic review submission form */}
        {showForm && (
          <div className="mb-12 bg-white border border-gray-100 rounded-3xl p-6 md:p-8 max-w-2xl mx-auto shadow-xl">
            {successMessage ? (
              <div className="text-center py-6 space-y-4">
                <div className="inline-flex w-12 h-12 bg-emerald-100 rounded-full items-center justify-center text-emerald-600">
                  <Check className="w-6 h-6 stroke-[3]" />
                </div>
                <h4 className="text-lg font-bold text-gray-900">Review Submitted Successfully!</h4>
                <p className="text-xs text-gray-400">Thank you for sharing your experience. Your review is now live!</p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="text-center md:text-left border-b border-gray-100 pb-3">
                  <h4 className="text-base font-bold text-gray-900">How was your experience at Immortal?</h4>
                  <p className="text-[11px] text-gray-400 mt-0.5">Your honest feedback helps tech shoppers and support clients make trusted decisions.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Your Name</label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="e.g. Michael Ampadu"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-xs bg-gray-50 focus:outline-none focus:border-blue-600"
                    />
                  </div>

                  <div>
                    <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Device bought or repaired</label>
                    <input
                      type="text"
                      value={device}
                      onChange={(e) => setDevice(e.target.value)}
                      placeholder="e.g. HP OMEN Laptop Repair, iPhone 15"
                      className="w-full px-4 py-2.5 border border-gray-200 rounded-xl text-xs bg-gray-50 focus:outline-none focus:border-blue-600"
                    />
                  </div>
                </div>

                {/* Rating selection (Interactive stars) */}
                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Rating</label>
                  <div className="flex items-center gap-1">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        className="p-1 text-amber-500 hover:scale-110 transition-transform"
                      >
                        <Star className={`w-6 h-6 ${star <= rating ? 'fill-current' : 'text-gray-200'}`} />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-1.5">Your Comment</label>
                  <textarea
                    required
                    value={comment}
                    onChange={(e) => setComment(e.target.value)}
                    placeholder="Excellent service! The battery replacement has given my phone a new lease of life..."
                    className="w-full px-4 py-3 border border-gray-200 rounded-xl text-xs bg-gray-50 focus:outline-none focus:border-blue-600 h-24 resize-none"
                  />
                </div>

                <div className="flex justify-end gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() => setShowForm(false)}
                    className="px-4 py-2.5 border border-gray-200 hover:border-gray-300 rounded-xl text-xs font-bold text-gray-500 transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs py-2.5 px-6 rounded-xl shadow-md"
                  >
                    Post Review
                  </button>
                </div>
              </form>
            )}
          </div>
        )}

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviews.map((rev) => (
            <div
              key={rev.id}
              className="bg-white border border-gray-100 rounded-3xl p-6 flex flex-col justify-between hover:shadow-xl hover:border-gray-200/80 transition-all duration-300"
            >
              <div className="space-y-3">
                {/* Header Stars and quote icon */}
                <div className="flex items-center justify-between text-amber-500">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className={`w-3.5 h-3.5 ${i < rev.rating ? 'fill-current' : 'text-gray-200'}`} />
                    ))}
                  </div>
                  <Quote className="w-5 h-5 text-gray-100" />
                </div>

                {/* Comment */}
                <p className="text-xs text-gray-600 leading-relaxed font-medium line-clamp-4 italic">
                  "{rev.comment}"
                </p>
              </div>

              {/* Author Footer */}
              <div className="mt-6 pt-4 border-t border-gray-50 flex items-center gap-3">
                <div className="w-8 h-8 bg-blue-50 text-blue-600 rounded-full flex items-center justify-center text-xs font-black">
                  {rev.name[0]}
                </div>
                <div>
                  <h4 className="text-xs font-black text-gray-900">{rev.name}</h4>
                  <div className="flex items-center gap-1.5 text-[10px] text-gray-400 font-medium">
                    <span className="truncate max-w-[110px]">{rev.device || 'Verified Customer'}</span>
                  </div>
                </div>
              </div>

            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
