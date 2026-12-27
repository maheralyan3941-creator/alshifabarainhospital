import React from 'react';
import { HeartPulse, ShieldCheck, ArrowUp } from 'lucide-react';

interface FooterProps {
  onOpenAppointment?: () => void;
}

export const Footer: React.FC<FooterProps> = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-black text-white pt-12 pb-8 border-t border-yellow-500/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 pb-8 border-b border-neutral-800">
          
          {/* Col 1: Branding */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <HeartPulse className="w-8 h-8 text-yellow-500 flex-shrink-0" />
              <span className="text-yellow-400 font-black text-xl sm:text-2xl tracking-tight">
                Alshifa Barain Idara by Zahni Sehat
              </span>
            </div>

            <p className="text-yellow-200 text-sm font-urdu leading-relaxed max-w-lg">
              الشفاء برین ادارہ — ڈاکٹر رضوان مشتاق، ڈاکٹر مہر محمد عمران شفیع گٹ، ڈاکٹر محمد ثاقب اور ڈاکٹر محمد سجاد دستی۔ اعصابی، دماغی اور نفسیاتی امراض کا مستند اور رازدارانہ علاج۔
            </p>

            <div className="flex items-center gap-2 text-xs text-gray-400">
              <ShieldCheck className="w-4 h-4 text-yellow-400 flex-shrink-0" />
              <span>Al-Shifa Hospital, DHQ Hospital Muzaffargarh & Nishtar Hospital Multan</span>
            </div>
          </div>

          {/* Col 2: Quick Links (Reviews removed) */}
          <div>
            <h4 className="text-yellow-400 font-bold text-sm uppercase tracking-wider mb-3">
              Quick Links
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-gray-300">
              <li><a href="#home" className="hover:text-yellow-400 transition-colors">Home / مرکزی صفحہ</a></li>
              <li><a href="#about" className="hover:text-yellow-400 transition-colors">About Us / ہمارے بارے میں</a></li>
              <li><a href="#services" className="hover:text-yellow-400 transition-colors">24 Services / بیماریاں</a></li>
              <li><a href="#blog" className="hover:text-yellow-400 transition-colors">Blog / ذہنی صحت مقالات</a></li>
              <li><a href="#contact" className="hover:text-yellow-400 transition-colors">Contact / رابطہ کریں</a></li>
            </ul>
          </div>

          {/* Col 3: Contact & Timings Summary */}
          <div>
            <h4 className="text-yellow-400 font-bold text-sm uppercase tracking-wider mb-3">
              Locations & Timings
            </h4>
            <div className="space-y-2.5 text-xs text-gray-300">
              <div className="bg-neutral-900/80 p-2.5 rounded-lg border border-yellow-500/20">
                <p className="text-yellow-400 font-bold font-urdu">ڈی ایچ کیو ہسپتال:</p>
                <p className="text-gray-300 text-[11px]">صبح 8:00 بجے سے دوپہر 2:00 بجے تک</p>
              </div>

              <div className="bg-neutral-900/80 p-2.5 rounded-lg border border-yellow-500/20">
                <p className="text-yellow-400 font-bold font-urdu">پرائیویٹ کلینک (گیٹ کے سامنے):</p>
                <p className="text-gray-300 text-[11px]">دوپہر 2:00 بجے سے شام 5:00 بجے تک</p>
                <p className="text-[11px] text-yellow-300/90 font-urdu mt-0.5">دونوں ڈاکٹرز اسی ایک کلینک میں موجود ہوتے ہیں</p>
              </div>
            </div>
          </div>

        </div>

        {/* Bottom Copyright & Scroll to top */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between text-xs text-gray-400 gap-4">
          <p className="text-center sm:text-left font-urdu">
            © {new Date().getFullYear()} Alshifa Barain Idara — Specialist Medical Panel. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="bg-neutral-900 hover:bg-yellow-500 hover:text-black text-yellow-400 p-2.5 rounded-full border border-yellow-500/30 transition-all cursor-pointer flex items-center gap-1 font-bold"
            aria-label="Scroll to top"
          >
            <ArrowUp className="w-4 h-4" />
            <span className="hidden sm:inline text-xs">Top</span>
          </button>
        </div>

      </div>
    </footer>
  );
};
