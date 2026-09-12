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
  Sparkles 
} from 'lucide-react';
import { SERVICES, STUDIO_INFO } from '../data/portfolioData';
import { Service } from '../types';

interface ServicesSectionProps {
  onSelectService: (serviceTitle: string) => void;
}

export const ServicesSection: React.FC<ServicesSectionProps> = ({ onSelectService }) => {
  const getIcon = (name: string) => {
    switch (name) {
      case 'Globe':
        return <Globe className="w-6 h-6 text-emerald-400" />;
      case 'LayoutDashboard':
        return <LayoutDashboard className="w-6 h-6 text-teal-400" />;
      case 'ShoppingCart':
        return <ShoppingCart className="w-6 h-6 text-amber-400" />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-cyan-400" />;
      case 'Palette':
        return <Palette className="w-6 h-6 text-indigo-400" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-emerald-400" />;
      default:
        return <Globe className="w-6 h-6 text-emerald-400" />;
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
    <section id="layanan" className="py-20 lg:py-28 relative bg-[#090d16] border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-3 border border-emerald-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Spesialisasi & Kapabilitas</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
            Layanan Pengembangan Digital Geccko Creator
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-3 leading-relaxed">
            Dari landing page minimalis berdaya konversi tinggi hingga platform sistem aplikasi yang rumit, kami menyediakan solusi terintegrasi dari tahap ide hingga deployment.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative ${
                service.popular
                  ? 'bg-gradient-to-b from-slate-900/90 to-slate-950 border border-emerald-500/40 shadow-xl shadow-emerald-950/20'
                  : 'bg-slate-900/50 hover:bg-slate-900/80 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 right-6 px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase bg-gradient-to-r from-emerald-400 to-teal-400 text-black shadow-md">
                  Paling Banyak Dipilih
                </div>
              )}

              <div>
                {/* Icon & Title */}
                <div className="w-12 h-12 rounded-xl bg-slate-800/80 border border-slate-700/80 flex items-center justify-center mb-5">
                  {getIcon(service.iconName)}
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-white font-['Space_Grotesk'] mb-1">
                  {service.title}
                </h3>
                <div className="text-xs text-emerald-400/90 font-medium mb-3">
                  {service.subtitle}
                </div>

                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features List */}
                <div className="space-y-2.5 mb-6">
                  <div className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider">
                    Yang Anda Dapatkan:
                  </div>
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-300">
                      <Check className="w-3.5 h-3.5 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-slate-800/80 mt-auto">
                {/* Metadata Meta */}
                <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-400">
                    <Clock className="w-3.5 h-3.5 text-teal-400" />
                    <span>{service.estimatedDays}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-300 justify-end font-semibold">
                    <Tag className="w-3.5 h-3.5 text-emerald-400" />
                    <span>Mulai {service.startingPrice}</span>
                  </div>
                </div>

                {/* Action CTA */}
                <button
                  id={`btn-inquire-${service.id}`}
                  onClick={() => handleInquireService(service)}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                    service.popular
                      ? 'bg-emerald-500 hover:bg-emerald-400 text-black shadow-sm shadow-emerald-500/20'
                      : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                  }`}
                >
                  <span>Konsultasikan Layanan Ini</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
