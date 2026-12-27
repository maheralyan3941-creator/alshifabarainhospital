import React, { useState, useEffect } from 'react';
import { X, Calendar, User, Phone, Stethoscope, MapPin, Send, CheckCircle2 } from 'lucide-react';
import { DOCTORS, DISEASE_SERVICES, CLINIC_LOCATIONS } from '../data/doctorsData';

interface AppointmentModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialDoctor?: string;
  initialService?: string;
}

export const AppointmentModal: React.FC<AppointmentModalProps> = ({
  isOpen,
  onClose,
  initialDoctor = '',
  initialService = '',
}) => {
  const [selectedDoctor, setSelectedDoctor] = useState(initialDoctor || DOCTORS[0].name);
  const [selectedService, setSelectedService] = useState(initialService || DISEASE_SERVICES[0].englishName);
  const [location, setLocation] = useState('Private Clinic (DHQ Hospital Gate ke samne - 2:00 PM to 5:00 PM)');
  const [patientName, setPatientName] = useState('');
  const [patientPhone, setPatientPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('02:30 PM');
  const [notes, setNotes] = useState('');

  useEffect(() => {
    if (initialDoctor) setSelectedDoctor(initialDoctor);
    if (initialService) setSelectedService(initialService);
  }, [initialDoctor, initialService]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const message = `*NEW APPOINTMENT BOOKING*
--------------------------------
👨‍⚕️ *Doctor:* ${selectedDoctor}
🩺 *Service/Condition:* ${selectedService}
🏥 *Location:* ${location}
👤 *Patient Name:* ${patientName || 'Not provided'}
📞 *Phone Number:* ${patientPhone || 'Not provided'}
📅 *Date:* ${preferredDate || 'Earliest available'}
⏰ *Time:* ${preferredTime}
📝 *Problem Summary:* ${notes || 'General consultation'}

Thank you, Alshifa Barain Idara!`;

    const encodedMessage = encodeURIComponent(message);
    const whatsappUrl = `https://wa.me/923094091930?text=${encodedMessage}`;
    
    window.open(whatsappUrl, '_blank');
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200 overflow-y-auto">
      <div className="bg-neutral-950 border-2 border-yellow-500/50 rounded-2xl max-w-xl w-full max-h-[92vh] overflow-y-auto p-6 sm:p-8 relative shadow-2xl my-6">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 bg-neutral-900 hover:bg-yellow-500 hover:text-black text-yellow-400 p-2 rounded-full border border-yellow-500/40 transition-all cursor-pointer"
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-12 h-12 rounded-full bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-400 mx-auto mb-2">
            <Calendar className="w-6 h-6" />
          </div>
          <h2 className="text-xl sm:text-2xl font-black text-yellow-400">
            Book Doctor Appointment
          </h2>
          <p className="text-gray-300 text-xs sm:text-sm font-urdu">
            برائے مہربانی اپائنٹمنٹ فارم پرُ کریں اور واٹس ایپ پر فوراً کنفرم کریں
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          
          {/* Doctor Selection */}
          <div>
            <label className="block text-xs font-bold text-yellow-400 uppercase tracking-wider mb-1.5">
              Select Doctor / معالج کا انتخاب
            </label>
            <select
              value={selectedDoctor}
              onChange={(e) => setSelectedDoctor(e.target.value)}
              className="w-full bg-black text-white border border-yellow-500/40 rounded-xl p-3 text-xs sm:text-sm focus:border-yellow-400 focus:outline-none"
            >
              {DOCTORS.filter((doc) => doc.showWhatsApp !== false).map((doc) => (
                <option key={doc.id} value={doc.name}>
                  {doc.name} ({doc.nameUrdu}) — {doc.degrees}
                </option>
              ))}
            </select>
          </div>

          {/* Treatment / Service */}
          <div>
            <label className="block text-xs font-bold text-yellow-400 uppercase tracking-wider mb-1.5">
              Select Condition or Package / مرض یا سیشن
            </label>
            <select
              value={selectedService}
              onChange={(e) => setSelectedService(e.target.value)}
              className="w-full bg-black text-white border border-yellow-500/40 rounded-xl p-3 text-xs sm:text-sm focus:border-yellow-400 focus:outline-none font-urdu"
            >
              <option value="General Psychiatric Consultation">General Psychiatric Consultation (عمومی مشورہ)</option>
              <option value="CBT Therapy (Rs. 3000)">CBT Therapy (Rs. 3000)</option>
              <option value="Child Counseling (Rs. 2500)">Child Counseling (Rs. 2500)</option>
              <option value="Family Therapy (Rs. 4000)">Family Therapy (Rs. 4000)</option>
              <option value="Addiction Treatment (Rs. 3500)">Addiction Treatment (Rs. 3500)</option>
              {DISEASE_SERVICES.map((d) => (
                <option key={d.id} value={d.englishName}>
                  {d.englishName} / {d.urduName}
                </option>
              ))}
            </select>
          </div>

          {/* Location Selection */}
          <div>
            <label className="block text-xs font-bold text-yellow-400 uppercase tracking-wider mb-1.5">
              Clinic Location / مقام
            </label>
            <select
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              className="w-full bg-black text-white border border-yellow-500/40 rounded-xl p-3 text-xs sm:text-sm focus:border-yellow-400 focus:outline-none font-urdu"
            >
              <option value="Private Clinic (DHQ Hospital Gate ke samne - 2:00 PM to 5:00 PM)">
                Private Clinic - DHQ Gate ke samne (2:00 PM - 5:00 PM) [دونوں ڈاکٹرز]
              </option>
              <option value="DHQ Hospital Muzaffargarh (8:00 AM to 2:00 PM)">
                DHQ Hospital Muzaffargarh (8:00 AM - 2:00 PM)
              </option>
            </select>
          </div>

          {/* Patient Name & Phone */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">
                Patient Name / مریض کا نام *
              </label>
              <div className="relative">
                <User className="w-4 h-4 text-yellow-500 absolute left-3 top-3.5" />
                <input
                  type="text"
                  required
                  placeholder="e.g. Muhammad Ali"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  className="w-full bg-black text-white border border-yellow-500/30 rounded-xl p-3 pl-9 text-xs sm:text-sm focus:border-yellow-400 focus:outline-none"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">
                Phone / WhatsApp Number *
              </label>
              <div className="relative">
                <Phone className="w-4 h-4 text-yellow-500 absolute left-3 top-3.5" />
                <input
                  type="tel"
                  required
                  placeholder="e.g. 0300 1234567"
                  value={patientPhone}
                  onChange={(e) => setPatientPhone(e.target.value)}
                  className="w-full bg-black text-white border border-yellow-500/30 rounded-xl p-3 pl-9 text-xs sm:text-sm focus:border-yellow-400 focus:outline-none"
                />
              </div>
            </div>
          </div>

          {/* Preferred Date & Time */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">
                Preferred Date / تاریخ
              </label>
              <input
                type="date"
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full bg-black text-white border border-yellow-500/30 rounded-xl p-3 text-xs sm:text-sm focus:border-yellow-400 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-300 mb-1">
                Preferred Time / وقت
              </label>
              <select
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full bg-black text-white border border-yellow-500/30 rounded-xl p-3 text-xs sm:text-sm focus:border-yellow-400 focus:outline-none"
              >
                <option value="09:00 AM">09:00 AM (DHQ Hospital)</option>
                <option value="11:00 AM">11:00 AM (DHQ Hospital)</option>
                <option value="01:00 PM">01:00 PM (DHQ Hospital)</option>
                <option value="02:30 PM">02:30 PM (Private Clinic)</option>
                <option value="03:30 PM">03:30 PM (Private Clinic)</option>
                <option value="04:30 PM">04:30 PM (Private Clinic)</option>
              </select>
            </div>
          </div>

          {/* Additional Notes */}
          <div>
            <label className="block text-xs font-bold text-gray-300 mb-1">
              Brief Description of Symptoms / علامات (Optional)
            </label>
            <textarea
              rows={2}
              placeholder="e.g. Suffering from insomnia and sudden anxiety..."
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              className="w-full bg-black text-white border border-yellow-500/30 rounded-xl p-3 text-xs sm:text-sm focus:border-yellow-400 focus:outline-none font-urdu"
            ></textarea>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full bg-yellow-500 hover:bg-yellow-400 text-black font-extrabold text-sm sm:text-base py-3.5 px-6 rounded-xl transition-all shadow-lg hover:shadow-yellow-500/20 cursor-pointer flex items-center justify-center gap-2 mt-4"
          >
            <Send className="w-5 h-5" />
            Send Booking on WhatsApp (+92 309 4091930)
          </button>

          <p className="text-[11px] text-gray-400 text-center font-urdu">
            100٪ راز داری کی ضمانت۔ الشفاء برین ادارہ بائے ذہنی صحت
          </p>

        </form>

      </div>
    </div>
  );
};
