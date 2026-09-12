import React from 'react';
import { 
  Sparkles, 
  ArrowUp, 
  MessageCircle, 
  Mail, 
  Github, 
  Globe, 
  Heart 
} from 'lucide-react';
import { STUDIO_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#070b13] border-t border-slate-800/80 pt-16 pb-12 text-slate-400 text-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800/80">
          {/* Col 1 & 2: Brand & Mission (2 cols) */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-emerald-400 to-teal-600 flex items-center justify-center text-black font-black text-base font-['Space_Grotesk'] shadow-md shadow-emerald-500/20">
                G
              </div>
              <span className="text-xl font-bold text-white tracking-tight font-['Space_Grotesk']">
                Geccko <span className="text-emerald-400">Creator</span>
              </span>
            </div>

            <p className="text-slate-300 leading-relaxed max-w-sm">
              Studio kreatif digital yang berfokus pada jasa pembuatan website dan aplikasi modern, berkinerja tinggi, responsif, dan dirancang khusus untuk memajukan bisnis Anda.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
                title="WhatsApp"
              >
                <MessageCircle className="w-4 h-4" />
              </a>
              <a
                href={`mailto:${STUDIO_INFO.email}`}
                className="p-2 rounded-lg bg-slate-900 border border-slate-800 text-slate-300 hover:text-emerald-400 hover:border-emerald-500/30 transition-colors"
                title="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
              <span className="text-[11px] text-emerald-400 bg-emerald-500/10 px-2.5 py-1 rounded-full border border-emerald-500/20 font-medium">
                {STUDIO_INFO.statusText}
              </span>
            </div>
          </div>

          {/* Col 3: Layanan */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-['Space_Grotesk']">
              Layanan Utama
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#layanan" className="hover:text-emerald-400 transition-colors">Website Bisnis & Profile</a></li>
              <li><a href="#layanan" className="hover:text-emerald-400 transition-colors">Aplikasi Web & SaaS</a></li>
              <li><a href="#layanan" className="hover:text-emerald-400 transition-colors">Toko Online (E-Commerce)</a></li>
              <li><a href="#layanan" className="hover:text-emerald-400 transition-colors">Aplikasi Mobile & PWA</a></li>
              <li><a href="#layanan" className="hover:text-emerald-400 transition-colors">Desain UI/UX Figma</a></li>
            </ul>
          </div>

          {/* Col 4: Navigasi */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-['Space_Grotesk']">
              Navigasi Cepat
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li><a href="#beranda" className="hover:text-emerald-400 transition-colors">Beranda</a></li>
              <li><a href="#proyek" className="hover:text-emerald-400 transition-colors">Galeri Proyek</a></li>
              <li><a href="#kalkulator" className="hover:text-emerald-400 transition-colors">Kalkulator Estimasi Biaya</a></li>
              <li><a href="#alur-kerja" className="hover:text-emerald-400 transition-colors">Alur Kerja Kami</a></li>
              <li><a href="#paket" className="hover:text-emerald-400 transition-colors">Paket Investasi</a></li>
              <li><a href="#kontak" className="hover:text-emerald-400 transition-colors">Konsultasi Gratis</a></li>
            </ul>
          </div>

          {/* Col 5: Standar Kualitas */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider font-['Space_Grotesk']">
              Standar Kualitas
            </h4>
            <ul className="space-y-2 text-slate-400">
              <li className="flex items-center gap-1.5 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                <span>100% Responsif Multi-Device</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-teal-400" />
                <span>PageSpeed Grade 95+</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                <span>Clean Architecture Code</span>
              </li>
              <li className="flex items-center gap-1.5 text-slate-300">
                <span className="w-1.5 h-1.5 rounded-full bg-amber-400" />
                <span>Garansi Bebas Bug</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-slate-400 text-xs">
          <div>
            © {new Date().getFullYear()} <strong className="text-slate-200">Geccko Creator</strong>. Hak Cipta Dilindungi Undang-Undang.
          </div>

          <div className="flex items-center gap-6">
            <span>Dibuat dengan kode bersih & performa tinggi</span>
            <button
              id="scroll-to-top-btn"
              onClick={scrollToTop}
              className="p-2 rounded-lg bg-slate-900 hover:bg-slate-800 text-slate-300 hover:text-white border border-slate-800 transition-colors flex items-center gap-1.5 text-[11px]"
              title="Kembali ke atas"
            >
              <span>Atas</span>
              <ArrowUp className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
