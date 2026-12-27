import React from 'react';
import { PACKAGES } from '../data/doctorsData';
import { CheckCircle2, ShieldCheck } from 'lucide-react';

export const PricingSection: React.FC = () => {
  return (
    <section className="bg-black text-white py-10 md:py-14 border-b border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading (Tightened gaps) */}
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
            Therapy Packages / <span className="text-yellow-400 font-urdu">علاج اور کونسلنگ پیکجز</span>
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm font-urdu">
            100٪ راز داری اور تسلی بخش طریقہ علاج (Rs. 1500 سے Rs. 4000 تک)
          </p>
        </div>

        {/* 4 CARDS GRID (Tight gaps, clean without heavy borders) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
          {PACKAGES.map((pkg) => {
            const waUrl = `https://wa.me/923094091930?text=${encodeURIComponent(
              `السلام علیکم! مجھے الشفاء برین کلینک کے ${pkg.title} (${pkg.price}) پیکیج کے متعلق معلومات اور سیشن بک کرنا ہے۔`
            )}`;

            return (
              <div
                key={pkg.id}
                className="bg-neutral-900/80 rounded-xl p-5 flex flex-col justify-between shadow-md hover:shadow-lg transition-all"
              >
                <div>
                  {/* Title */}
                  <h3 className="text-yellow-400 font-bold text-lg mb-0.5">
                    {pkg.title}
                  </h3>

                  {/* Price */}
                  <div className="my-2 pb-2 border-b border-neutral-800">
                    <span className="text-2xl font-black text-white">
                      {pkg.price}
                    </span>
                  </div>

                  {/* Urdu Description */}
                  <p className="text-gray-200 text-xs font-urdu leading-relaxed bg-black/60 p-2.5 rounded-lg mb-3">
                    {pkg.descriptionUrdu}
                  </p>

                  {/* Features */}
                  <ul className="space-y-1.5 mb-4">
                    {pkg.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center gap-1.5 text-xs text-gray-300">
                        <CheckCircle2 className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0" />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Direct WhatsApp Consultation Button */}
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs py-2.5 px-4 rounded-lg transition-all cursor-pointer shadow-md flex items-center justify-center gap-2 active:scale-95"
                >
                  <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                    <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.456h.005c6.554 0 11.89-5.336 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                  </svg>
                  <span>Book on WhatsApp</span>
                </a>
              </div>
            );
          })}
        </div>

        {/* Confidentiality Guarantee */}
        <div className="mt-8 bg-neutral-900/60 rounded-xl p-3 sm:p-4 text-center max-w-xl mx-auto flex items-center justify-center gap-2.5">
          <ShieldCheck className="w-5 h-5 text-yellow-400 flex-shrink-0" />
          <p className="text-xs text-gray-300 font-urdu">
            تمام معالجاتی سیشنز اور مریضوں کے کوائف کی 100٪ راز داری رکھی جاتی ہے۔
          </p>
        </div>

      </div>
    </section>
  );
};
