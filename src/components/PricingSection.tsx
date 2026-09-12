import React from 'react';
import { 
  Sparkles, 
  Check, 
  X,
  ArrowRight, 
  Clock, 
  Zap 
} from 'lucide-react';
import { PRICING_PLANS } from '../data/portfolioData';

interface PricingSectionProps {
  onSelectPlan: (planName: string) => void;
}

export const PricingSection: React.FC<PricingSectionProps> = ({ onSelectPlan }) => {
  const handleSelectPlan = (name: string) => {
    onSelectPlan(name);
    const el = document.getElementById('kontak');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="paket" className="py-20 lg:py-28 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold mb-3 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Transparan Tanpa Biaya Tersembunyi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Space_Grotesk']">
            Paket Investasi Website & Aplikasi
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Pilih paket yang paling relevan dengan fase bisnis Anda saat ini. Kami juga melayani penyesuaian kustom sesuai kebutuhan spesifik.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-stretch">
          {PRICING_PLANS.map((plan) => (
            <div
              key={plan.id}
              id={`pricing-card-${plan.id}`}
              className={`rounded-2xl p-7 sm:p-8 flex flex-col justify-between transition-all duration-300 relative bg-white border ${
                plan.isPopular
                  ? 'border-2 border-emerald-400 shadow-xl shadow-slate-200/50'
                  : 'border-slate-200/90 hover:border-slate-300 shadow-xs'
              }`}
            >
              {plan.isPopular && (
                <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-wider bg-emerald-600 text-white shadow-sm flex items-center gap-1.5">
                  <Zap className="w-3.5 h-3.5" />
                  <span>Paling Direkomendasikan</span>
                </div>
              )}

              <div>
                {/* Plan Header */}
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-xl font-bold text-slate-900 font-['Space_Grotesk']">
                    {plan.name}
                  </h3>
                  <span className="text-[11px] font-medium text-slate-500 bg-slate-100 px-2.5 py-1 rounded-md border border-slate-200">
                    {plan.priceNote}
                  </span>
                </div>

                <p className="text-xs sm:text-sm text-slate-600 mb-6">
                  {plan.tagline}
                </p>

                {/* Price Display */}
                <div className="mb-6 p-4 rounded-xl bg-slate-50 border border-slate-100">
                  <div className="text-[11px] text-slate-500 uppercase font-medium">Investasi Proyek:</div>
                  <div className="text-2xl sm:text-3xl font-extrabold text-slate-900 font-['Space_Grotesk'] mt-1">
                    {plan.price}
                  </div>
                  <div className="text-xs text-emerald-700 font-medium mt-1 flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-teal-600" />
                    <span>Estimasi Pengerjaan: {plan.deliveryTime}</span>
                  </div>
                  <div className="text-[11px] text-slate-500 mt-2 pt-2 border-t border-slate-200/70">
                    {plan.bestFor}
                  </div>
                </div>

                {/* Features List */}
                <div className="space-y-3 mb-8">
                  <div className="text-xs font-bold text-slate-700 uppercase tracking-wider">
                    Cakupan Fitur Termasuk:
                  </div>
                  {plan.features.map((feat, idx) => (
                    <div 
                      key={idx} 
                      className={`flex items-start gap-2.5 text-xs sm:text-sm ${
                        feat.included ? 'text-slate-700' : 'text-slate-400 line-through'
                      }`}
                    >
                      {feat.included ? (
                        <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                      ) : (
                        <X className="w-4 h-4 text-slate-300 shrink-0 mt-0.5" />
                      )}
                      <span>{feat.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Action Button */}
              <div className="pt-4 border-t border-slate-100 mt-auto">
                <button
                  id={`btn-select-plan-${plan.id}`}
                  onClick={() => handleSelectPlan(plan.name)}
                  className={`w-full py-3 px-4 rounded-xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-all ${
                    plan.isPopular
                      ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-sm shadow-emerald-600/20'
                      : 'bg-slate-100 hover:bg-slate-200 text-slate-800'
                  }`}
                >
                  <span>Pilih {plan.name}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <div className="text-[11px] text-slate-500 text-center mt-2.5">
                  Free konsultasi & skema pembayaran bertahap (DP + Pelunasan)
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
