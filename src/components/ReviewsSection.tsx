import React from 'react';
import { Star, Quote, CheckCircle2 } from 'lucide-react';
import { REVIEWS } from '../data/doctorsData';

export const ReviewsSection: React.FC = () => {
  return (
    <section id="reviews" className="bg-neutral-950 text-white py-10 md:py-14 border-b border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading (Tightened gaps) */}
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
            Patient Reviews / <span className="text-yellow-400 font-urdu">مریضوں کی رائے</span>
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm font-urdu">
            ہمارے صحت یاب مریضوں کے تاثرات اور تجربات
          </p>
        </div>

        {/* 3 CARDS GRID (Clean, no harsh borders) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {REVIEWS.map((review) => (
            <div
              key={review.id}
              className="bg-neutral-900/80 rounded-xl p-5 flex flex-col justify-between shadow-md relative"
            >
              <Quote className="w-6 h-6 text-yellow-500/20 absolute top-4 right-4" />

              <div>
                {/* Yellow Stars */}
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                  ))}
                </div>

                {/* Urdu Review */}
                <p className="text-yellow-200 text-xs sm:text-sm font-urdu leading-relaxed bg-black/50 p-3 rounded-lg mb-3">
                  "{review.reviewUrdu}"
                </p>

                {/* English Review */}
                <p className="text-gray-300 text-xs leading-relaxed mb-4 italic">
                  "{review.reviewEnglish}"
                </p>
              </div>

              {/* Patient Info */}
              <div className="pt-3 border-t border-neutral-800 flex items-center justify-between">
                <div>
                  <h3 className="text-yellow-400 font-bold text-sm flex items-center gap-1.5">
                    {review.patientName}
                    <CheckCircle2 className="w-3.5 h-3.5 text-yellow-400 inline" />
                  </h3>
                  <p className="text-gray-400 text-[11px]">{review.location}</p>
                </div>
                <span className="text-[10px] text-gray-500 bg-neutral-950 px-2 py-0.5 rounded">
                  {review.date}
                </span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
