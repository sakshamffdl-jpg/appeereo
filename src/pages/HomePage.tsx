import React from 'react';
import { Hero } from '../components/Hero.tsx';
import { AboutSection } from '../components/AboutSection.tsx';
import { ServicesSection } from '../components/ServicesSection.tsx';
import { ReviewsSection } from '../components/ReviewsSection.tsx';
import { InstagramSection } from '../components/InstagramSection.tsx';
import { FaqSection } from '../components/FaqSection.tsx';
import { ContactSection } from '../components/ContactSection.tsx';
import { FloatingInstagram } from '../components/FloatingInstagram.tsx';

interface HomePageProps {
  onOpenEnquiry: (serviceName?: string) => void;
  onSelectServiceForContact: (serviceName: string) => void;
  preselectedService: string;
}

export const HomePage: React.FC<HomePageProps> = ({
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
      {/* 2. Exact Hero Section */}
      <Hero
        onOpenEnquiry={() => onOpenEnquiry()}
        onSelectCategory={handleHeroCategoryJump}
      />

      {/* 3. About Us Section */}
      <AboutSection onOpenEnquiry={() => onOpenEnquiry()} />

      {/* 4. Our Services Section */}
      <ServicesSection onSelectService={onSelectServiceForContact} />

      {/* 5. Reviews / Testimonials Carousel */}
      <ReviewsSection />

      {/* 6. Instagram Feed ("Follow Our Creative Journey") */}
      <InstagramSection />

      {/* 7. FAQ Accordion Section */}
      <FaqSection />

      {/* 8. Contact Us Section */}
      <ContactSection preselectedService={preselectedService} />

      {/* Left-Side Floating Instagram Widget */}
      <FloatingInstagram />
    </>
  );
};
