import Header from '@/components/Header';
import HeroSection from '@/components/HeroSection';
import AboutSection from '@/components/AboutSection';
import ServicesSection from '@/components/ServicesSection';
import CtaSection from '@/components/CtaSection';
import AiProTipsSection from '@/components/AiProTipsSection';
import TestimonialsSection from '@/components/TestimonialsSection';
import ContactSection from '@/components/ContactSection';

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background">
      <Header />
      <main className="flex-grow">
        <HeroSection />
        <AboutSection />
        <ServicesSection />
        <CtaSection />
        <AiProTipsSection />
        <TestimonialsSection />
        <ContactSection />
      </main>
    </div>
  );
}
