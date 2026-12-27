import React from 'react';
import { MENTAL_HEALTH_TIPS } from '../data/doctorsData';
import { Lightbulb, Sparkles } from 'lucide-react';

export const TipsSection: React.FC = () => {
  return (
    <section className="bg-neutral-950 text-white py-10 md:py-14 border-b border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading (Tightened gaps) */}
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
            10 Mental Health Tips / <span className="text-yellow-400 font-urdu">ذہنی صحت کی 10 ہدایات</span>
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm font-urdu">
            گھبراہٹ، وسوسوں اور بے چینی کو ختم کرنے کی 10 مفید طبی ہدایات
          </p>
        </div>

        {/* 10 CARDS GRID (Tight gaps, clean without heavy borders) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          {MENTAL_HEALTH_TIPS.map((tip) => (
            <div
              key={tip.id}
              className="bg-neutral-900/80 p-4 sm:p-5 rounded-xl shadow-md flex items-start gap-3.5"
            >
              {/* Golden Circle with Number */}
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-full bg-yellow-500 text-black font-extrabold text-base sm:text-lg flex items-center justify-center flex-shrink-0 shadow-md">
                {tip.id}
              </div>

              <div className="flex-1">
                {/* English Tip Title */}
                <h3 className="text-white font-bold text-sm sm:text-base mb-0.5">
                  {tip.titleEnglish}
                </h3>

                {/* Urdu Tip Title */}
                <p className="text-yellow-400 font-bold text-xs sm:text-sm font-urdu mb-1.5">
                  {tip.titleUrdu}
                </p>

                {/* English Details */}
                <p className="text-gray-300 text-xs leading-relaxed mb-1.5">
                  {tip.tipEnglish}
                </p>

                {/* Urdu Details */}
                <p className="text-yellow-200/90 text-xs font-urdu leading-relaxed bg-black/60 p-2 rounded-lg">
                  {tip.tipUrdu}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
