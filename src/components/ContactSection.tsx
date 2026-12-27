import React from 'react';
import { MapPin, Clock, Building2 } from 'lucide-react';
import { CLINIC_LOCATIONS } from '../data/doctorsData';

interface ContactSectionProps {
  onOpenAppointment?: (doctorName?: string) => void;
}

export const ContactSection: React.FC<ContactSectionProps> = () => {
  return (
    <section id="contact" className="bg-neutral-950 text-white py-10 md:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading — English only */}
        <div className="text-center mb-8 max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-1">
            Contact & <span className="text-yellow-400">Locations</span>
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm">
            Clinic timings, addresses, and direct WhatsApp contact.
          </p>
        </div>

        {/* 2 LOCATIONS GRID — English only */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-5xl mx-auto items-stretch">
          
          {/* LOCATION 1 - DHQ HOSPITAL */}
          <div className="bg-neutral-900/80 p-6 rounded-2xl shadow-md border border-neutral-800/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-yellow-400 bg-neutral-800 px-3 py-1 rounded">
                  {CLINIC_LOCATIONS.location1.title}
                </span>
                <Building2 className="w-5 h-5 text-yellow-400" />
              </div>

              <h3 className="text-white font-bold text-lg sm:text-xl mb-3">
                {CLINIC_LOCATIONS.location1.name}
              </h3>

              <div className="space-y-2 text-xs sm:text-sm text-gray-300">
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  <span><strong>Timing:</strong> 8:00 AM – 2:00 PM</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  <span>{CLINIC_LOCATIONS.location1.address}</span>
                </p>
              </div>
            </div>
          </div>

          {/* LOCATION 2 - PRIVATE CLINIC */}
          <div className="bg-neutral-900/80 p-6 rounded-2xl shadow-md border border-neutral-800/80 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-3">
                <span className="text-xs font-bold text-yellow-400 bg-neutral-800 px-3 py-1 rounded">
                  {CLINIC_LOCATIONS.location2.title}
                </span>
                <Building2 className="w-5 h-5 text-yellow-400" />
              </div>

              <h3 className="text-white font-bold text-lg sm:text-xl mb-3">
                Private Clinic, Opposite DHQ Hospital Gate
              </h3>

              <div className="space-y-2 text-xs sm:text-sm text-gray-300">
                <p className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  <span><strong>Timing:</strong> 2:00 PM – 5:00 PM</span>
                </p>
                <p className="flex items-center gap-2">
                  <MapPin className="w-4 h-4 text-yellow-400 flex-shrink-0" />
                  <span>{CLINIC_LOCATIONS.location2.address}</span>
                </p>
              </div>
            </div>
          </div>

        </div>

        {/* Single WhatsApp Contact Button at the End of the Page */}
        <div className="mt-10 flex justify-center">
          <a
            href="https://wa.me/923094091930"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2.5 bg-[#25D366] hover:bg-[#20ba5a] text-white text-sm sm:text-base font-extrabold px-6 py-3.5 rounded-xl shadow-lg shadow-green-500/20 transition-all active:scale-95 cursor-pointer"
          >
            <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5 flex-shrink-0" aria-hidden="true">
              <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.456h.005c6.554 0 11.89-5.336 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
            </svg>
            <span>Contact on WhatsApp: 0309-4091930</span>
          </a>
        </div>

      </div>
    </section>
  );
};
