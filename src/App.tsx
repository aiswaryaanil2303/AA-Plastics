import { useState } from 'react';
import { AboutSection } from './components/AboutSection';
import { BottleLineup } from './components/BottleLineup';
import { ContactSection } from './components/ContactSection';
import { FloatingContactButtons } from './components/FloatingContactButtons';
import { Footer } from './components/Footer';
import { GallerySection } from './components/GallerySection';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';

export default function App() {
  const [bottleCategory, setBottleCategory] = useState<'all' | 'pet' | 'hdpe' | 'jar'>('all');
  const [inquiryTopic, setInquiryTopic] = useState<string>('');

  return (
    <div className="min-h-screen flex flex-col bg-pgp-bg text-pgp-ink">
      <Header />

      <main id="top" className="flex-1">
        <Hero />
        <AboutSection />
        <ServicesSection onSelectTopic={setInquiryTopic} />
        <BottleLineup
          activeCategory={bottleCategory}
          onCategoryChange={setBottleCategory}
          onRequestSample={setInquiryTopic}
        />
        <GallerySection />
        <TestimonialsSection />
        <ContactSection
          selectedTopic={inquiryTopic}
          onClearTopic={() => setInquiryTopic('')}
        />
      </main>

      <Footer />
      <FloatingContactButtons />
    </div>
  );
}
