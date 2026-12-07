/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AmbientCanvas } from './components/AmbientCanvas.tsx';
import { CustomCursor } from './components/CustomCursor.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { EnquiryModal } from './components/EnquiryModal.tsx';
import { ScrollToTop } from './components/ScrollToTop.tsx';
import { IntroSplash } from './components/IntroSplash.tsx';
import { MobileBottomBar } from './components/MobileBottomBar.tsx';
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';

// Page Views
import { HomePage } from './pages/HomePage.tsx';
import { ServicesIndexPage } from './pages/ServicesIndexPage.tsx';
import { ServiceDetailPage } from './pages/ServiceDetailPage.tsx';
import { AboutPage } from './pages/AboutPage.tsx';
import { WorkPage } from './pages/WorkPage.tsx';
import { InsightsPage } from './pages/InsightsPage.tsx';
import { ContactPage } from './pages/ContactPage.tsx';

export default function App() {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string>('');

  const handleOpenEnquiry = (serviceName?: string) => {
    if (serviceName) {
      setPreselectedService(serviceName);
    }
    setIsModalOpen(true);
  };

  const handleSelectServiceForContact = (serviceName: string) => {
    setPreselectedService(serviceName);
    const contactElem = document.getElementById('contact');
    if (contactElem) {
      contactElem.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <BrowserRouter>
      {/* Scroll restoration helper on route transition */}
      <ScrollToTop />

      {/* Website starting splash animation (0.5 sec) */}
      <IntroSplash />

      <div className="relative min-h-screen overflow-x-clip bg-[#F6F8FB] text-[#10151D] font-['DM_Sans'] antialiased selection:bg-[#0870D5] selection:text-white flex flex-col justify-between">
        {/* Interactive Ambient Particle Network */}
        <AmbientCanvas />

        {/* Smooth Follower Cursor with Spark Particles on Desktop */}
        <CustomCursor />

        {/* Sticky Glassmorphism Navigation Bar */}
        <Navbar onOpenEnquiry={() => handleOpenEnquiry()} />

        {/* Multi-Page Routes */}
        <main className="flex-1">
          <Routes>
            {/* Preserved Home Page */}
            <Route
              path="/"
              element={
                <HomePage
                  onOpenEnquiry={handleOpenEnquiry}
                  onSelectServiceForContact={handleSelectServiceForContact}
                  preselectedService={preselectedService}
                />
              }
            />

            {/* Dedicated All Services Directory Page */}
            <Route
              path="/services"
              element={<ServicesIndexPage onOpenEnquiry={handleOpenEnquiry} />}
            />

            {/* Dedicated Dynamic Individual Service Pages */}
            <Route
              path="/services/:slug"
              element={<ServiceDetailPage onOpenEnquiry={handleOpenEnquiry} />}
            />

            {/* Dedicated About Us Page */}
            <Route
              path="/about"
              element={<AboutPage onOpenEnquiry={handleOpenEnquiry} />}
            />

            {/* Dedicated Case Studies & Portfolio Page */}
            <Route
              path="/work"
              element={<WorkPage onOpenEnquiry={handleOpenEnquiry} />}
            />

            {/* Dedicated Insights & Strategy Playbooks Page */}
            <Route path="/insights" element={<InsightsPage />} />

            {/* Dedicated Contact & Free Growth Audit Page */}
            <Route path="/contact" element={<ContactPage />} />

            {/* Catch-all Fallback */}
            <Route path="*" element={<Navigate to="/" replace />} />
          </Routes>
        </main>

        {/* Site Footer */}
        <div className="pb-16 sm:pb-0">
          <Footer />
        </div>

        {/* Hero & Global Lead Enquiry Modal */}
        <EnquiryModal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          preselectedService={preselectedService}
        />

        {/* Ergonomic Mobile Action Dock (Mobile) */}
        <MobileBottomBar onOpenEnquiry={() => handleOpenEnquiry()} />

        {/* Floating WhatsApp Quick Action Button (Desktop) */}
        <FloatingWhatsApp />
      </div>
    </BrowserRouter>
  );
}
