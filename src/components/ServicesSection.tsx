import React, { useState } from 'react';
import { Search, HeartPulse } from 'lucide-react';
import { DISEASE_SERVICES } from '../data/doctorsData';

export const ServicesSection: React.FC = () => {
  const [searchTerm, setSearchTerm] = useState('');

  const filteredDiseases = DISEASE_SERVICES.filter(
    (item) =>
      item.englishName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.urduName.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <section id="services" className="bg-black text-white py-10 md:py-14 border-b border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Clean English Heading (Urdu heading/subtitle removed as requested) */}
        <div className="text-center mb-6 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
            Conditions We <span className="text-yellow-400">Treat</span>
          </h2>
        </div>

        {/* Search Bar */}
        <div className="max-w-md mx-auto mb-6 relative">
          <div className="relative flex items-center">
            <Search className="w-4 h-4 text-yellow-500 absolute left-3.5 pointer-events-none" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search condition..."
              className="w-full bg-neutral-900 text-white placeholder-gray-500 text-xs sm:text-sm py-2.5 pl-10 pr-4 rounded-xl border border-neutral-800 focus:border-yellow-400 focus:outline-none transition-all"
            />
            {searchTerm && (
              <button
                onClick={() => setSearchTerm('')}
                className="absolute right-3 text-xs text-yellow-400 hover:text-yellow-300 font-bold bg-black/60 px-2 py-0.5 rounded cursor-pointer"
              >
                Clear
              </button>
            )}
          </div>
        </div>

        {/* 24 CONDITIONS GRID (kept in both English & Urdu as requested, no repeated WhatsApp buttons) */}
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
          {filteredDiseases.map((disease) => (
            <div
              key={disease.id}
              className="bg-neutral-900/80 border border-neutral-800/70 p-3.5 sm:p-4 rounded-xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between mb-1.5">
                  <span className="text-[10px] font-bold text-yellow-400/80 bg-neutral-800 px-1.5 py-0.5 rounded">
                    #{disease.id}
                  </span>
                  <HeartPulse className="w-3.5 h-3.5 text-yellow-400/50" />
                </div>

                {/* English Name */}
                <h3 className="text-white font-bold text-xs sm:text-sm leading-snug mb-1">
                  {disease.englishName}
                </h3>

                {/* Urdu Name */}
                <p className="text-yellow-400/90 text-xs font-urdu leading-relaxed">
                  {disease.urduName}
                </p>
              </div>
            </div>
          ))}
        </div>

        {filteredDiseases.length === 0 && (
          <div className="text-center py-8 bg-neutral-900 rounded-xl">
            <p className="text-gray-400 text-xs mb-2">No condition matching "{searchTerm}".</p>
            <button
              onClick={() => setSearchTerm('')}
              className="text-yellow-400 underline font-bold text-xs cursor-pointer"
            >
              View All Conditions
            </button>
          </div>
        )}

      </div>
    </section>
  );
};
