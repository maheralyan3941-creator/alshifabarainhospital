import React from 'react';
import { HeartPulse } from 'lucide-react';

interface NavbarProps {
  onOpenAppointment?: (doctorName?: string) => void;
}

export const Navbar: React.FC<NavbarProps> = () => {
  return (
    <nav className="sticky top-0 z-50 bg-black/95 backdrop-blur-md border-b border-yellow-500/30 transition-all duration-300">
      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">
        <div className="flex items-center justify-center sm:justify-between h-16 sm:h-20">
          
          {/* BRANDING ONLY — Clean top bar without nav links */}
          <a 
            href="#home" 
            className="flex items-center gap-2.5 group cursor-pointer focus:outline-none min-w-0"
            aria-label="Al-Shifa Brain Institute Home"
          >
            <HeartPulse className="w-6 h-6 sm:w-7 sm:h-7 text-yellow-500 group-hover:scale-110 transition-transform flex-shrink-0" />
            <div className="flex flex-col min-w-0">
              <span className="text-yellow-400 font-extrabold text-base sm:text-lg lg:text-2xl tracking-tight hover:text-yellow-300 transition-colors truncate">
                Al-Shifa Brain Institute
              </span>
              <span className="text-gray-300 text-[10px] sm:text-xs font-semibold tracking-wide truncate">
                Mental Health & Neuro Care
              </span>
            </div>
          </a>

        </div>
      </div>
    </nav>
  );
};
