/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef, Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { AmbientCanvas } from './components/AmbientCanvas.tsx';
import { CustomCursor } from './components/CustomCursor.tsx';
import { Navbar } from './components/Navbar.tsx';
import { Footer } from './components/Footer.tsx';
import { EnquiryModal } from './components/EnquiryModal.tsx';
import { ScrollToTop } from './components/ScrollToTop.tsx';
import { IntroSplash } from './components/IntroSplash.tsx';
import { MobileBottomBar } from './components/MobileBottomBar.tsx';
import { FloatingWhatsApp } from './components/FloatingWhatsApp.tsx';
import { FloatingInstagram } from './components/FloatingInstagram.tsx';
import { ScrollProgressBar } from './components/ScrollProgressBar.tsx';

// Main Website Page Views (HomePage eager; secondary routes code-split for fast mobile load)
import { HomePage } from './pages/HomePage.tsx';
const ServicesIndexPage = lazy(() =>
  import('./pages/ServicesIndexPage.tsx').then((m) => ({ default: m.ServicesIndexPage }))
);
const ServiceDetailPage = lazy(() =>
  import('./pages/ServiceDetailPage.tsx').then((m) => ({ default: m.ServiceDetailPage }))
);
const AboutPage = lazy(() =>
  import('./pages/AboutPage.tsx').then((m) => ({ default: m.AboutPage }))
);
const WorkPage = lazy(() =>
  import('./pages/WorkPage.tsx').then((m) => ({ default: m.WorkPage }))
);
const InsightsPage = lazy(() =>
  import('./pages/InsightsPage.tsx').then((m) => ({ default: m.InsightsPage }))
);
const ContactPage = lazy(() =>
  import('./pages/ContactPage.tsx').then((m) => ({ default: m.ContactPage }))
);
const PrivacyPolicyPage = lazy(() =>
  import('./pages/PrivacyPolicyPage.tsx').then((m) => ({ default: m.PrivacyPolicyPage }))
);
const TermsPage = lazy(() =>
  import('./pages/TermsPage.tsx').then((m) => ({ default: m.TermsPage }))
);

// Dedicated Standalone Landing Page
const LandingPage = lazy(() =>
  import('./pages/LandingPage.tsx').then((m) => ({ default: m.LandingPage }))
);

const AppContent: React.FC = () => {
  const location = useLocation();
  const isLandingPage = location.pathname === '/landing-page';

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [preselectedService, setPreselectedService] = useState<string>('');
  const hasAutoOpenedRef = useRef(false);

  // Auto-open popup enquiry form once on the main website (never on /landing-page or /contact)
  useEffect(() => {
    if (isLandingPage || location.pathname === '/contact' || hasAutoOpenedRef.current) {
      return;
    }

    const timer = window.setTimeout(() => {
      if (!hasAutoOpenedRef.current) {
        hasAutoOpenedRef.current = true;
        setIsModalOpen(true);
      }
    }, 1100);

    return () => window.clearTimeout(timer);
  }, [isLandingPage, location.pathname]);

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
    }
  };

  return (
    <>
      {/* Scroll restoration helper on route transition */}
      <ScrollToTop />

      {/* Website starting splash animation (0.5 sec) */}
      <IntroSplash />

      {/* Top Scroll Progress Line (moves forward on scroll down, backward on scroll up) */}
      <ScrollProgressBar />

      <div className="relative min-h-screen overflow-x-clip bg-[#F6F8FB] text-[#10151D] font-['DM_Sans'] antialiased selection:bg-[#DC2626] selection:text-white flex flex-col justify-between">
        {/* Interactive Ambient Particle Network */}
        <AmbientCanvas />

        {/* Smooth Follower Cursor with Spark Particles on Desktop */}
        <CustomCursor />

        {isLandingPage ? (
          /* Standalone Landing Page (/landing-page) — Own Header, No Footer */
          <Suspense fallback={<div className="min-h-screen bg-[#10151D]" />}>
            <LandingPage
              onOpenEnquiry={handleOpenEnquiry}
              onSelectServiceForContact={handleSelectServiceForContact}
              preselectedService={preselectedService}
            />
          </Suspense>
        ) : (
          /* Main Website (appeereo.com / and all subpages) */
          <>
            {/* Main Website Sticky Glassmorphism Navigation Bar */}
            <Navbar onOpenEnquiry={() => handleOpenEnquiry()} />

            {/* Multi-Page Routes */}
            <main className="flex-1">
              <Suspense fallback={<div className="min-h-screen bg-[#F6F8FB]" />}>
                <Routes>
                {/* Main Website Home Page */}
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

                {/* Dedicated Privacy Policy Page */}
                <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />

                {/* Dedicated Terms & Conditions Page */}
                <Route path="/terms-and-conditions" element={<TermsPage />} />

                {/* Catch-all Fallback */}
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
              </Suspense>
            </main>

            {/* Main Website Footer */}
            <div className="pb-16 sm:pb-0">
              <Footer />
            </div>
          </>
        )}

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

        {/* Left-Side Floating Instagram Widget (All Pages) */}
        <FloatingInstagram />
      </div>
    </>
  );
};

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
