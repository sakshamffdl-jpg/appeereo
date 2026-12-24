import React from 'react';
import { LandingNavbar } from '../components/landing/LandingNavbar.tsx';
import { LandingHero } from '../components/landing/LandingHero.tsx';
import { LandingAboutSection } from '../components/landing/LandingAboutSection.tsx';
import { LandingServicesSection } from '../components/landing/LandingServicesSection.tsx';
import { LandingReviewsSection } from '../components/landing/LandingReviewsSection.tsx';
import { InstagramSection } from '../components/InstagramSection.tsx';
import { LandingFaqSection } from '../components/landing/LandingFaqSection.tsx';
import { LandingContactSection } from '../components/landing/LandingContactSection.tsx';
import { FloatingInstagram } from '../components/FloatingInstagram.tsx';

interface LandingPageProps {
  onOpenEnquiry: (serviceName?: string) => void;
  onSelectServiceForContact: (serviceName: string) => void;
  preselectedService: string;
}

export const LandingPage: React.FC<LandingPageProps> = ({
  onOpenEnquiry,
  onSelectServiceForContact,
  preselectedService,
}) => {
  const handleHeroCategoryJump = () => {
    const el = document.getElementById('services');
    if (el) {
      const headerOffset = 84;
      const top = el.getBoundingClientRect().top + window.scrollY - headerOffset;
      window.scrollTo({ top: Math.max(0, top), behavior: 'smooth' });
    }
  };

  return (
    <>
      {/* 1. Minimalist Landing Page Header */}
      <LandingNavbar onOpenEnquiry={() => onOpenEnquiry()} />

      <main className="flex-1 pb-16 sm:pb-0">
        {/* 2. Exact Hero Section */}
        <LandingHero
          onOpenEnquiry={() => onOpenEnquiry()}
          onSelectCategory={handleHeroCategoryJump}
        />

        {/* 3. About Us Section */}
        <LandingAboutSection onOpenEnquiry={() => onOpenEnquiry()} />

        {/* 4. Our Services Section */}
        <LandingServicesSection onSelectService={onSelectServiceForContact} />

        {/* 5. Reviews / Testimonials Carousel */}
        <LandingReviewsSection />

        {/* 6. Instagram Feed ("Follow Our Creative Journey") */}
        <InstagramSection />

        {/* 7. FAQ Accordion Section */}
        <LandingFaqSection />

        {/* 8. Contact Us Section */}
        <LandingContactSection preselectedService={preselectedService} />
      </main>

      {/* Left-Side Floating Instagram Widget */}
      <FloatingInstagram />
    </>
  );
};
