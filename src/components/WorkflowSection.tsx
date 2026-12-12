import React from 'react';
import { Search, Palette, Code2, CheckCircle, Rocket, Sparkles } from 'lucide-react';
import { motion } from 'motion/react';
import { WORKFLOW_STEPS } from '../data/portfolioData';

export const WorkflowSection: React.FC = () => {
  const getStepIcon = (step: string) => {
    const cls = 'w-5 h-5 text-[#8B4E24]';
    switch (step) {
      case '01':
        return <Search className={cls} />;
      case '02':
        return <Palette className={cls} />;
      case '03':
        return <Code2 className={cls} />;
      case '04':
        return <CheckCircle className={cls} />;
      case '05':
        return <Rocket className={cls} />;
      default:
        return <Sparkles className={cls} />;
    }
  };

  return (
    <section id="alur-kerja" className="py-16 lg:py-28 relative bg-[#FBF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#8B4E24] mb-2">
            Transparansi &amp; Metodologi
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2C1A11] tracking-tight font-['Outfit'] text-balance">
            Alur Kerja Terstruktur &amp; Terukur
          </h2>
          <p className="text-sm sm:text-base text-[#5C4030] mt-2">
            Kami menjaga komunikasi intensif di setiap tahapan agar hasil akhir sesuai visi Anda, selesai tepat waktu, dan bebas dari kendala teknis.
          </p>
        </div>

        {/* Mobile Horizontal Swipe Carousel -> Desktop 5-Col Grid */}
        <div className="flex md:grid md:grid-cols-3 lg:grid-cols-5 gap-4 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0">
          {WORKFLOW_STEPS.map((step, index) => (
            <motion.div
              key={step.step}
              id={`workflow-step-${step.step}`}
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.32, delay: Math.min(index * 0.06, 0.3), ease: [0.16, 1, 0.3, 1] }}
              className="w-[74vw] sm:w-[270px] md:w-auto shrink-0 snap-center rounded-3xl p-5 bg-[#FFFDF9] border border-[#E4D3C0] flex flex-col justify-between hover:border-[#8B4E24]/70 transition-colors duration-200"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-xl bg-[#F3E9DC] text-[#8B4E24] border border-[#DECBB6] flex items-center justify-center text-xs font-bold font-['Outfit'] tabular-nums">
                    {step.step}
                  </span>
                  <div className="p-2 rounded-xl bg-[#FBF7F2] border border-[#EFE3D4]">
                    {getStepIcon(step.step)}
                  </div>
                </div>

                <h3 className="text-base font-bold text-[#2C1A11] font-['Outfit'] mb-1">
                  {step.title}
                </h3>
                <div className="text-xs text-[#8B4E24] font-medium mb-3">
                  {step.badge}
                </div>

                <p className="text-xs text-[#5C4030] leading-relaxed mb-4">
                  {step.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-[#EFE3D4]">
                <div className="text-[11px] font-semibold text-[#8A6A56] mb-1">
                  Output Tahap Ini:
                </div>
                <div className="text-xs font-medium text-[#2C1A11]">
                  {step.deliverable}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Dark Espresso Guarantee Banner */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.38, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 lg:mt-12 p-6 sm:p-7 rounded-3xl bg-[#2C1A11] text-[#FFFDF9] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-2xl bg-[#462B1D] text-[#E7B67D] flex items-center justify-center shrink-0">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-[#FFFDF9]">
                Garansi Kepuasan &amp; Pemeliharaan Bebas Biaya
              </div>
              <div className="text-xs text-[#D6C2B0] mt-0.5">
                Semua paket proyek mencakup masa garansi bug fixes dan bantuan teknis pasca peluncuran.
              </div>
            </div>
          </div>
          <a
            href="#kontak"
            className="w-full sm:w-auto text-center px-5 min-h-[44px] flex items-center justify-center text-xs font-bold text-[#2C1A11] bg-[#E7B67D] hover:bg-[#D9A366] rounded-2xl whitespace-nowrap shrink-0 transition-colors"
          >
            Mulai Diskusi Tahap 1
          </a>
        </motion.div>
      </div>
    </section>
  );
};
