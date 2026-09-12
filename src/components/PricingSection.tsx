import React from 'react';
import { 
  Check, 
  X, 
  Sparkles, 
  ArrowRight, 
  Clock, 
  ShieldCheck, 
  MessageCircle 
} from 'lucide-react';
import { PRICING_PLANS, STUDIO_INFO } from '../data/portfolioData';
import { PricingPlan } from '../types';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  const handleSelect = (plan: PricingPlan) => {
    onSelectPlan(plan.name);
    const contactEl = document.getElementById('kontak');
    if (contactEl) {
      contactEl.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleWhatsAppPlan = (plan: PricingPlan) => {
    const msg = encodeURIComponent(
      `Halo Geccko Creator, saya tertarik dengan paket "${plan.name}" (${plan.price}). Mohon info jadwal dan langkah awalnya.`
    );
    window.open(`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${msg}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="paket" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-3 border border-emerald-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Pilihan Paket Investasi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
            Paket Pembuatan Website & Aplikasi
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2">
            Investasi transparan dengan hasil nyata. Sudah mencakup lisensi domain, hosting tahun pertama, dan pendampingan teknis resmi dari Geccko Creator.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              id={`pricing-card-${plan.id}`}
              className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between relative transition-all duration-300 ${
                plan.isPopular
                  ? 'bg-gradient-to-b from-slate-900 via-[#0c121f] to-[#070b13] border-2 border-emerald-500/50 shadow-2xl shadow-emerald-950/30 lg:-translate-y-2'
                  : 'bg-slate-900/50 border border-slate-800 hover:border-slate-700'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-[11px] font-bold tracking-wider uppercase bg-gradient-to-r from-emerald-400 to-teal-400 text-black shadow-md flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Paling Direkomendasikan</span>
                </div>
              )}

              <div>
                {/* Plan Header */}
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">
                    {plan.name}
                  </h3>
                  <span className="text-[11px] text-teal-400 bg-teal-500/10 px-2 py-0.5 rounded font-mono">
                    {plan.deliveryTime}
                  </span>
                </div>

                <p className="text-xs text-slate-400 mb-6">
                  {plan.tagline}
                </p>

                {/* Price Display */}
                <div className="mb-6 p-4 rounded-xl bg-slate-950/60 border border-slate-800/80">
                  <div className="text-2xl sm:text-3xl font-extrabold text-white font-['Space_Grotesk'] text-emerald-400">
                    {plan.price}
                  </div>
                  <div className="text-[11px] text-slate-400 mt-1">
                    {plan.priceNote}
                  </div>
                </div>

                <div className="text-xs font-semibold text-slate-300 mb-3 uppercase tracking-wider">
                  Cakupan & Keuntungan:
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  {plan.features.map((feat, idx) => (
                    <div key={idx} className="flex items-start gap-2.5 text-xs">
                      {feat.included ? (
                        <div className="w-4 h-4 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0 mt-0.5">
                          <Check className="w-3 h-3 stroke-[3]" />
                        </div>
                      ) : (
                        <div className="w-4 h-4 rounded-full bg-slate-800 text-slate-500 flex items-center justify-center shrink-0 mt-0.5">
                          <X className="w-3 h-3" />
                        </div>
                      )}
                      <span className={feat.included ? 'text-slate-200' : 'text-slate-500 line-through'}>
                        {feat.name}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Card Bottom / CTA */}
              <div className="pt-6 border-t border-slate-800/80 mt-auto space-y-2.5">
                <div className="text-[11px] text-slate-400 text-center mb-2 italic">
                  {plan.bestFor}
                </div>

                <button
                  id={`btn-select-plan-${plan.id}`}
                  onClick={() => handleSelect(plan)}
                  className={`w-full py-3 px-4 rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all ${
                    plan.isPopular
                      ? 'bg-gradient-to-r from-emerald-400 to-teal-400 text-black hover:from-emerald-300 hover:to-teal-300 shadow-md shadow-emerald-500/20'
                      : 'bg-slate-800 hover:bg-slate-700 text-white border border-slate-700'
                  }`}
                >
                  <span>Pilih Paket {plan.name}</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>

                <button
                  id={`btn-wa-plan-${plan.id}`}
                  onClick={() => handleWhatsAppPlan(plan)}
                  className="w-full py-2 px-3 rounded-lg text-xs font-semibold text-slate-300 hover:text-emerald-400 flex items-center justify-center gap-1.5 transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Tanya Detail via WhatsApp</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
