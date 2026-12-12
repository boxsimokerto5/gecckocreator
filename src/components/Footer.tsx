import React, { useState } from 'react';
import { ArrowUp, MessageCircle, Mail } from 'lucide-react';
import { BRAND_ASSETS, STUDIO_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const [logoError, setLogoError] = useState(false);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#24140C] border-t border-[#3E2417] pt-16 pb-12 text-[#D6C2B0] text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-[#3E2417]">
          {/* Col 1 & 2: Brand & Mission */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              {!logoError ? (
                <img
                  src={BRAND_ASSETS.logoSquare}
                  alt="Logo Geccko Creator"
                  className="w-9 h-9 rounded-xl object-cover border border-[#563827]"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                />
              ) : (
                <div className="w-9 h-9 rounded-xl bg-[#8B4E24] flex items-center justify-center text-[#FFFDF9] font-extrabold text-base font-['Outfit']">
                  G
                </div>
              )}
              <span className="text-xl font-bold text-[#FFFDF9] tracking-tight font-['Outfit']">
                Geccko <span className="text-[#E7B67D]">Creator</span>
              </span>
            </div>

            <p className="text-[#C8B29F] leading-relaxed max-w-sm">
              Studio kreatif digital yang berfokus pada jasa pembuatan website dan aplikasi modern, berkinerja tinggi, responsif, dan dirancang khusus untuk memajukan bisnis Anda.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg bg-[#331D12] border border-[#4D2F20] text-[#E7B67D] hover:bg-[#462B1D] transition-colors"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="p-2.5 rounded-lg bg-[#331D12] border border-[#4D2F20] text-[#E7B67D] hover:bg-[#462B1D] transition-colors"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <span className="text-xs text-[#E7B67D] font-medium">
                {STUDIO_INFO.statusText}
              </span>
            </div>
          </div>

          {/* Col 3: Layanan */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#FFFDF9] tracking-wide font-['Outfit']">
              Layanan Utama
            </h4>
            <ul className="space-y-2 text-[#C8B29F]">
              <li><a href="#layanan" className="hover:text-[#E7B67D] transition-colors">Website Bisnis &amp; Profile</a></li>
              <li><a href="#layanan" className="hover:text-[#E7B67D] transition-colors">Aplikasi Web &amp; SaaS</a></li>
              <li><a href="#layanan" className="hover:text-[#E7B67D] transition-colors">Toko Online (E-Commerce)</a></li>
              <li><a href="#layanan" className="hover:text-[#E7B67D] transition-colors">Aplikasi Mobile &amp; PWA</a></li>
              <li><a href="#layanan" className="hover:text-[#E7B67D] transition-colors">Desain UI/UX Figma</a></li>
            </ul>
          </div>

          {/* Col 4: Navigasi */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#FFFDF9] tracking-wide font-['Outfit']">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-[#C8B29F]">
              <li><a href="#beranda" className="hover:text-[#E7B67D] transition-colors">Beranda</a></li>
              <li><a href="#proyek" className="hover:text-[#E7B67D] transition-colors">Galeri Proyek</a></li>
              <li><a href="#kalkulator" className="hover:text-[#E7B67D] transition-colors">Kalkulator Estimasi Biaya</a></li>
              <li><a href="#alur-kerja" className="hover:text-[#E7B67D] transition-colors">Alur Kerja Kami</a></li>
              <li><a href="#paket" className="hover:text-[#E7B67D] transition-colors">Paket Investasi</a></li>
              <li><a href="#kontak" className="hover:text-[#E7B67D] transition-colors">Konsultasi Gratis</a></li>
            </ul>
          </div>

          {/* Col 5: Standar Kualitas */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-[#FFFDF9] tracking-wide font-['Outfit']">
              Standar Kualitas
            </h4>
            <ul className="space-y-2 text-[#C8B29F]">
              <li>100% Responsif Multi-Device</li>
              <li>PageSpeed Grade 95+</li>
              <li>Clean Architecture Code</li>
              <li>Garansi Bebas Bug</li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-[#A88872] text-xs">
          <div>
            &copy; {new Date().getFullYear()} <strong className="text-[#FFFDF9]">Geccko Creator</strong>. Hak Cipta Dilindungi Undang-Undang.
          </div>

          <div className="flex items-center gap-6">
            <span>{STUDIO_INFO.location} · Studio Pengembangan Website &amp; Aplikasi</span>
            <button
              id="scroll-to-top-btn"
              onClick={scrollToTop}
              className="px-3 py-2 rounded-lg bg-[#331D12] hover:bg-[#462B1D] text-[#F3E9DC] border border-[#4D2F20] transition-colors flex items-center gap-1.5 text-[11px] cursor-pointer"
              title="Kembali ke atas"
            >
              <span>Atas</span>
              <ArrowUp className="w-3.5 h-3.5 text-[#E7B67D]" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
