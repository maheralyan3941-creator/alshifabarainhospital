import React, { useEffect, useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSection } from './components/HeroSection';
import { MediaSection } from './components/MediaSection';
import { ServicesSection } from './components/ServicesSection';
import { BlogSection } from './components/BlogSection';
import { ContactSection } from './components/ContactSection';
import { AppointmentModal } from './components/AppointmentModal';
import { BackgroundVoicePlayer } from './components/BackgroundVoicePlayer';
import { AdminPanel } from './components/AdminPanel';
import { ErrorBoundary } from './components/ErrorBoundary';

function checkIsAdminRoute(): boolean {
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  const hash = window.location.hash.replace(/\/+$/, '').toLowerCase();
  return path === '/admin' || path.endsWith('/admin') || hash === '#/admin' || hash === '#admin';
}

export default function App() {
  const [isAdmin, setIsAdmin] = useState<boolean>(() => checkIsAdminRoute());
  const [appointmentModalOpen, setAppointmentModalOpen] = useState(false);
  const [selectedDoctorForBooking, setSelectedDoctorForBooking] = useState<string | undefined>(undefined);
  const [selectedServiceForBooking, setSelectedServiceForBooking] = useState<string | undefined>(undefined);

  useEffect(() => {
    const syncRoute = () => setIsAdmin(checkIsAdminRoute());
    window.addEventListener('popstate', syncRoute);
    window.addEventListener('hashchange', syncRoute);
    return () => {
      window.removeEventListener('popstate', syncRoute);
      window.removeEventListener('hashchange', syncRoute);
    };
  }, []);

  const handleOpenAppointment = (doctorName?: string, serviceName?: string) => {
    setSelectedDoctorForBooking(doctorName);
    setSelectedServiceForBooking(serviceName);
    setAppointmentModalOpen(true);
  };

  const handleCloseAppointment = () => {
    setAppointmentModalOpen(false);
    setSelectedDoctorForBooking(undefined);
    setSelectedServiceForBooking(undefined);
  };

  // Hidden /admin route (no link or button exposed in public UI, opens directly without password)
  if (isAdmin) {
    return (
      <ErrorBoundary>
        <AdminPanel />
      </ErrorBoundary>
    );
  }

  return (
    <ErrorBoundary>
      <div className="min-w-[360px] max-w-[1440px] mx-auto min-h-screen bg-black text-white selection:bg-yellow-500 selection:text-black overflow-x-hidden font-sans">
        
        {/* STICKY NAVBAR */}
        <Navbar onOpenAppointment={handleOpenAppointment} />

        {/* 1. HERO & 4 DOCTORS (English only, no per-card WhatsApp button) */}
        <HeroSection />

        {/* 2. DOCTOR CHANNELS & VIDEOS (English only, auto-hidden if none published yet) */}
        <MediaSection />

        {/* 3. CONDITIONS WE TREAT — 24 conditions kept in English & Urdu */}
        <ServicesSection />

        {/* 4. MENTAL HEALTH BLOG (English only) */}
        <BlogSection />

        {/* 5. CONTACT & LOCATIONS + Single WhatsApp button at the end */}
        <ContactSection onOpenAppointment={handleOpenAppointment} />

        {/* APPOINTMENT MODAL POPUP */}
        <AppointmentModal
          isOpen={appointmentModalOpen}
          onClose={handleCloseAppointment}
          initialDoctor={selectedDoctorForBooking}
          initialService={selectedServiceForBooking}
        />

        {/* BACKGROUND WELCOME VOICE PLAYER - AUTOMATIC INVISIBLE */}
        <BackgroundVoicePlayer />

      </div>
    </ErrorBoundary>
  );
}
