import React, { useEffect, useState } from 'react';
import { Home, Briefcase, FolderKanban, Calculator, MessageCircle } from 'lucide-react';
import { motion } from 'motion/react';

export const MobileBottomNav: React.FC = () => {
  const [activeTab, setActiveTab] = useState('beranda');

  const tabs = [
    { id: 'beranda', label: 'Beranda', href: '#beranda', icon: Home },
    { id: 'layanan', label: 'Layanan', href: '#layanan', icon: Briefcase },
    { id: 'proyek', label: 'Proyek', href: '#proyek', icon: FolderKanban },
    { id: 'kalkulator', label: 'Hitung', href: '#kalkulator', icon: Calculator },
    { id: 'kontak', label: 'Kontak', href: '#kontak', icon: MessageCircle },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY + 260;
      const sections = ['beranda', 'layanan', 'proyek', 'kalkulator', 'kontak'];

      for (const id of sections) {
        const el = document.getElementById(id);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveTab(id);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const handleSelect = (id: string, href: string) => {
    setActiveTab(id);
    const el = document.querySelector(href);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <nav
      id="mobile-bottom-nav"
      aria-label="Navigasi Mobile"
      className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#FFFDF9]/95 backdrop-blur-md border-t border-[#E4D3C0] shadow-[0_-4px_20px_rgba(44,26,17,0.06)]"
    >
      <div className="grid grid-cols-5 items-center h-14 max-w-md mx-auto px-1">
        {tabs.map((tab) => {
          const Icon = tab.icon;
          const isActive = activeTab === tab.id;
          return (
            <motion.button
              key={tab.id}
              id={`bottom-nav-${tab.id}`}
              type="button"
              whileTap={{ scale: 0.92 }}
              onClick={() => handleSelect(tab.id, tab.href)}
              className={`relative flex flex-col items-center justify-center min-h-[44px] py-1 rounded-xl transition-colors cursor-pointer ${
                isActive ? 'text-[#8B4E24]' : 'text-[#8A6A56] hover:text-[#2C1A11]'
              }`}
            >
              {isActive && (
                <motion.span
                  layoutId="mobileBottomTabIndicator"
                  transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                  className="absolute top-0.5 w-7 h-0.5 rounded-full bg-[#8B4E24]"
                />
              )}
              <Icon className={`w-5 h-5 ${isActive ? 'stroke-[2.2]' : 'stroke-[1.75]'}`} />
              <span className={`text-[10px] mt-0.5 tracking-tight whitespace-nowrap ${isActive ? 'font-bold' : 'font-medium'}`}>
                {tab.label}
              </span>
            </motion.button>
          );
        })}
      </div>
    </nav>
  );
};
