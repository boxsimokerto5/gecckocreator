import React from 'react';
import { Star, CheckCircle2, Shield } from 'lucide-react';
import { motion } from 'motion/react';
import { TESTIMONIALS, STUDIO_INFO } from '../data/portfolioData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-16 lg:py-28 relative bg-[#FBF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#8B4E24] mb-2">
            Kepuasan &amp; Bukti Nyata Klien
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2C1A11] tracking-tight font-['Outfit'] text-balance">
            Dipercaya oleh Pemilik Bisnis &amp; Startup
          </h2>
          <p className="text-sm sm:text-base text-[#5C4030] mt-2">
            Cerita kepuasan langsung dari para klien yang telah mengembangkan kehadiran digital bisnis mereka bersama Geccko Creator.
          </p>
        </div>

        {/* Mobile Horizontal Swipe Carousel -> Desktop 2-Col Grid */}
        <div className="flex md:grid md:grid-cols-2 gap-4 sm:gap-6 lg:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0">
          {TESTIMONIALS.map((t, index) => (
            <motion.div
              key={t.id}
              id={`testimonial-card-${t.id}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.34, delay: index * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="w-[84vw] sm:w-[360px] md:w-auto shrink-0 snap-center rounded-3xl p-6 sm:p-7 bg-[#FFFDF9] border border-[#E4D3C0] flex flex-col justify-between hover:border-[#C8A689] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-1">
                    {[...Array(t.rating)].map((_, i) => (
                      <Star
                        key={i}
                        className="w-4 h-4 fill-[#D9822B] text-[#D9822B]"
                      />
                    ))}
                    <span className="ml-1.5 text-xs font-bold text-[#2C1A11] tabular-nums">5.0</span>
                  </div>
                  <span className="text-xs font-medium text-[#8B4E24]">
                    {t.projectTag}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-[#2C1A11] leading-relaxed mb-6">
                  &ldquo;{t.content}&rdquo;
                </p>
              </div>

              <div className="pt-4 border-t border-[#EFE3D4] flex items-center gap-3">
                <div
                  className="w-10 h-10 rounded-full bg-[#2C1A11] text-[#F3E9DC] flex items-center justify-center text-xs font-bold font-['Outfit'] shrink-0"
                  aria-hidden="true"
                >
                  {t.avatar}
                </div>
                <div>
                  <div className="text-xs sm:text-sm font-bold text-[#2C1A11] flex items-center gap-1.5">
                    <span>{t.name}</span>
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#3E6B38]" />
                  </div>
                  <div className="text-xs text-[#8A6A56]">
                    {t.role} · <strong className="text-[#5C4030] font-medium">{t.company}</strong>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Trust Metric Bar */}
        <div className="mt-10 lg:mt-12 max-w-4xl mx-auto p-5 sm:p-6 rounded-3xl bg-[#F3E9DC] border border-[#E4D3C0] flex flex-wrap items-center justify-around gap-6 text-xs">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-[#8B4E24]" />
            <div className="text-left">
              <div className="font-bold text-[#2C1A11]">Garansi Layanan</div>
              <div className="text-[#5C4030]">Revisi &amp; perbaikan bug gratis</div>
            </div>
          </div>
          <div className="h-8 w-px bg-[#DECBB6] hidden sm:block" />
          <div className="flex items-center gap-3">
            <Star className="w-5 h-5 text-[#D9822B] fill-[#D9822B]" />
            <div className="text-left">
              <div className="font-bold text-[#2C1A11] tabular-nums">{STUDIO_INFO.clientSatisfaction} Kepuasan</div>
              <div className="text-[#5C4030]">Ratusan interaksi proyek sukses</div>
            </div>
          </div>
          <div className="h-8 w-px bg-[#DECBB6] hidden sm:block" />
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-[#3E6B38]" />
            <div className="text-left">
              <div className="font-bold text-[#2C1A11]">Hak Milik Penuh (100%)</div>
              <div className="text-[#5C4030]">Source code &amp; akun milik klien</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
