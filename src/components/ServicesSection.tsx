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
        return <Globe className="w-6 h-6 text-emerald-600" />;
      case 'LayoutDashboard':
        return <LayoutDashboard className="w-6 h-6 text-teal-600" />;
      case 'ShoppingCart':
        return <ShoppingCart className="w-6 h-6 text-amber-600" />;
      case 'Smartphone':
        return <Smartphone className="w-6 h-6 text-cyan-600" />;
      case 'Palette':
        return <Palette className="w-6 h-6 text-indigo-600" />;
      case 'ShieldCheck':
        return <ShieldCheck className="w-6 h-6 text-emerald-600" />;
      default:
        return <Globe className="w-6 h-6 text-emerald-600" />;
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
    <section id="layanan" className="py-20 lg:py-28 relative bg-slate-50/80 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold mb-3 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Spesialisasi & Kapabilitas</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Space_Grotesk']">
            Layanan Pengembangan Digital Geccko Creator
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-3 leading-relaxed">
            Dari landing page minimalis berdaya konversi tinggi hingga platform sistem aplikasi yang rumit, kami menyediakan solusi terintegrasi dari tahap ide hingga deployment.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {SERVICES.map((service) => (
            <div
              key={service.id}
              id={`service-card-${service.id}`}
              className={`rounded-2xl p-6 sm:p-7 flex flex-col justify-between transition-all duration-300 relative bg-white border ${
                service.popular
                  ? 'border-emerald-300/90 shadow-md shadow-emerald-500/10'
                  : 'border-slate-200/80 hover:border-slate-300 shadow-xs hover:shadow-md'
              }`}
            >
              {service.popular && (
                <div className="absolute -top-3 right-6 px-3 py-0.5 rounded-full text-[10px] font-bold tracking-wide uppercase bg-emerald-600 text-white shadow-xs">
                  Paling Banyak Dipilih
                </div>
              )}

              <div>
                {/* Icon & Title */}
                <div className="w-12 h-12 rounded-xl bg-slate-50 border border-slate-200 flex items-center justify-center mb-5">
                  {getIcon(service.iconName)}
                </div>

                <h3 className="text-lg sm:text-xl font-bold text-slate-900 font-['Space_Grotesk'] mb-1">
                  {service.title}
                </h3>
                <div className="text-xs text-emerald-700 font-medium mb-3">
                  {service.subtitle}
                </div>

                <p className="text-xs sm:text-sm text-slate-600 leading-relaxed mb-6">
                  {service.description}
                </p>

                {/* Features List */}
                <div className="space-y-2.5 mb-6">
                  <div className="text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                    Yang Anda Dapatkan:
                  </div>
                  {service.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2 text-xs text-slate-700">
                      <Check className="w-3.5 h-3.5 text-emerald-600 shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-5 border-t border-slate-100 mt-auto">
                {/* Metadata Meta */}
                <div className="grid grid-cols-2 gap-2 mb-4 text-xs">
                  <div className="flex items-center gap-1.5 text-slate-500">
                    <Clock className="w-3.5 h-3.5 text-teal-600" />
                    <span>{service.estimatedDays}</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-slate-800 justify-end font-semibold">
                    <Tag className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Mulai {service.startingPrice}</span>
                  </div>
                </div>

                {/* Action CTA */}
                <button
                  id={`btn-inquire-${service.id}`}
                  onClick={() => handleInquireService(service)}
                  className={`w-full py-2.5 px-4 rounded-xl text-xs font-semibold flex items-center justify-center gap-2 transition-all ${
                    service.popular
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-xs'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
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
