import React, { useState, useEffect } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';
import { BRAND_ASSETS } from '../data/portfolioData';

interface NavbarProps {
  onOpenContact?: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenContact }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('beranda');
  const [logoError, setLogoError] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 24);

      const sections = ['beranda', 'layanan', 'proyek', 'kalkulator', 'alur-kerja', 'paket', 'kontak'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Beranda', href: '#beranda', id: 'beranda' },
    { name: 'Layanan', href: '#layanan', id: 'layanan' },
    { name: 'Proyek', href: '#proyek', id: 'proyek' },
    { name: 'Kalkulator', href: '#kalkulator', id: 'kalkulator' },
    { name: 'Harga', href: '#paket', id: 'paket' },
  ];

  const handleNavClick = (href: string) => {
    const element = document.querySelector(href);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      id="main-navbar"
      className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-200 ${
        isScrolled
          ? 'bg-[#FBF7F2]/95 backdrop-blur-md border-b border-[#E4D3C0] py-2 lg:py-3'
          : 'bg-[#FBF7F2]/85 backdrop-blur-sm border-b border-[#E4D3C0]/50 lg:border-transparent py-2 lg:py-4'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-8 h-10 lg:h-auto">
          {/* Zone 1: Brand Wordmark & Square Logo */}
          <a
            href="#beranda"
            id="brand-logo-link"
            className="flex items-center gap-2.5 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B4E24] rounded-lg whitespace-nowrap shrink-0"
            onClick={(e) => {
              e.preventDefault();
              handleNavClick('#beranda');
            }}
          >
            {!logoError ? (
              <img
                src={BRAND_ASSETS.logoSquare}
                alt="Logo Geccko Creator"
                className="w-8 h-8 lg:w-9 lg:h-9 rounded-xl object-cover border border-[#DECBB6] shadow-xs group-hover:scale-105 transition-transform duration-200"
                referrerPolicy="no-referrer"
                onError={() => setLogoError(true)}
              />
            ) : (
              <div className="w-8 h-8 lg:w-9 lg:h-9 rounded-xl bg-[#8B4E24] flex items-center justify-center text-[#FFFDF9] font-bold text-base font-['Outfit']">
                G
              </div>
            )}
            <span className="text-base lg:text-lg font-bold text-[#2C1A11] tracking-tight font-['Outfit'] whitespace-nowrap shrink-0">
              Geccko <span className="text-[#8B4E24]">Creator</span>
            </span>
          </a>

          {/* Zone 2: Clean Typographic Nav Links (Desktop) */}
          <nav className="hidden lg:flex items-center gap-7" aria-label="Navigasi Utama">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  id={`nav-link-${link.id}`}
                  onClick={() => handleNavClick(link.href)}
                  className={`relative py-1 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B4E24] rounded ${
                    isActive
                      ? 'text-[#8B4E24] font-semibold'
                      : 'text-[#5C4030] hover:text-[#2C1A11]'
                  }`}
                >
                  <span>{link.name}</span>
                  {isActive && (
                    <motion.span
                      layoutId="desktopNavUnderline"
                      transition={{ type: 'spring', stiffness: 400, damping: 32 }}
                      className="absolute bottom-0 left-0 right-0 h-0.5 bg-[#8B4E24] rounded-full"
                    />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Zone 3: Single Primary Action */}
          <div className="flex items-center shrink-0">
            <motion.button
              id="navbar-cta-btn"
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                if (onOpenContact) {
                  onOpenContact();
                } else {
                  handleNavClick('#kontak');
                }
              }}
              className="inline-flex items-center gap-1.5 px-3.5 lg:px-4 min-h-[40px] lg:min-h-[38px] text-xs font-semibold text-[#FFFDF9] bg-[#8B4E24] hover:bg-[#733E1A] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B4E24] focus-visible:ring-offset-2"
            >
              <span>Mulai Proyek</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </motion.button>
          </div>
        </div>
      </div>
    </header>
  );
};
