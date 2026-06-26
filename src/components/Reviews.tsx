import React, { useState } from 'react';
import { Star, MessageSquarePlus, CheckCircle, Quote, ThumbsUp } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { REVIEWS } from '../data';
import { Review } from '../types';

export default function Reviews() {
  const [reviewsList, setReviewsList] = useState<Review[]>(REVIEWS);
  const [showAddForm, setShowAddForm] = useState(false);
  const [authorName, setAuthorName] = useState('');
  const [rating, setRating] = useState(5);
  const [text, setText] = useState('');
  const [success, setSuccess] = useState(false);

  const handleSubmitReview = (e: React.FormEvent) => {
    e.preventDefault();
    if (!authorName || !text) return;

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      author: authorName,
      rating: rating,
      text: text,
      date: 'Just now',
      source: 'Direct'
    };

    setReviewsList([newReview, ...reviewsList]);
    setSuccess(true);
    setAuthorName('');
    setText('');
    setRating(5);

    setTimeout(() => {
      setSuccess(false);
      setShowAddForm(false);
    }, 2500);
  };

  return (
    <section id="reviews" className="py-24 bg-white border-b-2 border-[#1F2621]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div className="space-y-4">
            <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 bg-[#1A5C37] text-white text-[10px] font-extrabold tracking-widest uppercase rounded-xl border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621]">
              Community Voices
            </span>
            <h2 className="font-display text-4xl sm:text-5xl font-black text-[#1F2621] tracking-tight leading-none">
              What Vijayawada is <span className="italic font-normal text-[#E88C7D] font-display">Sipping</span>
            </h2>
            <p className="text-[#1F2621]/80 text-sm sm:text-base max-w-xl font-normal">
              Honest, real feedback from healthy juice enthusiasts who visit us daily. Verified 4.9 out of 5 stars with over 17 reviews on Google Maps.
            </p>
          </div>

          <div className="flex items-center space-x-6 shrink-0">
            {/* Stat Ring Summary */}
            <div className="flex items-center space-x-3 bg-[#FAF6EE] border-2 border-[#1F2621] p-4 rounded-xl shadow-[3px_3px_0px_0px_#1F2621]">
              <div className="text-right">
                <span className="block text-2xl font-black text-[#1F2621] leading-none">4.9</span>
                <span className="text-[9px] font-extrabold text-[#1F2621]/60 uppercase tracking-widest font-mono">
                  17 Google Reviews
                </span>
              </div>
              <div className="flex">
                {[1, 2, 3, 4, 5].map((i) => (
                  <Star key={i} className="h-4 w-4 text-[#E88C7D] fill-[#E88C7D]" />
                ))}
              </div>
            </div>

            {/* Trigger Review Modal/Form */}
            <button
              onClick={() => setShowAddForm(!showAddForm)}
              className="craft-button-solid py-3.5 px-5 rounded-xl flex items-center space-x-2 cursor-pointer font-extrabold text-[10px] uppercase tracking-wider"
            >
              <MessageSquarePlus className="h-4.5 w-4.5" />
              <span>Leave a Review</span>
            </button>
          </div>
        </div>

        {/* Form Overlay toggle */}
        <AnimatePresence>
          {showAddForm && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="bg-[#FAF6EE] border-3 border-[#1F2621] rounded-2xl p-6 sm:p-8 mb-12 shadow-[6px_6px_0px_0px_#1F2621] overflow-hidden max-w-2xl mx-auto"
            >
              {!success ? (
                <form onSubmit={handleSubmitReview} className="space-y-6">
                  <h3 className="text-lg font-black uppercase text-[#1F2621] tracking-tight">
                    Write Your Honest Review
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    {/* Author Name */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-extrabold text-[#1F2621] uppercase tracking-wider">Your Name</label>
                      <input
                        type="text"
                        required
                        value={authorName}
                        onChange={(e) => setAuthorName(e.target.value)}
                        placeholder="Enter your name"
                        className="w-full px-4 py-3 rounded-xl border-2 border-[#1F2621] bg-white outline-hidden font-semibold text-[#1F2621] text-xs transition-all"
                      />
                    </div>

                    {/* Star selection */}
                    <div className="space-y-1">
                      <label className="text-[10px] font-extrabold text-[#1F2621] uppercase tracking-wider block">Rating Score</label>
                      <div className="flex items-center space-x-1.5 h-11">
                        {[1, 2, 3, 4, 5].map((star) => (
                          <button
                            type="button"
                            key={star}
                            onClick={() => setRating(star)}
                            className="p-1 focus:outline-hidden cursor-pointer"
                          >
                            <Star
                              className={`h-6 w-6 transition-all ${
                                star <= rating
                                  ? 'text-[#E88C7D] fill-[#E88C7D] scale-110'
                                  : 'text-gray-300'
                              }`}
                            />
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  {/* Text content */}
                  <div className="space-y-1">
                    <label className="text-[10px] font-extrabold text-[#1F2621] uppercase tracking-wider">Your Review Description</label>
                    <textarea
                      required
                      value={text}
                      onChange={(e) => setText(e.target.value)}
                      placeholder="Share your experience with our therapeutic juices, avocado combos, or clean store setup..."
                      rows={4}
                      className="w-full px-4 py-3 rounded-xl border-2 border-[#1F2621] bg-white outline-hidden font-semibold text-[#1F2621] text-xs transition-all resize-none"
                    />
                  </div>

                  {/* Actions */}
                  <div className="flex items-center justify-end space-x-3 pt-2">
                    <button
                      type="button"
                      onClick={() => setShowAddForm(false)}
                      className="text-[#1F2621]/60 hover:text-[#E88C7D] font-extrabold text-[10px] uppercase tracking-wider px-4 py-2 cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="craft-button-solid py-3 px-6 rounded-xl text-[10px] uppercase tracking-wider"
                    >
                      Publish Review
                    </button>
                  </div>
                </form>
              ) : (
                <div className="py-8 text-center space-y-4">
                  <div className="bg-[#1A5C37] text-white w-12 h-12 rounded-xl flex items-center justify-center border-2 border-[#1F2621] shadow-[2px_2px_0px_0px_#1F2621] mx-auto">
                    <CheckCircle className="h-6 w-6 text-[#E88C7D] stroke-[3]" />
                  </div>
                  <h4 className="text-lg font-black uppercase text-[#1F2621]">Review Published Successfully!</h4>
                  <p className="text-xs text-[#1F2621]/60 max-w-sm mx-auto leading-relaxed">
                    Your feedback is highly valued and listed on our interactive community wall. Stay healthy!
                  </p>
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* Reviews Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {reviewsList.map((rev) => (
            <motion.div
              key={rev.id}
              layout
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              className="bg-[#FAF6EE] rounded-xl border-2 border-[#1F2621] p-6 flex flex-col justify-between space-y-6 shadow-[3px_3px_0px_0px_#1F2621] hover:translate-x-[-1px] hover:translate-y-[-1px] hover:shadow-[4px_4px_0px_0px_#1F2621] transition-all duration-300"
            >
              
              <div className="space-y-4">
                {/* Quotes symbol and verified tag */}
                <div className="flex items-center justify-between">
                  <div className="bg-[#1A5C37] text-white p-2 rounded-lg border border-[#1F2621]">
                    <Quote className="h-3.5 w-3.5 text-[#E88C7D] rotate-180" />
                  </div>
                  <span className="text-[9px] font-extrabold text-[#1F2621] uppercase tracking-wider font-mono bg-white border border-[#1F2621] px-2.5 py-0.5 rounded">
                    Verified {rev.source}
                  </span>
                </div>

                {/* Stars */}
                <div className="flex">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <Star
                      key={star}
                      className={`h-3.5 w-3.5 ${
                        star <= rev.rating ? 'text-[#E88C7D] fill-[#E88C7D]' : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>

                {/* Feedback description text */}
                <p className="text-[#1F2621]/80 text-xs leading-relaxed font-medium italic">
                  "{rev.text}"
                </p>
              </div>

              {/* Author signature footer block */}
              <div className="flex items-center justify-between pt-4 border-t-2 border-[#1F2621]/10">
                <div>
                  <h4 className="text-xs font-black uppercase text-[#1F2621]">
                    {rev.author}
                  </h4>
                  <span className="text-[9px] text-[#1F2621]/60 font-mono font-bold">
                    {rev.date}
                  </span>
                </div>

                {/* Like Thumbs indicator */}
                <button 
                  onClick={(e) => {
                    e.currentTarget.classList.add('text-[#1A5C37]');
                    e.currentTarget.classList.add('scale-110');
                  }}
                  className="text-gray-400 hover:text-[#1A5C37] transition-all flex items-center space-x-1 cursor-pointer"
                >
                  <ThumbsUp className="h-3.5 w-3.5" />
                  <span className="text-[9px] font-mono font-black">1</span>
                </button>
              </div>

            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}
