import React from 'react';
import { Star, Quote, Sparkles, Building } from 'lucide-react';
import { TESTIMONIALS, STUDIO_INFO } from '../data/portfolioData';

export const TestimonialsSection: React.FC = () => {
  return (
    <section className="py-20 lg:py-28 relative bg-[#090d16] border-y border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-3 border border-emerald-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Kepercayaan & Testimoni Klien</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
            Apa Kata Mereka Tentang Geccko Creator?
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2">
            Ulasan nyata dari founder, direktur operasional, dan pemilik bisnis yang telah mempercayakan kehadiran digital mereka kepada kami.
          </p>
        </div>

        {/* Testimonials Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {TESTIMONIALS.map((item) => (
            <div
              key={item.id}
              className="p-6 rounded-2xl bg-slate-900/60 border border-slate-800 flex flex-col justify-between hover:border-emerald-500/30 transition-colors relative"
            >
              <div>
                {/* Rating Stars */}
                <div className="flex items-center gap-1 mb-4 text-amber-400">
                  {[...Array(item.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                  ))}
                </div>

                {/* Testimonial Quote */}
                <p className="text-xs sm:text-sm text-slate-300 leading-relaxed mb-6 italic">
                  "{item.content}"
                </p>
              </div>

              <div className="pt-4 border-t border-slate-800/80">
                {/* Author Info */}
                <div className="flex items-center gap-3">
                  <img
                    src={item.avatar}
                    alt={item.name}
                    className="w-10 h-10 rounded-full object-cover border border-emerald-500/30"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <div className="text-xs font-bold text-white font-['Space_Grotesk']">
                      {item.name}
                    </div>
                    <div className="text-[11px] text-slate-400">
                      {item.role}, {item.company}
                    </div>
                  </div>
                </div>

                <div className="mt-3 text-[10px] text-emerald-400 font-medium flex items-center gap-1">
                  <span>Proyek:</span>
                  <span className="font-semibold text-slate-300">{item.projectTag}</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
