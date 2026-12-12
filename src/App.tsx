import React, { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesSection } from './components/ServicesSection';
import { CostEstimator } from './components/CostEstimator';
import { WorkflowSection } from './components/WorkflowSection';
import { PricingSection } from './components/PricingSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { MobileBottomNav } from './components/MobileBottomNav';

export default function App() {
  const [selectedServiceOrPlan, setSelectedServiceOrPlan] = useState<string>('');

  const scrollToProjects = () => {
    const el = document.getElementById('proyek');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToEstimator = () => {
    const el = document.getElementById('kalkulator');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    const el = document.getElementById('kontak');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const handleSelectService = (title: string) => {
    setSelectedServiceOrPlan(title);
  };

  const handleSelectPlan = (planName: string) => {
    setSelectedServiceOrPlan(`Paket ${planName}`);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#FBF7F2] text-[#2C1A11] font-['Plus_Jakarta_Sans',sans-serif] pb-16 lg:pb-0">
        <Navbar onOpenContact={scrollToContact} />

        <main id="main-content">
          <Hero
            onExploreProjects={scrollToProjects}
            onOpenEstimator={scrollToEstimator}
          />

          <ServicesSection onSelectService={handleSelectService} />

          <ProjectsSection />

          <CostEstimator />

          <WorkflowSection />

          <PricingSection onSelectPlan={handleSelectPlan} />

          <TestimonialsSection />

          <ContactSection selectedServiceOrPlan={selectedServiceOrPlan} />
        </main>

        <Footer />
        <MobileBottomNav />
      </div>
    </MotionConfig>
  );
}
