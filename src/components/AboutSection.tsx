import React, { useState } from 'react';
import { GraduationCap, Briefcase, Stethoscope, HeartHandshake, CheckCircle2 } from 'lucide-react';
import { ABOUT_QUALIFICATIONS, DOCTORS } from '../data/doctorsData';

function getDoctorInitials(name: string): string {
  const parts = name.replace(/^Dr\.?\s*/i, '').trim().split(/\s+/);
  if (parts.length >= 3) {
    return `${parts[1][0]}${parts[parts.length - 1][0]}`.toUpperCase();
  }
  return parts.slice(0, 2).map((p) => p[0]).join('').toUpperCase();
}

export const AboutSection: React.FC = () => {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'GraduationCap': return <GraduationCap className="w-6 h-6 text-yellow-400" />;
      case 'Briefcase': return <Briefcase className="w-6 h-6 text-yellow-400" />;
      case 'Stethoscope': return <Stethoscope className="w-6 h-6 text-yellow-400" />;
      case 'HeartHandshake': return <HeartHandshake className="w-6 h-6 text-yellow-400" />;
      default: return <CheckCircle2 className="w-6 h-6 text-yellow-400" />;
    }
  };

  return (
    <section id="about" className="bg-neutral-950 text-white py-10 md:py-14 border-b border-neutral-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Heading (Tightened gaps, no redundant badge) */}
        <div className="text-center mb-8 sm:mb-10">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-1.5">
            About Us / <span className="text-yellow-400 font-urdu">ہمارے بارے میں</span>
          </h2>
          <p className="text-gray-400 text-xs sm:text-sm max-w-2xl mx-auto font-urdu">
            الشفاء برین ادارہ میں آپ کو جدید اور سائنسی طرزِ علاج پر مبنی ماہرانہ رہنمائی فراہم کی جاتی ہے۔
          </p>
        </div>

        {/* 4 Cards Grid (Clean without harsh borders, tight gaps) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5 mb-10">
          {ABOUT_QUALIFICATIONS.map((card, idx) => (
            <div
              key={idx}
              className="bg-neutral-900/80 p-4 sm:p-5 rounded-xl shadow-md flex flex-col justify-between"
            >
              <div>
                <div className="w-10 h-10 rounded-lg bg-yellow-500/10 flex items-center justify-center mb-3">
                  {getIcon(card.icon)}
                </div>
                
                <h3 className="text-yellow-400 font-bold text-base mb-0.5">
                  {card.titleEnglish}
                </h3>
                <p className="text-yellow-500/90 text-xs font-bold font-urdu mb-2">
                  {card.titleUrdu}
                </p>

                <p className="text-gray-300 text-xs leading-relaxed mb-1.5">
                  {card.descriptionEnglish}
                </p>
                <p className="text-gray-400 text-[11px] font-urdu leading-relaxed">
                  {card.descriptionUrdu}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* Expert Medical Specialists Comprehensive Qualifications Detail (2 per row) */}
        <div className="bg-neutral-900/60 rounded-2xl p-5 sm:p-7 shadow-lg">
          <div className="text-center mb-6">
            <h3 className="text-lg sm:text-xl font-bold text-yellow-400 mb-1">
              Our Expert Medical Specialists
            </h3>
            <p className="text-gray-300 text-xs sm:text-sm max-w-3xl mx-auto font-urdu">
              ہمارے چاروں مستند معالجین (ڈاکٹر رضوان مشتاق، ڈاکٹر مہر محمد عمران شفیع گٹ، ڈاکٹر محمد ثاقب اور ڈاکٹر محمد سجاد دستی) اعلیٰ ڈگریوں اور وسیع تجربے کے ساتھ مریضوں کی رہنمائی فرما رہے ہیں۔
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 sm:gap-6">
            {DOCTORS.map((doc) => (
              <div key={doc.id} className="bg-black/90 p-4 sm:p-5 rounded-xl flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3.5 mb-3.5">
                    <div className="w-14 h-14 rounded-full overflow-hidden border-2 border-yellow-500/60 shadow-md flex-shrink-0 bg-gradient-to-br from-neutral-800 via-neutral-900 to-black flex items-center justify-center">
                      {doc.image && !failedImages[doc.id] ? (
                        <img
                          src={doc.image}
                          alt={doc.name}
                          className="w-full h-full object-cover object-top"
                          onError={() => {
                            setFailedImages((prev) => ({ ...prev, [doc.id]: true }));
                          }}
                        />
                      ) : (
                        <span className="text-lg font-black text-yellow-400 select-none">
                          {getDoctorInitials(doc.name)}
                        </span>
                      )}
                    </div>
                    <div>
                      <h4 className="text-yellow-400 font-bold text-base leading-tight">{doc.name}</h4>
                      <p className="text-white text-sm font-bold font-urdu">{doc.nameUrdu}</p>
                      <p className="text-gray-400 text-xs mt-0.5">{doc.title} • <span className="font-urdu">{doc.titleUrdu}</span></p>
                    </div>
                  </div>

                  <ul className="space-y-1.5 text-xs text-gray-300">
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <span><strong>Degrees / ڈگریاں:</strong> {doc.degrees}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <span><strong>Hospital:</strong> {doc.hospital}</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle2 className="w-3.5 h-3.5 text-yellow-400 flex-shrink-0 mt-0.5" />
                      <span><strong>Speciality:</strong> {doc.specialization}</span>
                    </li>
                  </ul>
                </div>

                {/* Direct WhatsApp Consultation Button (hidden for doctors without WhatsApp contact) */}
                {doc.showWhatsApp !== false && (
                  <a
                    href="https://wa.me/923094091930"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-4 w-full bg-[#25D366] hover:bg-[#20ba5a] text-white font-bold text-xs py-2.5 px-4 rounded-lg transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-95 shadow-md"
                  >
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4" aria-hidden="true">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.456 5.711 1.456h.005c6.554 0 11.89-5.336 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z"/>
                    </svg>
                    <span>WhatsApp Consultation — {doc.name}</span>
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
};
