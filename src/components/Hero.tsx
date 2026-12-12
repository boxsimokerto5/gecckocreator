import React, { useState } from 'react';
import {
  ArrowRight,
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
  Cpu,
  Image as ImageIcon,
  MessageCircle,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { BRAND_ASSETS, STUDIO_INFO } from '../data/portfolioData';

interface HeroProps {
  onExploreProjects: () => void;
  onOpenEstimator: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onExploreProjects, onOpenEstimator }) => {
  const [previewTab, setPreviewTab] = useState<'banner' | 'dashboard' | 'mobile-view' | 'code'>('banner');
  const [bannerError, setBannerError] = useState(false);

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      'Halo Geccko Creator, saya ingin berdiskusi mengenai rencana pembuatan website / aplikasi.'
    );
    window.open(`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const tabs = [
    { id: 'banner' as const, label: 'Profil', icon: ImageIcon },
    { id: 'dashboard' as const, label: 'Web App', icon: Laptop },
    { id: 'mobile-view' as const, label: 'Mobile', icon: Smartphone },
    { id: 'code' as const, label: 'Kode', icon: Terminal },
  ];

  return (
    <section
      id="beranda"
      className="relative pt-20 pb-14 lg:pt-32 lg:pb-24 overflow-hidden bg-gradient-to-b from-[#FBF7F2] via-[#FBF7F2] to-[#F3E9DC]/50"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Mobile-first order: Show interactive studio showcase cleanly, balanced 2-col on desktop */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Editorial Value Proposition */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#8A6A56] mb-3.5">
              <span className="font-semibold text-[#8B4E24]">Geccko Creator</span>
              <span aria-hidden="true">·</span>
              <span>Digital Studio Indonesia</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#3E6B38] font-medium">{STUDIO_INFO.statusText}</span>
            </div>

            <h1 className="text-[clamp(1.95rem,3.8vw,3.3rem)] font-extrabold tracking-tight text-[#2C1A11] leading-[1.12] mb-4 font-['Outfit'] text-balance">
              Jasa Pembuatan <span className="text-[#8B4E24]">Website &amp; Aplikasi</span> Modern, Hangat, dan Berperforma Tinggi
            </h1>

            <p className="text-sm sm:text-base lg:text-lg text-[#5C4030] leading-relaxed mb-6 max-w-xl">
              Kami merancang dan membangun produk digital berstandar produksi—mulai dari{' '}
              <strong className="text-[#2C1A11] font-semibold">Landing Page berkonversi tinggi</strong>,{' '}
              <strong className="text-[#2C1A11] font-semibold">Company Profile berkarakter</strong>, hingga{' '}
              <strong className="text-[#2C1A11] font-semibold">Aplikasi Web &amp; Mobile kustom</strong> yang nyaman di genggaman.
            </p>

            {/* Touch-Friendly Mobile CTA Stack -> Horizontal on Desktop */}
            <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3 mb-7">
              <motion.button
                id="hero-explore-projects-btn"
                whileTap={{ scale: 0.98 }}
                onClick={onExploreProjects}
                className="inline-flex items-center justify-center gap-2 px-6 min-h-[48px] text-sm font-bold text-[#FFFDF9] bg-[#8B4E24] hover:bg-[#733E1A] rounded-2xl transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B4E24] focus-visible:ring-offset-2"
              >
                <span>Jelajahi Proyek Unggulan</span>
                <ArrowRight className="w-4 h-4" />
              </motion.button>

              <div className="grid grid-cols-2 sm:flex items-center gap-2.5">
                <motion.button
                  id="hero-whatsapp-consult-btn"
                  whileTap={{ scale: 0.98 }}
                  onClick={openWhatsApp}
                  className="inline-flex items-center justify-center gap-2 px-4 min-h-[46px] text-xs sm:text-sm font-semibold text-[#2C1A11] bg-[#FFFDF9] hover:bg-[#F3E9DC] border border-[#DECBB6] rounded-2xl transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4 text-[#8B4E24]" />
                  <span>Konsultasi WA</span>
                </motion.button>

                <motion.button
                  id="hero-estimate-cost-btn"
                  whileTap={{ scale: 0.98 }}
                  onClick={onOpenEstimator}
                  className="inline-flex items-center justify-center px-4 min-h-[46px] text-xs sm:text-sm font-semibold text-[#5C4030] hover:text-[#2C1A11] bg-[#F3E9DC]/70 hover:bg-[#F3E9DC] sm:bg-transparent sm:underline underline-offset-4 decoration-[#C8A689] rounded-2xl sm:rounded-none transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                >
                  Hitung Biaya
                </motion.button>
              </div>
            </div>

            {/* Key Guarantees */}
            <div className="flex flex-wrap items-center gap-y-2 gap-x-5 text-xs text-[#5C4030] pt-4 border-t border-[#E4D3C0]">
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#3E6B38] shrink-0" />
                <span>Mobile-First &amp; Responsif</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#3E6B38] shrink-0" />
                <span>Kode Bersih &amp; Skalabel</span>
              </span>
              <span className="flex items-center gap-1.5">
                <CheckCircle2 className="w-4 h-4 text-[#3E6B38] shrink-0" />
                <span>Garansi &amp; Pendampingan</span>
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Showcase Card with Animated Tab Transitions */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-6 flex flex-col"
          >
            <div className="bg-[#FFFDF9] border border-[#E4D3C0] rounded-3xl p-3 sm:p-4 shadow-sm flex flex-col justify-between h-full">
              {/* Segmented Switcher Bar with Animated Pill */}
              <div className="flex flex-wrap items-center justify-between gap-2 pb-3 mb-3 border-b border-[#EFE3D4]">
                <span className="text-xs font-mono text-[#8A6A56] hidden sm:inline">
                  gecckocreator.studio
                </span>

                <div className="grid grid-cols-4 sm:flex items-center gap-1 bg-[#F3E9DC] p-1 rounded-xl text-xs w-full sm:w-auto">
                  {tabs.map((tab) => {
                    const Icon = tab.icon;
                    const isActive = previewTab === tab.id;
                    return (
                      <button
                        key={tab.id}
                        id={`preview-tab-${tab.id}`}
                        onClick={() => setPreviewTab(tab.id)}
                        className={`relative px-2 sm:px-3 min-h-[40px] sm:min-h-[34px] rounded-lg font-medium flex items-center justify-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                          isActive ? 'text-[#8B4E24] font-semibold' : 'text-[#5C4030] hover:text-[#2C1A11]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="heroShowcaseTab"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 bg-[#FFFDF9] rounded-lg shadow-xs"
                          />
                        )}
                        <Icon className="w-3.5 h-3.5 relative z-10 shrink-0" />
                        <span className="relative z-10 text-[11px] sm:text-xs">{tab.label}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Animated Preview Stage */}
              <div className="flex-1 rounded-2xl bg-[#F7F0E6] border border-[#E4D3C0] overflow-hidden flex flex-col justify-between min-h-[310px] sm:min-h-[340px]">
                <AnimatePresence mode="wait">
                  {previewTab === 'banner' && (
                    <motion.div
                      key="banner"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="flex flex-col justify-between h-full"
                    >
                      <div className="relative aspect-video w-full overflow-hidden bg-[#2C1A11]">
                        {!bannerError ? (
                          <img
                            src={BRAND_ASSETS.heroBanner}
                            alt="Geccko Creator Studio Mascot Banner"
                            className="w-full h-full object-cover object-center"
                            referrerPolicy="no-referrer"
                            onError={() => setBannerError(true)}
                          />
                        ) : (
                          <div className="w-full h-full flex flex-col items-center justify-center bg-gradient-to-br from-[#8B4E24] to-[#2C1A11] text-[#FFFDF9] p-6 text-center">
                            <span className="text-2xl font-extrabold font-['Outfit']">GECCKO CREATOR</span>
                            <span className="text-xs text-[#E7D3BC] mt-1">Web &amp; App Creative Studio</span>
                          </div>
                        )}
                        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#2C1A11]/80 via-[#2C1A11]/35 to-transparent" />
                        <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-[#FFFDF9]">
                          <span className="font-semibold">Partner Kreatif Digital Bisnis Anda</span>
                          <span className="font-mono text-[#F3E9DC]">Est. 2021</span>
                        </div>
                      </div>

                      <div className="p-3.5 sm:p-4 bg-[#FFFDF9] border-t border-[#E4D3C0] grid grid-cols-3 gap-2 sm:gap-3 text-center">
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-[#2C1A11] font-['Outfit'] tabular-nums">
                            &lt; 1.2 detik
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-[#8A6A56]">Kecepatan Muat</div>
                        </div>
                        <div className="border-x border-[#EFE3D4]">
                          <div className="text-xs sm:text-sm font-bold text-[#8B4E24] font-['Outfit'] tabular-nums">
                            PageSpeed 98+
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-[#8A6A56]">Optimasi SEO</div>
                        </div>
                        <div>
                          <div className="text-xs sm:text-sm font-bold text-[#3E6B38] font-['Outfit'] tabular-nums">
                            100% Milik
                          </div>
                          <div className="text-[10px] sm:text-[11px] text-[#8A6A56]">Source Code</div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {previewTab === 'dashboard' && (
                    <motion.div
                      key="dashboard"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="p-4 sm:p-5 space-y-4"
                    >
                      <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                        <div className="p-3 rounded-xl bg-[#FFFDF9] border border-[#E4D3C0]">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[11px] text-[#8A6A56] font-medium">Proyek</span>
                            <Zap className="w-3.5 h-3.5 text-[#8B4E24]" />
                          </div>
                          <div className="text-lg font-bold text-[#2C1A11] font-['Outfit'] tabular-nums">
                            {STUDIO_INFO.projectsCompleted}
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-[#FFFDF9] border border-[#E4D3C0]">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[11px] text-[#8A6A56] font-medium">Kepuasan</span>
                            <Shield className="w-3.5 h-3.5 text-[#3E6B38]" />
                          </div>
                          <div className="text-lg font-bold text-[#2C1A11] font-['Outfit'] tabular-nums">
                            {STUDIO_INFO.clientSatisfaction}
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-[#FFFDF9] border border-[#E4D3C0]">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[11px] text-[#8A6A56] font-medium">Load</span>
                            <Zap className="w-3.5 h-3.5 text-[#C47B2B]" />
                          </div>
                          <div className="text-lg font-bold text-[#2C1A11] font-['Outfit'] tabular-nums">
                            &lt; 1.2s
                          </div>
                        </div>
                        <div className="p-3 rounded-xl bg-[#FFFDF9] border border-[#E4D3C0]">
                          <div className="flex items-center justify-between mb-1">
                            <span className="text-[11px] text-[#8A6A56] font-medium">Uptime</span>
                            <BarChart3 className="w-3.5 h-3.5 text-[#8B4E24]" />
                          </div>
                          <div className="text-lg font-bold text-[#2C1A11] font-['Outfit'] tabular-nums">
                            {STUDIO_INFO.uptimeGuarantee}
                          </div>
                        </div>
                      </div>

                      <div className="p-4 rounded-xl bg-[#FFFDF9] border border-[#E4D3C0] space-y-3">
                        <div className="flex items-center justify-between">
                          <div className="flex items-center gap-2">
                            <Layers className="w-4 h-4 text-[#8B4E24]" />
                            <span className="text-xs font-semibold text-[#2C1A11]">Standar Performa Produksi</span>
                          </div>
                          <span className="text-[11px] text-[#8B4E24] font-semibold">Terverifikasi</span>
                        </div>

                        <div className="space-y-2.5">
                          <div>
                            <div className="flex justify-between text-xs text-[#5C4030] mb-1">
                              <span>Ergonomi Antarmuka &amp; UI/UX</span>
                              <span className="font-mono font-semibold text-[#8B4E24] tabular-nums">99.8%</span>
                            </div>
                            <div className="w-full bg-[#EFE3D4] h-2 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 0.96 }}
                                transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
                                style={{ transformOrigin: 'left' }}
                                className="bg-[#8B4E24] h-full rounded-full w-full"
                              />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between text-xs text-[#5C4030] mb-1">
                              <span>Responsivitas Mobile &amp; Tablet</span>
                              <span className="font-mono font-semibold text-[#3E6B38] tabular-nums">100%</span>
                            </div>
                            <div className="w-full bg-[#EFE3D4] h-2 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 1 }}
                                transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
                                style={{ transformOrigin: 'left' }}
                                className="bg-[#3E6B38] h-full rounded-full w-full"
                              />
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between text-xs text-[#5C4030] mb-1">
                              <span>SEO &amp; Core Web Vitals</span>
                              <span className="font-mono font-semibold text-[#A66332] tabular-nums">Grade A+</span>
                            </div>
                            <div className="w-full bg-[#EFE3D4] h-2 rounded-full overflow-hidden">
                              <motion.div
                                initial={{ scaleX: 0 }}
                                animate={{ scaleX: 0.94 }}
                                transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
                                style={{ transformOrigin: 'left' }}
                                className="bg-[#C47B2B] h-full rounded-full w-full"
                              />
                            </div>
                          </div>
                        </div>

                        <div className="pt-2 border-t border-[#EFE3D4] flex items-center justify-between text-xs">
                          <span className="text-[#8A6A56]">React · TypeScript · Tailwind</span>
                          <button
                            onClick={onExploreProjects}
                            className="text-[#8B4E24] hover:text-[#733E1A] font-semibold inline-flex items-center gap-1 cursor-pointer"
                          >
                            <span>Lihat Studi Kasus</span>
                            <ExternalLink className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {previewTab === 'mobile-view' && (
                    <motion.div
                      key="mobile-view"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="flex items-center justify-center p-5 my-auto"
                    >
                      <div className="w-[260px] rounded-[30px] p-3 bg-[#2C1A11] border-4 border-[#DECBB6] shadow-lg">
                        <div className="w-16 h-3.5 bg-[#462B1D] rounded-full mx-auto mb-2.5" />
                        <div className="bg-[#FFFDF9] rounded-[22px] p-4 space-y-3">
                          <div className="flex items-center justify-between border-b border-[#EFE3D4] pb-2">
                            <span className="text-xs font-bold text-[#2C1A11]">Geccko Mobile</span>
                            <span className="text-[11px] text-[#8B4E24] font-semibold">Adaptif</span>
                          </div>
                          <p className="text-xs text-[#5C4030] leading-relaxed">
                            Navigasi jempol nyaman di bagian bawah layar dengan animasi sentuhan yang responsif.
                          </p>
                          <div className="p-2.5 rounded-lg bg-[#F7F0E6] border border-[#E4D3C0] text-[11px] text-[#2C1A11] flex items-center justify-between">
                            <span>Target Sentuh</span>
                            <span className="text-[#3E6B38] font-bold tabular-nums">44px+</span>
                          </div>
                          <div className="p-2.5 rounded-lg bg-[#8B4E24] text-[11px] text-[#FFFDF9] font-semibold text-center">
                            Teruji di Android &amp; iOS
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}

                  {previewTab === 'code' && (
                    <motion.div
                      key="code"
                      initial={{ opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -8 }}
                      transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                      className="p-4 sm:p-5 my-auto"
                    >
                      <div className="font-mono text-xs text-[#F3E9DC] space-y-2 p-4 bg-[#2C1A11] rounded-xl border border-[#462B1D]">
                        <div className="flex items-center gap-2 text-[#C8A689] text-[11px] pb-2 border-b border-[#462B1D]">
                          <Code2 className="w-4 h-4 text-[#E7B67D]" />
                          <span>standard-architecture.ts</span>
                        </div>
                        <div className="text-[#A88872]">// Geccko Creator Production Standard</div>
                        <div>
                          <span className="text-[#E7B67D]">export const</span>{' '}
                          <span className="text-[#FFFDF9]">buildProject</span> ={' '}
                          <span className="text-[#E7B67D]">async</span> (config) =&gt; &#123;
                        </div>
                        <div className="pl-4">
                          <span className="text-[#E7B67D]">const</span> solution = &#123;
                        </div>
                        <div className="pl-8 text-[#F3E9DC]">
                          mobileFirst: <span className="text-[#8FD185]">true</span>,<br />
                          seoOptimized: <span className="text-[#8FD185]">true</span>,<br />
                          loadTime: <span className="text-[#F5C07A]">&quot;&lt; 1.2s&quot;</span>,<br />
                          cleanCodeWarranty: <span className="text-[#F5C07A]">&quot;Included&quot;</span>
                        </div>
                        <div className="pl-4">&#125;;</div>
                        <div className="pl-4 text-[#E7B67D]">return solution;</div>
                        <div>&#125;;</div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Preview Footer Strip */}
                <div className="px-4 py-2.5 bg-[#FFFDF9] border-t border-[#E4D3C0] flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#8A6A56]">
                  <div className="flex items-center gap-1.5">
                    <Cpu className="w-3.5 h-3.5 text-[#8B4E24]" />
                    <span>React · Next.js · TypeScript · Tailwind</span>
                  </div>
                  <span className="text-[#8B4E24] font-semibold">Quality Certified</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Studio KPI Strip */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
          className="mt-10 lg:mt-12 grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6 bg-[#FFFDF9] border border-[#E4D3C0] py-6 px-5 rounded-3xl text-center"
        >
          <div>
            <div className="text-2xl sm:text-4xl font-extrabold text-[#2C1A11] font-['Outfit'] tabular-nums mb-1">
              {STUDIO_INFO.projectsCompleted}
            </div>
            <div className="text-xs sm:text-sm text-[#5C4030] font-medium">Proyek Web &amp; App Selesai</div>
          </div>
          <div>
            <div className="text-2xl sm:text-4xl font-extrabold text-[#8B4E24] font-['Outfit'] tabular-nums mb-1">
              {STUDIO_INFO.clientSatisfaction}
            </div>
            <div className="text-xs sm:text-sm text-[#5C4030] font-medium">Tingkat Kepuasan Klien</div>
          </div>
          <div>
            <div className="text-2xl sm:text-4xl font-extrabold text-[#2C1A11] font-['Outfit'] tabular-nums mb-1">
              {STUDIO_INFO.yearsExperience}
            </div>
            <div className="text-xs sm:text-sm text-[#5C4030] font-medium">Pengalaman Industri Digital</div>
          </div>
          <div>
            <div className="text-2xl sm:text-4xl font-extrabold text-[#3E6B38] font-['Outfit'] tabular-nums mb-1">
              100%
            </div>
            <div className="text-xs sm:text-sm text-[#5C4030] font-medium">Responsif &amp; Bergaransi</div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
