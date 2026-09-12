import React, { useState } from 'react';
import { 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  Laptop, 
  Smartphone, 
  Zap, 
  Shield, 
  BarChart3, 
  ExternalLink,
  Layers,
  Code2,
  Terminal,
  Cpu
} from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';

interface HeroProps {
  onExploreProjects: () => void;
  onOpenEstimator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreProjects, onOpenEstimator }) => {
  const [deviceMode, setDeviceMode] = useState<'desktop' | 'mobile'>('desktop');
  const [previewTab, setPreviewTab] = useState<'dashboard' | 'mobile-view' | 'code'>('dashboard');

  const openWhatsApp = () => {
    const message = encodeURIComponent('Halo Geccko Creator, saya ingin berdiskusi mengenai rencana pembuatan website / aplikasi.');
    window.open(`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <section id="beranda" className="relative pt-32 pb-20 lg:pt-36 lg:pb-28 overflow-hidden bg-gradient-to-b from-slate-50/80 via-white to-slate-50/50">
      {/* Subtle Soft Background Glows */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[650px] h-[350px] bg-emerald-100/40 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute top-40 right-10 w-[300px] h-[300px] bg-teal-100/30 blur-[100px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-50 border border-emerald-200/80 text-emerald-800 text-xs font-semibold mb-6 shadow-xs">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
            <span>Geccko Creator • Digital Studio Indonesia</span>
            <span className="text-emerald-300">•</span>
            <span className="text-emerald-700 font-normal">Tersedia untuk Proyek Baru</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold tracking-tight text-slate-900 leading-[1.18] mb-6 font-['Space_Grotesk']">
            Jasa Pembuatan <span className="text-emerald-700">Website & Aplikasi</span> Modern, Responsif, dan Cepat
          </h1>

          {/* Subtitle */}
          <p className="text-base sm:text-lg text-slate-600 leading-relaxed mb-8 max-w-2xl mx-auto">
            Kami mengubah ide dan bisnis Anda menjadi produk digital berstandar tinggi—mulai dari 
            <span className="text-slate-900 font-semibold"> Landing Page berkonversi tinggi</span>, 
            <span className="text-slate-900 font-semibold"> Company Profile elegan</span>, hingga 
            <span className="text-slate-900 font-semibold"> Aplikasi Web & Mobile kustom</span> dengan performa kilat.
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10">
            <button
              id="hero-explore-projects-btn"
              onClick={onExploreProjects}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 rounded-xl shadow-sm shadow-emerald-600/20 transition-all hover:scale-[1.02] active:scale-[0.98]"
            >
              <span>Jelajahi Proyek Unggulan</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              id="hero-whatsapp-consult-btn"
              onClick={openWhatsApp}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-slate-700 bg-white hover:bg-slate-50 border border-slate-200 hover:border-emerald-300 rounded-xl shadow-xs transition-all"
            >
              <Sparkles className="w-4 h-4 text-emerald-600" />
              <span>Konsultasi Gratis via WA</span>
            </button>

            <button
              id="hero-estimate-cost-btn"
              onClick={onOpenEstimator}
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-medium text-slate-600 hover:text-slate-900 bg-slate-100/80 hover:bg-slate-200/80 border border-slate-200/70 rounded-xl transition-all"
            >
              <span>Hitung Biaya</span>
            </button>
          </div>

          {/* Key Advantages Tags */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-slate-600">
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              100% Responsif di Semua Layar
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Kode Bersih & Mudah Dikembangkan
            </span>
            <span className="flex items-center gap-1.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
              Garansi Bebas Bug & Pendampingan
            </span>
          </div>
        </div>

        {/* Interactive Device Showcase / Live Mockup Preview */}
        <div className="max-w-5xl mx-auto">
          <div className="bg-white border border-slate-200/90 rounded-2xl p-2 sm:p-4 shadow-xl shadow-slate-200/50">
            {/* Top Mockup Bar with Device Switchers & Tabs */}
            <div className="flex flex-wrap items-center justify-between gap-3 px-3 py-2 border-b border-slate-100 pb-3 mb-4">
              <div className="flex items-center gap-2">
                <span className="w-3 h-3 rounded-full bg-rose-400 inline-block" />
                <span className="w-3 h-3 rounded-full bg-amber-400 inline-block" />
                <span className="w-3 h-3 rounded-full bg-emerald-400 inline-block" />
                <span className="ml-3 text-xs text-slate-500 font-mono hidden sm:inline-block">
                  gecckocreator.studio/showcase
                </span>
              </div>

              {/* View Switchers */}
              <div className="flex items-center gap-1 bg-slate-100 p-1 rounded-lg border border-slate-200/60 text-xs">
                <button
                  id="preview-tab-dashboard"
                  onClick={() => setPreviewTab('dashboard')}
                  className={`px-2.5 py-1 rounded font-medium flex items-center gap-1.5 transition-colors ${
                    previewTab === 'dashboard'
                      ? 'bg-white text-emerald-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Laptop className="w-3.5 h-3.5" />
                  <span>Aplikasi Web</span>
                </button>
                <button
                  id="preview-tab-mobile"
                  onClick={() => setPreviewTab('mobile-view')}
                  className={`px-2.5 py-1 rounded font-medium flex items-center gap-1.5 transition-colors ${
                    previewTab === 'mobile-view'
                      ? 'bg-white text-emerald-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Smartphone className="w-3.5 h-3.5" />
                  <span>Tampilan Mobile</span>
                </button>
                <button
                  id="preview-tab-code"
                  onClick={() => setPreviewTab('code')}
                  className={`px-2.5 py-1 rounded font-medium flex items-center gap-1.5 transition-colors ${
                    previewTab === 'code'
                      ? 'bg-white text-emerald-800 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  <Terminal className="w-3.5 h-3.5" />
                  <span>Arsitektur Kode</span>
                </button>
              </div>
            </div>

            {/* Content Area Inside Mockup Frame */}
            <div className="min-h-[380px] sm:min-h-[420px] rounded-xl bg-slate-50/70 border border-slate-200/70 p-4 sm:p-6 relative overflow-hidden flex flex-col justify-between">
              {previewTab === 'dashboard' && (
                <div className="space-y-5 animate-in fade-in duration-300">
                  {/* Top Stats Cards */}
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 sm:gap-4">
                    <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] text-slate-500 uppercase font-medium">Proyek Sukses</span>
                        <Zap className="w-4 h-4 text-emerald-600" />
                      </div>
                      <div className="text-xl sm:text-2xl font-bold text-slate-900 font-['Space_Grotesk']">{STUDIO_INFO.projectsCompleted}</div>
                      <div className="text-[11px] text-emerald-700 mt-1 font-medium">100% On-time Delivery</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] text-slate-500 uppercase font-medium">Kepuasan Klien</span>
                        <Shield className="w-4 h-4 text-teal-600" />
                      </div>
                      <div className="text-xl sm:text-2xl font-bold text-slate-900 font-['Space_Grotesk']">{STUDIO_INFO.clientSatisfaction}</div>
                      <div className="text-[11px] text-teal-700 mt-1 font-medium">Ulasan Bintang 5</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] text-slate-500 uppercase font-medium">Load Speed</span>
                        <Zap className="w-4 h-4 text-amber-600" />
                      </div>
                      <div className="text-xl sm:text-2xl font-bold text-slate-900 font-['Space_Grotesk']">&lt; 1.2s</div>
                      <div className="text-[11px] text-amber-700 mt-1 font-medium">PageSpeed 98+</div>
                    </div>

                    <div className="p-3.5 rounded-xl bg-white border border-slate-200/80 shadow-xs">
                      <div className="flex items-center justify-between mb-1.5">
                        <span className="text-[11px] text-slate-500 uppercase font-medium">Uptime Server</span>
                        <BarChart3 className="w-4 h-4 text-cyan-600" />
                      </div>
                      <div className="text-xl sm:text-2xl font-bold text-slate-900 font-['Space_Grotesk']">{STUDIO_INFO.uptimeGuarantee}</div>
                      <div className="text-[11px] text-cyan-700 mt-1 font-medium">High Availability</div>
                    </div>
                  </div>

                  {/* Main Interactive Visual Mockup Section */}
                  <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
                    <div className="lg:col-span-2 p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between">
                      <div className="flex items-center justify-between mb-3">
                        <div className="flex items-center gap-2">
                          <Layers className="w-4 h-4 text-emerald-600" />
                          <span className="text-xs font-semibold text-slate-900">Pratinjau Arsitektur & Antarmuka</span>
                        </div>
                        <span className="text-[11px] px-2 py-0.5 rounded-md bg-emerald-50 text-emerald-800 border border-emerald-200 font-medium">
                          Sistem Terintegrasi
                        </span>
                      </div>

                      {/* Mock Progress bars */}
                      <div className="space-y-3 py-2">
                        <div className="flex items-center justify-between text-xs text-slate-600">
                          <span>UI/UX Interactivity & Ergonomics</span>
                          <span className="font-mono font-medium text-emerald-700">99.8% Optimized</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-emerald-500 h-full rounded-full w-[96%]" />
                        </div>

                        <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                          <span>Mobile & Tablet Responsiveness</span>
                          <span className="font-mono font-medium text-teal-700">100% Fluid</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-teal-500 h-full rounded-full w-[100%]" />
                        </div>

                        <div className="flex items-center justify-between text-xs text-slate-600 pt-1">
                          <span>SEO & Core Web Vitals Grade</span>
                          <span className="font-mono font-medium text-cyan-700">A+ Top Tier</span>
                        </div>
                        <div className="w-full bg-slate-100 h-2 rounded-full overflow-hidden">
                          <div className="bg-cyan-500 h-full rounded-full w-[94%]" />
                        </div>
                      </div>

                      <div className="mt-4 pt-3 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                        <span>Framework: React 19 + TypeScript + Tailwind</span>
                        <span className="text-emerald-700 font-medium">Clean Production Ready</span>
                      </div>
                    </div>

                    {/* Right Mini Card */}
                    <div className="p-4 rounded-xl bg-white border border-slate-200/80 shadow-xs flex flex-col justify-between">
                      <div className="space-y-2">
                        <div className="text-xs font-semibold text-slate-900">Solusi yang Kami Bangun:</div>
                        <ul className="text-xs text-slate-600 space-y-2">
                          <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                            Landing page konversi produk
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-teal-500" />
                            Web profile perusahaan kredibel
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-500" />
                            Aplikasi web kasir, SaaS & ERP
                          </li>
                          <li className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 rounded-full bg-blue-500" />
                            Toko online checkout otomatis
                          </li>
                        </ul>
                      </div>

                      <button
                        onClick={onExploreProjects}
                        className="mt-4 w-full py-2 px-3 text-xs font-semibold text-emerald-800 hover:text-emerald-900 bg-emerald-50 hover:bg-emerald-100/80 border border-emerald-200 rounded-lg flex items-center justify-center gap-1.5 transition-colors"
                      >
                        <span>Lihat Studi Kasus</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              )}

              {previewTab === 'mobile-view' && (
                <div className="flex items-center justify-center py-4 animate-in fade-in duration-300">
                  <div className="w-[280px] sm:w-[320px] rounded-[32px] p-3 bg-slate-800 border-4 border-slate-300 shadow-xl">
                    <div className="w-20 h-4 bg-slate-700 rounded-full mx-auto mb-2" />
                    <div className="bg-white rounded-[24px] p-4 border border-slate-200 space-y-3 shadow-inner">
                      <div className="flex items-center justify-between border-b border-slate-100 pb-2">
                        <span className="text-xs font-bold text-slate-900">Geccko Mobile</span>
                        <span className="text-[10px] text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded font-medium border border-emerald-200">Adaptive</span>
                      </div>
                      <div className="text-xs text-slate-600">
                        Tampilan fleksibel menyesuaikan layar smartphone dengan navigasi jempol yang nyaman dan tombol CTA jelas.
                      </div>
                      <div className="p-2.5 rounded-lg bg-slate-50 border border-slate-200 text-[11px] text-slate-700 flex items-center justify-between">
                        <span>Sentuhan Responsif</span>
                        <span className="text-emerald-700 font-semibold">60 FPS</span>
                      </div>
                      <div className="p-2.5 rounded-lg bg-emerald-50 border border-emerald-200 text-[11px] text-emerald-800 font-medium text-center">
                        ✓ 100% Mobile Ready Tested
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {previewTab === 'code' && (
                <div className="animate-in fade-in duration-300 font-mono text-xs text-slate-700 space-y-2 p-3 bg-white rounded-xl border border-slate-200">
                  <div className="flex items-center gap-2 text-slate-400 text-[11px] pb-2 border-b border-slate-100">
                    <Code2 className="w-4 h-4 text-emerald-600" />
                    <span>standard-architecture.ts</span>
                  </div>
                  <div className="text-slate-400">// Geccko Creator High-Performance Standard</div>
                  <div>
                    <span className="text-teal-700 font-semibold">export const</span> <span className="text-amber-700">buildProject</span> = <span className="text-teal-700 font-semibold">async</span> (config) =&gt; &#123;
                  </div>
                  <div className="pl-4 text-slate-400">
                    // Modern stack: React + Vite + Tailwind + TypeScript
                  </div>
                  <div className="pl-4">
                    <span className="text-teal-700 font-semibold">const</span> solution = &#123;
                  </div>
                  <div className="pl-8 text-slate-800">
                    responsive: <span className="text-emerald-700 font-semibold">true</span>,<br/>
                    seoOptimized: <span className="text-emerald-700 font-semibold">true</span>,<br/>
                    loadTime: <span className="text-amber-800">"&lt; 1.5s"</span>,<br/>
                    cleanCodeWarranty: <span className="text-amber-800">"Included"</span>
                  </div>
                  <div className="pl-4">&#125;;</div>
                  <div className="pl-4 text-teal-700 font-semibold">return solution;</div>
                  <div>&#125;;</div>
                </div>
              )}

              {/* Bottom Quick Bar */}
              <div className="pt-4 border-t border-slate-200/80 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
                <div className="flex items-center gap-2">
                  <Cpu className="w-3.5 h-3.5 text-emerald-600" />
                  <span>Teknologi: React, Next.js, TypeScript, Tailwind, Node.js, Cloud DB</span>
                </div>
                <div className="text-emerald-700 font-medium flex items-center gap-1">
                  <span>Geccko Creator Quality Certified</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Strip */}
        <div className="mt-16 grid grid-cols-2 md:grid-cols-4 gap-6 border-y border-slate-200/80 py-8 text-center bg-white/70 rounded-2xl shadow-xs">
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-['Space_Grotesk'] mb-1">
              {STUDIO_INFO.projectsCompleted}
            </div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium">Proyek Web & App Selesai</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-emerald-600 font-['Space_Grotesk'] mb-1">
              {STUDIO_INFO.clientSatisfaction}
            </div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium">Tingkat Kepuasan Klien</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-slate-900 font-['Space_Grotesk'] mb-1">
              {STUDIO_INFO.yearsExperience}
            </div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium">Pengalaman Industri Digital</div>
          </div>
          <div>
            <div className="text-3xl sm:text-4xl font-extrabold text-teal-600 font-['Space_Grotesk'] mb-1">
              100%
            </div>
            <div className="text-xs sm:text-sm text-slate-500 font-medium">Responsif & Bergaransi</div>
          </div>
        </div>
      </div>
    </section>
  );
};
