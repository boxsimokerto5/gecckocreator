import React from 'react';
import {
  Globe,
  LayoutDashboard,
  ShoppingCart,
  Smartphone,
  Palette,
  ShieldCheck,
  Check,
  ArrowRight,
  Clock,
  Tag,
} from 'lucide-react';
import { motion } from 'motion/react';
import { SERVICES } from '../data/portfolioData';
import { Service } from '../types';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const getIcon = (name: string) => {
    const iconClass = 'w-5 h-5 text-[#8B4E24]';
    switch (name) {
      case 'Globe':
        return <Globe className={iconClass} />;
      case 'LayoutDashboard':
        return <LayoutDashboard className={iconClass} />;
      case 'ShoppingCart':
        return <ShoppingCart className={iconClass} />;
      case 'Smartphone':
        return <Smartphone className={iconClass} />;
      case 'Palette':
        return <Palette className={iconClass} />;
      case 'ShieldCheck':
        return <ShieldCheck className={iconClass} />;
      default:
        return <Globe className={iconClass} />;
    }
  };

  const handleInquireService = (service: Service) => {
    onSelectService(service.title);
    const contactEl = document.getElementById('kontak');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="layanan" className="py-16 lg:py-28 relative bg-[#F3E9DC] border-y border-[#E4D3C0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="max-w-3xl mx-auto text-center mb-10 lg:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#8B4E24] mb-2">
            Spesialisasi &amp; Kapabilitas
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2C1A11] tracking-tight font-['Outfit'] text-balance">
            Layanan Pengembangan Digital Geccko Creator
          </h2>
          <p className="text-sm sm:text-base text-[#5C4030] mt-2.5 leading-relaxed">
            Dari landing page minimalis berdaya konversi tinggi hingga platform sistem aplikasi yang rumit, kami menyediakan solusi terintegrasi dari tahap perencanaan hingga peluncuran.
          </p>
          <p className="md:hidden text-xs font-medium text-[#8B4E24] mt-3">
            Geser kartu ke samping untuk melihat semua layanan
          </p>
        </div>

        {/* Mobile Horizontal Swipe Carousel -> Desktop Multi-Column Grid */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0">
          {SERVICES.map((service, index) => (
            <motion.div
              key={service.id}
              id={`service-card-${service.id}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -3 }}
              className={`w-[84vw] sm:w-[340px] md:w-auto shrink-0 snap-center rounded-3xl p-6 sm:p-7 flex flex-col justify-between transition-colors duration-200 bg-[#FFFDF9] border ${
                service.popular
                  ? 'border-[#8B4E24]/60 shadow-sm'
                  : 'border-[#E4D3C0] hover:border-[#C8A689]'
              }`}
            >
              <div>
                <div className="flex items-center justify-between mb-5">
                  <div className="w-11 h-11 rounded-2xl bg-[#F7F0E6] border border-[#E4D3C0] flex items-center justify-center">
                    {getIcon(service.iconName)}
                  </div>
                  <div className="flex items-center gap-2 text-xs text-[#8A6A56]">
                    {service.popular && (
                      <>
                        <span className="font-semibold text-[#8B4E24]">Paling Diminati</span>
                        <span aria-hidden="true">·</span>
                      </>
                    )}
                    <span className="font-mono tabular-nums font-semibold">
                      {String(index + 1).padStart(2, '0')}
                    </span>
                  </div>
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-[#2C1A11] font-['Outfit'] mb-1">
                  {service.title}
                </h3>
                <div className="text-xs text-[#8B4E24] font-medium mb-3">
                  {service.subtitle}
                </div>

                <p className="text-xs sm:text-sm text-[#5C4030] leading-relaxed mb-5">
                  {service.description}
                </p>

                <div className="space-y-2 mb-6">
                  <div className="text-xs font-semibold text-[#8A6A56]">
                    Cakupan Layanan:
                  </div>
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-[#5C4030]">
                      <Check className="w-3.5 h-3.5 text-[#3E6B38] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-[#EFE3D4] mt-auto">
                <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
                  <div className="flex items-center gap-1.5 text-[#8A6A56]">
                    <Clock className="w-3.5 h-3.5 text-[#8B4E24] shrink-0" />
                    <span className="tabular-nums">{service.estimatedDays}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[#2C1A11] justify-end font-semibold">
                    <Tag className="w-3.5 h-3.5 text-[#8B4E24] shrink-0" />
                    <span className="tabular-nums">Mulai {service.startingPrice}</span>
                  </div>
                </div>

                <motion.button
                  id={`btn-inquire-${service.id}`}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => handleInquireService(service)}
                  className={`w-full min-h-[44px] px-4 rounded-2xl text-xs font-semibold flex items-center justify-center gap-2 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    service.popular
                      ? 'bg-[#8B4E24] hover:bg-[#733E1A] text-[#FFFDF9]'
                      : 'bg-[#F3E9DC] hover:bg-[#E7D3BC] text-[#2C1A11]'
                  }`}
                >
                  <span>Konsultasikan Layanan Ini</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </motion.button>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
