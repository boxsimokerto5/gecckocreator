import React from 'react';
import { Check, X, ArrowRight, Clock } from 'lucide-react';
import { motion } from 'motion/react';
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
    <section id="paket" className="py-16 lg:py-28 relative bg-[#F3E9DC] border-y border-[#E4D3C0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#8B4E24] mb-2">
            Transparan Tanpa Biaya Tersembunyi
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2C1A11] tracking-tight font-['Outfit'] text-balance">
            Paket Investasi Website &amp; Aplikasi
          </h2>
          <p className="text-sm sm:text-base text-[#5C4030] mt-2">
            Pilih paket yang paling relevan dengan fase bisnis Anda saat ini. Kami juga melayani penyesuaian kustom sesuai kebutuhan spesifik.
          </p>
        </div>

        {/* Pricing Cards Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-7 items-stretch">
          {PRICING_PLANS.map((plan, index) => {
            const isFeatured = Boolean(plan.isPopular);
            return (
              <motion.div
                key={plan.id}
                id={`pricing-card-${plan.id}`}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.36, delay: index * 0.07, ease: [0.16, 1, 0.3, 1] }}
                className={`rounded-3xl p-6 sm:p-8 flex flex-col justify-between transition-colors duration-200 relative ${
                  isFeatured
                    ? 'bg-[#2C1A11] text-[#FFFDF9] border-2 border-[#8B4E24] shadow-lg'
                    : 'bg-[#FFFDF9] text-[#2C1A11] border border-[#E4D3C0] hover:border-[#C8A689]'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-2">
                    <h3
                      className={`text-xl font-bold font-['Outfit'] ${
                        isFeatured ? 'text-[#FFFDF9]' : 'text-[#2C1A11]'
                      }`}
                    >
                      {plan.name}
                    </h3>
                    <span
                      className={`text-xs font-medium whitespace-nowrap ${
                        isFeatured ? 'text-[#E7B67D]' : 'text-[#8A6A56]'
                      }`}
                    >
                      {isFeatured ? 'Paling Direkomendasikan' : plan.priceNote}
                    </span>
                  </div>

                  <p
                    className={`text-xs sm:text-sm mb-6 ${
                      isFeatured ? 'text-[#D6C2B0]' : 'text-[#5C4030]'
                    }`}
                  >
                    {plan.tagline}
                  </p>

                  <div
                    className={`mb-6 p-4 rounded-2xl border ${
                      isFeatured
                        ? 'bg-[#3C2519] border-[#563827]'
                        : 'bg-[#FBF7F2] border-[#EFE3D4]'
                    }`}
                  >
                    <div
                      className={`text-[11px] font-medium ${
                        isFeatured ? 'text-[#D6C2B0]' : 'text-[#8A6A56]'
                      }`}
                    >
                      Investasi Proyek ({plan.priceNote}):
                    </div>
                    <div
                      className={`text-2xl sm:text-3xl font-extrabold font-['Outfit'] mt-1 tabular-nums ${
                        isFeatured ? 'text-[#FFFDF9]' : 'text-[#2C1A11]'
                      }`}
                    >
                      {plan.price}
                    </div>
                    <div
                      className={`text-xs font-medium mt-1.5 flex items-center gap-1.5 tabular-nums ${
                        isFeatured ? 'text-[#E7B67D]' : 'text-[#8B4E24]'
                      }`}
                    >
                      <Clock className="w-3.5 h-3.5 shrink-0" />
                      <span>Estimasi Pengerjaan: {plan.deliveryTime}</span>
                    </div>
                    <div
                      className={`text-[11px] mt-2.5 pt-2.5 border-t ${
                        isFeatured
                          ? 'text-[#D6C2B0] border-[#563827]'
                          : 'text-[#8A6A56] border-[#EFE3D4]'
                      }`}
                    >
                      {plan.bestFor}
                    </div>
                  </div>

                  <div className="space-y-2.5 mb-8">
                    <div
                      className={`text-xs font-bold tracking-wide ${
                        isFeatured ? 'text-[#E7B67D]' : 'text-[#8A6A56]'
                      }`}
                    >
                      Cakupan Fitur Termasuk:
                    </div>
                    {plan.features.map((feat, idx) => (
                      <div
                        key={idx}
                        className={`flex items-start gap-2.5 text-xs sm:text-sm ${
                          feat.included
                            ? isFeatured
                              ? 'text-[#F3E9DC]'
                              : 'text-[#5C4030]'
                            : isFeatured
                            ? 'text-[#8E7363] line-through'
                            : 'text-[#B5A090] line-through'
                        }`}
                      >
                        {feat.included ? (
                          <Check
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isFeatured ? 'text-[#E7B67D]' : 'text-[#3E6B38]'
                            }`}
                          />
                        ) : (
                          <X
                            className={`w-4 h-4 shrink-0 mt-0.5 ${
                              isFeatured ? 'text-[#6E5242]' : 'text-[#D5BEAA]'
                            }`}
                          />
                        )}
                        <span>{feat.name}</span>
                      </div>
                    ))}
                  </div>
                </div>

                <div
                  className={`pt-4 border-t mt-auto ${
                    isFeatured ? 'border-[#462B1D]' : 'border-[#EFE3D4]'
                  }`}
                >
                  <motion.button
                    id={`btn-select-plan-${plan.id}`}
                    whileTap={{ scale: 0.97 }}
                    onClick={() => handleSelectPlan(plan.name)}
                    className={`w-full min-h-[46px] px-4 rounded-2xl text-xs sm:text-sm font-bold flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap ${
                      isFeatured
                        ? 'bg-[#E7B67D] hover:bg-[#D9A366] text-[#2C1A11]'
                        : 'bg-[#F3E9DC] hover:bg-[#E7D3BC] text-[#2C1A11]'
                    }`}
                  >
                    <span>Pilih {plan.name}</span>
                    <ArrowRight className="w-4 h-4" />
                  </motion.button>
                  <div
                    className={`text-[11px] text-center mt-2.5 ${
                      isFeatured ? 'text-[#C8A689]' : 'text-[#8A6A56]'
                    }`}
                  >
                    Free konsultasi &amp; skema pembayaran bertahap (DP + Pelunasan)
                  </div>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
