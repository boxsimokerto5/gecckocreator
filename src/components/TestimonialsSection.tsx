import React from 'react';
import { Sparkles, Star, Quote, CheckCircle2, Shield } from 'lucide-react';
import { TESTIMONIALS, STUDIO_INFO } from '../data/portfolioData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 relative bg-slate-50/80 border-y border-slate-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold mb-3 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Kepuasan & Bukti Nyata Klien</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Space_Grotesk']">
            Dipercaya oleh Pemilik Bisnis & Startup
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Cerita kepuasan langsung dari para klien yang telah mengembangkan kehadiran digital bisnis mereka bersama Geccko Creator.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {TESTIMONIALS.map((t) => (
            <div
              key={t.id}
              id={`testimonial-card-${t.id}`}
              className="rounded-2xl p-6 sm:p-7 bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between hover:border-slate-300 transition-colors relative"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(t.rating)].map((_, i) => (
                    <Star
                      key={i}
                      className="w-4 h-4 fill-amber-400 text-amber-400"
                    />
                  ))}
                  <span className="ml-2 text-xs font-bold text-slate-700">5.0</span>
                </div>

                {/* Quote Content */}
                <p className="text-xs sm:text-sm text-slate-700 leading-relaxed italic mb-6">
                  "{t.content}"
                </p>
              </div>

              {/* Client Info & Project Tag */}
              <div className="pt-4 border-t border-slate-100 flex items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  <img
                    src={t.avatar}
                    alt={t.name}
                    className="w-9 h-9 rounded-full object-cover border border-slate-200"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="text-xs font-bold text-slate-900 flex items-center gap-1">
                      <span>{t.name}</span>
                      <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                    </div>
                    <div className="text-[11px] text-slate-500">
                      {t.role} • <strong className="text-slate-700 font-medium">{t.company}</strong>
                    </div>
                  </div>
                </div>

                <span className="text-[10px] font-medium text-emerald-800 bg-emerald-50 px-2 py-1 rounded border border-emerald-200/70 shrink-0">
                  {t.projectTag}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Trust Metric Bar */}
        <div className="mt-14 max-w-4xl mx-auto p-5 rounded-2xl bg-white border border-slate-200 shadow-xs flex flex-wrap items-center justify-around gap-6 text-center text-xs">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-emerald-600" />
            <div className="text-left">
              <div className="font-bold text-slate-900">Garansi Layanan</div>
              <div className="text-slate-500">Revisi & perbaikan bug gratis</div>
            </div>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden sm:block" />
          <div className="flex items-center gap-3">
            <Star className="w-5 h-5 text-amber-500 fill-amber-500" />
            <div className="text-left">
              <div className="font-bold text-slate-900">{STUDIO_INFO.clientSatisfaction} Kepuasan</div>
              <div className="text-slate-500">Ratusan interaksi proyek sukses</div>
            </div>
          </div>
          <div className="h-8 w-px bg-slate-200 hidden sm:block" />
          <div className="flex items-center gap-3">
            <CheckCircle2 className="w-5 h-5 text-teal-600" />
            <div className="text-left">
              <div className="font-bold text-slate-900">Hak Milik Penuh (100%)</div>
              <div className="text-slate-500">Source code & akun milik klien</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
