/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AmbientCanvas } from './components/AmbientCanvas.tsx';
import { CustomCursor } from './components/CustomCursor.tsx';
import { Navbar } from './components/Navbar.tsx';
import { EnquiryModal } from './components/EnquiryModal.tsx';
import { ScrollToTop } from './components/ScrollToTop.tsx';
import { IntroSplash } from './components/IntroSplash.tsx';
import { MobileBottomBar } from './components/MobileBottomBar.tsx';
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';

// Single-Page Landing View
import { HomePage } from './pages/HomePage.tsx';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string>('');
  const hasAutoOpenedRef = useRef(false);

  // Automatically open the popup enquiry form once on website load (after IntroSplash finishes)
  useEffect(() => {
    if (hasAutoOpenedRef.current) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (!hasAutoOpenedRef.current) {
        hasAutoOpenedRef.current = true;
        setIsModalOpen(true);
      }
    }, 1100);

    return () => window.clearTimeout(timer);
  }, []);

  const handleOpenEnquiry = (serviceName?: string) => {
    hasAutoOpenedRef.current = true;
    if (serviceName) {
      setPreselectedService(serviceName);
    }
    setIsModalOpen(true);
  };

  const handleSelectServiceForContact = (serviceName: string) => {
    setPreselectedService(serviceName);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      const headerOffset = 84;
      const top = contactElem.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
      window.history.replaceState(null, '', '#contact');
    }
  };

  const landingElement = (
    <HomePage
      onOpenEnquiry={handleOpenEnquiry}
      onSelectServiceForContact={handleSelectServiceForContact}
      preselectedService={preselectedService}
    />
  );

  return (
    <BrowserRouter>
      <ScrollToTop />
      <IntroSplash />

      <div className="relative min-h-screen overflow-x-clip bg-[#F6F8FB] text-[#10151D] font-['DM_Sans'] antialiased selection:bg-[#0870D5] selection:text-white flex flex-col justify-between">
        {/* Interactive Ambient Particle Network */}
        <AmbientCanvas />

        {/* Smooth Follower Cursor with Spark Particles on Desktop */}
        <CustomCursor />

        {/* 1. Sticky Single-Page Header / Navigation */}
        <Navbar onOpenEnquiry={() => handleOpenEnquiry()} />

        {/* Single-Page Landing Content */}
        <main className="flex-1 pb-16 sm:pb-0">
          <Routes>
            <Route path="/" element={landingElement} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Global Lead Enquiry Modal */}
        <EnquiryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          preselectedService={preselectedService}
        />

        {/* Mobile Quick Action Bar */}
        <MobileBottomBar onOpenEnquiry={() => handleOpenEnquiry()} />

        {/* Right-Side Floating WhatsApp Action */}
        <FloatingWhatsApp />
      </div>
    </BrowserRouter>
  );
}
