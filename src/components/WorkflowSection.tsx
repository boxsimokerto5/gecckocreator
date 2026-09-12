import React from 'react';
import { 
  Search, 
  Figma, 
  Code2, 
  CheckCircle2, 
  Rocket, 
  ShieldCheck, 
  Sparkles, 
  ArrowRight 
} from 'lucide-react';
import { WORKFLOW_STEPS } from '../data/portfolioData';

export const WorkflowSection: React.FC = () => {
  const getStepIcon = (index: number) => {
    switch (index) {
      case 0:
        return <Search className="w-5 h-5 text-emerald-400" />;
      case 1:
        return <Figma className="w-5 h-5 text-teal-400" />;
      case 2:
        return <Code2 className="w-5 h-5 text-cyan-400" />;
      case 3:
        return <CheckCircle2 className="w-5 h-5 text-amber-400" />;
      case 4:
        return <Rocket className="w-5 h-5 text-emerald-400" />;
      default:
        return <Sparkles className="w-5 h-5 text-emerald-400" />;
    }
  };

  return (
    <section id="alur-kerja" className="py-20 lg:py-28 relative bg-[#090d16] border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-3 border border-emerald-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Alur Kerja Terstruktur & Transparan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
            Bagaimana Kami Mengerjakan Proyek Anda
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2">
            Dari diskusi konsep awal hingga website/aplikasi Anda online dan menghasilkan dampak, proses kami jelas, terukur, dan tanpa kejutan biaya tersembunyi.
          </p>
        </div>

        {/* Steps Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4 relative">
          {WORKFLOW_STEPS.map((step, idx) => (
            <div
              key={step.step}
              id={`workflow-step-${step.step}`}
              className="p-5 rounded-2xl bg-slate-900/60 border border-slate-800 hover:border-emerald-500/40 transition-all flex flex-col justify-between relative group hover:shadow-lg hover:shadow-emerald-950/20"
            >
              <div>
                {/* Step Number & Icon */}
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-mono font-bold text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded border border-emerald-500/20">
                    Langkah {step.step}
                  </span>
                  <div className="w-9 h-9 rounded-xl bg-slate-800 flex items-center justify-center group-hover:scale-110 transition-transform">
                    {getStepIcon(idx)}
                  </div>
                </div>

                <h3 className="text-base font-bold text-white font-['Space_Grotesk'] mb-2">
                  {step.title}
                </h3>

                <p className="text-xs text-slate-300 leading-relaxed mb-4">
                  {step.desc}
                </p>
              </div>

              <div className="pt-3 border-t border-slate-800/80 mt-auto">
                <div className="text-[10px] uppercase font-semibold text-slate-400 tracking-wider">Hasil Serah Terima:</div>
                <div className="text-xs font-medium text-emerald-300 mt-0.5">
                  {step.deliverable}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Extra Assurance Banner */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-emerald-950/40 via-slate-900 to-teal-950/30 border border-emerald-500/30 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="w-10 h-10 rounded-xl bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="text-sm font-bold text-white">Garansi Kepuasan & Bebas Risiko</div>
              <div className="text-xs text-slate-300">
                Pengerjaan bertahap dengan sistem DP & pelunasan saat uji coba selesai. Termasuk garansi revisi visual dan perbaikan teknis.
              </div>
            </div>
          </div>

          <a
            href="#kontak"
            className="shrink-0 px-4 py-2 text-xs font-semibold text-black bg-emerald-400 hover:bg-emerald-300 rounded-lg flex items-center gap-1.5 transition-colors"
          >
            <span>Konsultasikan Sekarang</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </section>
  );
};
