import React, { useState } from 'react';
import { Hero } from '../components/Hero.tsx';
import { ServicesSection } from '../components/ServicesSection.tsx';
import { AboutSection } from '../components/AboutSection.tsx';
import { ProcessSection } from '../components/ProcessSection.tsx';
import { ReviewsSection } from '../components/ReviewsSection.tsx';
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
  const [activeServiceCategory, setActiveServiceCategory] = useState<'all' | 'search' | 'creative' | 'web'>('all');

  return (
    <>
      {/* Home Page Hero with Interactive Responsive Orbital Graphic */}
      <Hero
        onOpenEnquiry={() => onOpenEnquiry()}
        onSelectCategory={setActiveServiceCategory}
      />

      {/* Services Section with visual images and categories */}
      <ServicesSection
        onSelectService={onSelectServiceForContact}
        selectedCategory={activeServiceCategory}
        onCategoryChange={setActiveServiceCategory}
      />

      {/* About Section with storytelling narrative */}
      <AboutSection onOpenEnquiry={() => onOpenEnquiry()} />

      {/* Process Section with 4-step workflow */}
      <ProcessSection />

      {/* Client Reviews Section */}
      <ReviewsSection />

      {/* FAQ Section */}
      <FaqSection />

      {/* Contact Section synced to Google Sheets and WhatsApp */}
      <ContactSection preselectedService={preselectedService} />

      {/* Left-Side Floating Instagram Widget */}
      <FloatingInstagram />
    </>
  );
};
