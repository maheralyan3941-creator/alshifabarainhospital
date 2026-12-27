import React, { useState } from 'react';
import { ShieldCheck, Stethoscope } from 'lucide-react';
import { DOCTORS } from '../data/doctorsData';

function getDoctorInitials(name: string): string {
  const parts = name.replace(/^Dr\.?\s*/i, '').trim().split(/\s+/);
  if (parts.length >= 3) {
    return `${parts[1][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return parts.slice(0, 2).map((p) => p[0]).join('').toUpperCase();
}

export const HeroSection: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="home" className="bg-black text-white pt-6 pb-10 md:py-14 border-b border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Main Heading — English only */}
        <div className="text-center mb-8 max-w-3xl mx-auto">
          <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-white tracking-tight leading-tight mb-2">
            Al-Shifa Brain Institute
          </h1>
          <p className="text-yellow-400 text-sm sm:text-base font-semibold">
            100% Confidential, Modern Treatment for Anxiety, Depression & Mental Health
          </p>
        </div>

        {/* DOCTOR CARDS GRID (2 per row: first 2 on top, next 2 below; English only, no per-card contact button) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {DOCTORS.map((doctor) => (
            <div
              key={doctor.id}
              className="bg-neutral-950 rounded-2xl p-5 sm:p-6 shadow-xl flex flex-col justify-between border border-neutral-900"
            >
              <div className="flex flex-col items-center text-center">
                
                {/* Circular Photo */}
                <div className="relative mb-4">
                  <div className="w-36 h-36 sm:w-44 sm:h-44 rounded-full overflow-hidden border-2 border-yellow-500/60 bg-gradient-to-br from-neutral-800 via-neutral-900 to-black shadow-lg mx-auto flex items-center justify-center">
                    {doctor.image && !failedImages[doctor.id] ? (
                      <img
                        src={doctor.image}
                        alt={doctor.name}
                        loading="eager"
                        className="w-full h-full object-cover object-top"
                        onError={() => {
                          setFailedImages((prev) => ({ ...prev, [doctor.id]: true }));
                        }}
                      />
                    ) : (
                      <div className="flex flex-col items-center justify-center select-none">
                        <span className="text-4xl sm:text-5xl font-black tracking-wider text-yellow-400">
                          {getDoctorInitials(doctor.name)}
                        </span>
                        <Stethoscope className="w-5 h-5 text-yellow-500/70 mt-1" />
                      </div>
                    )}
                  </div>
                  <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-black px-3 py-0.5 rounded-full border border-yellow-500/40 flex items-center gap-1 text-[11px] text-yellow-400 font-bold shadow-md whitespace-nowrap">
                    <ShieldCheck className="w-3 h-3 text-yellow-400" />
                    Verified Specialist
                  </div>
                </div>

                {/* Doctor Name — English only */}
                <h2 className="text-yellow-400 text-xl sm:text-2xl font-extrabold tracking-tight mb-1.5 text-center">
                  {doctor.name}
                </h2>

                {/* Official Designation — English only */}
                <div className="inline-flex items-center justify-center bg-neutral-900 px-3 py-1 rounded-full text-gray-200 text-xs font-semibold mb-4">
                  <span>{doctor.title}</span>
                </div>

                {/* Degrees, Hospital & Specialization — English only */}
                <div className="w-full bg-neutral-900/90 rounded-xl p-4 text-left space-y-2.5">
                  <div>
                    <span className="text-[10px] uppercase tracking-wider text-yellow-500 font-bold block mb-0.5">
                      Degrees & Qualifications
                    </span>
                    <p className="text-sm font-extrabold text-white">{doctor.degrees}</p>
                  </div>

                  <div className="border-t border-neutral-800 pt-2">
                    <span className="text-[10px] uppercase tracking-wider text-yellow-500 font-bold block mb-0.5">
                      Hospital Affiliation
                    </span>
                    <p className="text-xs sm:text-sm font-bold text-gray-200">{doctor.hospital}</p>
                  </div>

                  <div className="border-t border-neutral-800 pt-2">
                    <span className="text-[10px] uppercase tracking-wider text-yellow-500 font-bold block mb-0.5">
                      Specialization
                    </span>
                    <p className="text-xs text-gray-300 leading-relaxed">{doctor.specialization}</p>
                  </div>
                </div>

              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
};
