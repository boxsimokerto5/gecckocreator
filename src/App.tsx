import React, { useState } from 'react';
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
    <div className="min-h-screen bg-[#f8fafc] text-slate-900 font-['Plus_Jakarta_Sans',sans-serif]">
      {/* Navigation Bar */}
      <Navbar onOpenContact={scrollToContact} />

      {/* Main Content Sections */}
      <main id="main-content">
        {/* Hero Section with Interactive Mockup Showcase */}
        <Hero
          onExploreProjects={scrollToProjects}
          onOpenEstimator={scrollToEstimator}
        />

        {/* Featured Projects Showcase with Case Study Modals */}
        <ProjectsSection />

        {/* Core Services Offerings */}
        <ServicesSection onSelectService={handleSelectService} />

        {/* Interactive Cost & Timeline Estimator */}
        <CostEstimator />

        {/* 5-Step Clear Delivery Workflow */}
        <WorkflowSection />

        {/* Transparent Pricing Packages */}
        <PricingSection onSelectPlan={handleSelectPlan} />

        {/* Client Testimonials & Social Proof */}
        <TestimonialsSection />

        {/* Contact, Inquiries & FAQ */}
        <ContactSection selectedServiceOrPlan={selectedServiceOrPlan} />
      </main>

      {/* Studio Footer */}
      <Footer />
    </div>
  );
}
