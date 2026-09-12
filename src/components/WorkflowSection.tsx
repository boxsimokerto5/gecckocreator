import React from 'react';
import { 
  Sparkles, 
  Search, 
  Palette, 
  Code2, 
  CheckCircle, 
  Rocket, 
  Clock 
} from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/portfolioData';

export const WorkflowSection: React.FC = () => {
  const getStepIcon = (step: string) => {
    switch (step) {
      case '01':
        return <Search className="w-5 h-5 text-emerald-600" />;
      case '02':
        return <Palette className="w-5 h-5 text-teal-600" />;
      case '03':
        return <Code2 className="w-5 h-5 text-cyan-600" />;
      case '04':
        return <CheckCircle className="w-5 h-5 text-indigo-600" />;
      case '05':
        return <Rocket className="w-5 h-5 text-emerald-600" />;
      default:
        return <Sparkles className="w-5 h-5 text-emerald-600" />;
    }
  };

  return (
    <section id="alur-kerja" className="py-20 lg:py-28 relative bg-slate-50/80 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold mb-3 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Transparansi & Metodologi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Space_Grotesk']">
            Alur Kerja Terstruktur & Terukur
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Kami menjaga komunikasi intensif di setiap tahapan agar hasil akhir sesuai visi Anda, selesai tepat waktu, dan bebas dari kendala teknis.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
          {WORKFLOW_STEPS.map((step) => (
            <div
              key={step.step}
              id={`workflow-step-${step.step}`}
              className="rounded-2xl p-5 bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between hover:border-emerald-300 transition-all duration-200"
            >
              <div>
                {/* Step Indicator & Icon */}
                <div className="flex items-center justify-between mb-4">
                  <span className="w-8 h-8 rounded-lg bg-emerald-50 text-emerald-800 border border-emerald-200 flex items-center justify-center text-xs font-bold font-['Space_Grotesk']">
                    {step.step}
                  </span>
                  <div className="p-2 rounded-lg bg-slate-50 border border-slate-100">
                    {getStepIcon(step.step)}
                  </div>
                </div>

                <h3 className="text-base font-bold text-slate-900 font-['Space_Grotesk'] mb-1">
                  {step.title}
                </h3>
                <div className="text-[11px] text-emerald-700 font-medium mb-3 flex items-center gap-1">
                  <span className="px-2 py-0.5 rounded bg-emerald-50 border border-emerald-200/60">{step.badge}</span>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed mb-4">
                  {step.desc}
                </p>
              </div>

              {/* Deliverables */}
              <div className="pt-3 border-t border-slate-100">
                <div className="text-[10px] font-semibold text-slate-500 uppercase tracking-wider mb-1.5">
                  Output Tahap Ini:
                </div>
                <div className="text-xs font-medium text-slate-800 bg-slate-50 px-2.5 py-1.5 rounded-lg border border-slate-200/70">
                  {step.deliverable}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Guarantee Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-white border border-slate-200/90 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-emerald-50 text-emerald-700 border border-emerald-200 flex items-center justify-center shrink-0">
              <CheckCircle className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-slate-900">Garansi Kepuasan & Pemeliharaan Bebas Biaya</div>
              <div className="text-xs text-slate-600 mt-0.5">Semua paket proyek mencakup masa garansi bug fixes dan bantuan teknis pasca peluncuran.</div>
            </div>
          </div>
          <a
            href="#kontak"
            className="px-5 py-2.5 text-xs font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl whitespace-nowrap shadow-xs transition-colors"
          >
            Mulai Diskusi Tahap 1
          </a>
        </div>
      </div>
    </section>
  );
};
