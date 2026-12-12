import React, { useState, useMemo } from 'react';
import {
  Check,
  MessageCircle,
  Copy,
  CheckCheck,
  Clock,
  Tag,
  ShieldCheck,
} from 'lucide-react';
import { motion } from 'motion/react';
import { STUDIO_INFO } from '../data/portfolioData';

type ProjectType = 'landing' | 'company' | 'ecommerce' | 'webapp' | 'mobile';

interface AddonOption {
  id: string;
  label: string;
  description: string;
  price: number;
}

export const CostEstimator: React.FC = () => {
  const [projectType, setProjectType] = useState<ProjectType>('company');
  const [pageScale, setPageScale] = useState<'standard' | 'medium' | 'large'>('standard');
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['cms', 'seo']);
  const [isUrgent, setIsUrgent] = useState<boolean>(false);
  const [copied, setCopied] = useState<boolean>(false);

  const projectBaseMap: Record<ProjectType, { name: string; basePrice: number; baseDays: number; desc: string }> = {
    landing: {
      name: 'Landing Page Fokus Konversi',
      basePrice: 2000000,
      baseDays: 5,
      desc: '1 halaman panjang interaktif untuk promosi produk atau event.',
    },
    company: {
      name: 'Company Profile & Web Bisnis',
      basePrice: 3800000,
      baseDays: 10,
      desc: 'Website representasi kredibilitas perusahaan dengan navigasi lengkap.',
    },
    ecommerce: {
      name: 'Toko Online (E-Commerce Mandiri)',
      basePrice: 5200000,
      baseDays: 16,
      desc: 'Katalog produk, keranjang belanja, checkout, dan manajemen pesanan.',
    },
    webapp: {
      name: 'Aplikasi Web & SaaS Kustom',
      basePrice: 8000000,
      baseDays: 25,
      desc: 'Sistem informasi, dashboard data, POS kasir, atau platform multi-user.',
    },
    mobile: {
      name: 'Aplikasi Mobile & PWA',
      basePrice: 9500000,
      baseDays: 30,
      desc: 'Aplikasi smartphone responsif dengan pengalaman sentuhan native.',
    },
  };

  const scaleMultiplier = {
    standard: { label: 'Skala Standar (1 - 5 Halaman/Modul)', multiplier: 1.0, extraDays: 0 },
    medium: { label: 'Skala Menengah (6 - 10 Halaman/Modul)', multiplier: 1.35, extraDays: 4 },
    large: { label: 'Skala Komprehensif (10+ Halaman/Modul)', multiplier: 1.75, extraDays: 8 },
  };

  const availableAddons: AddonOption[] = [
    { id: 'cms', label: 'Panel Admin CMS Mandiri', description: 'Bisa edit tulisan dan upload foto sendiri tanpa koding', price: 900000 },
    { id: 'payment', label: 'Integrasi Payment Gateway', description: 'Pembayaran otomatis QRIS, Virtual Account, & E-Wallet', price: 1200000 },
    { id: 'wa-gateway', label: 'Notifikasi Otomatis WhatsApp', description: 'Kirim notifikasi pesanan/invoice langsung ke WA klien', price: 950000 },
    { id: 'seo', label: 'Optimasi SEO Lanjutan & Index Google', description: 'Setup metadata lengkap, sitemap, dan Google Search Console', price: 650000 },
    { id: 'multilang', label: 'Dukungan Multi-Bahasa (ID & EN)', description: 'Peralihan bahasa cepat untuk jangkauan pasar internasional', price: 800000 },
    { id: 'figma', label: 'Desain UI/UX Eksklusif Figma', description: 'Prototipe interaktif high-fidelity sebelum pengkodean', price: 1000000 },
  ];

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const calculation = useMemo(() => {
    const base = projectBaseMap[projectType];
    const scale = scaleMultiplier[pageScale];

    const totalBase = base.basePrice * scale.multiplier;
    let addonsTotal = 0;

    selectedAddons.forEach((addonId) => {
      const addon = availableAddons.find((a) => a.id === addonId);
      if (addon) addonsTotal += addon.price;
    });

    let total = totalBase + addonsTotal;
    let days = base.baseDays + scale.extraDays;

    if (isUrgent) {
      total *= 1.2;
      days = Math.max(3, Math.round(days * 0.65));
    }

    const minEstimate = Math.round((total * 0.95) / 100000) * 100000;
    const maxEstimate = Math.round((total * 1.1) / 100000) * 100000;

    return {
      minEstimate,
      maxEstimate,
      days,
      baseName: base.name,
      scaleName: scale.label,
    };
  }, [projectType, pageScale, selectedAddons, isUrgent]);

  const formatRupiah = (num: number) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      maximumFractionDigits: 0,
    }).format(num);
  };

  const generateSummaryText = () => {
    const selectedAddonNames = selectedAddons
      .map((id) => availableAddons.find((a) => a.id === id)?.label)
      .filter(Boolean)
      .join(', ');

    return `Halo Geccko Creator, saya telah menghitung estimasi proyek melalui website Anda:\n\n` +
      `📌 *Jenis Proyek:* ${calculation.baseName}\n` +
      `📄 *Cakupan:* ${calculation.scaleName}\n` +
      `⚡ *Fitur Tambahan:* ${selectedAddonNames || 'Tanpa fitur tambahan'}\n` +
      `⏱️ *Prioritas Waktu:* ${isUrgent ? 'Kilat / Prioritas' : 'Jadwal Standar'}\n` +
      `💰 *Estimasi Anggaran:* ${formatRupiah(calculation.minEstimate)} - ${formatRupiah(calculation.maxEstimate)}\n` +
      `🗓️ *Perkiraan Pengerjaan:* ~${calculation.days} Hari Kerja\n\n` +
      `Mohon info ketersediaan jadwal untuk diskusi lebih lanjut. Terima kasih!`;
  };

  const handleSendWhatsApp = () => {
    const message = encodeURIComponent(generateSummaryText());
    window.open(`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  const handleCopySummary = () => {
    navigator.clipboard.writeText(generateSummaryText());
    setCopied(true);
    setTimeout(() => setCopied(false), 2500);
  };

  return (
    <section id="kalkulator" className="py-16 lg:py-28 relative bg-[#F3E9DC] border-y border-[#E4D3C0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#8B4E24] mb-2">
            Kalkulator Proyek Interaktif
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2C1A11] tracking-tight font-['Outfit'] text-balance">
            Hitung Perkiraan Biaya &amp; Waktu Pengerjaan
          </h2>
          <p className="text-sm sm:text-base text-[#5C4030] mt-2">
            Sesuaikan jenis proyek dan fitur yang Anda inginkan untuk mendapatkan simulasi anggaran transparan sebelum konsultasi bersama tim Geccko Creator.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Column: Config Options (7 cols) */}
          <div className="lg:col-span-7 space-y-5">
            {/* Step 1: Project Type */}
            <div className="p-5 sm:p-6 rounded-3xl bg-[#FFFDF9] border border-[#E4D3C0]">
              <div className="text-xs font-bold text-[#8B4E24] mb-3.5">
                1. Pilih Tipe Proyek
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(Object.keys(projectBaseMap) as ProjectType[]).map((type) => {
                  const info = projectBaseMap[type];
                  const isSelected = projectType === type;
                  return (
                    <motion.button
                      key={type}
                      id={`type-btn-${type}`}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setProjectType(type)}
                      className={`p-3.5 min-h-[54px] rounded-2xl text-left border transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#F3E9DC] border-[#8B4E24] text-[#2C1A11]'
                          : 'bg-[#FBF7F2] border-[#E4D3C0] text-[#5C4030] hover:border-[#C8A689]'
                      }`}
                    >
                      <div className="text-xs font-bold font-['Outfit'] flex items-center justify-between gap-2 text-[#2C1A11]">
                        <span>{info.name}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-[#8B4E24] shrink-0" />}
                      </div>
                      <div className="text-[11px] text-[#8A6A56] mt-1 line-clamp-2">
                        {info.desc}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Scale of Project */}
            <div className="p-5 sm:p-6 rounded-3xl bg-[#FFFDF9] border border-[#E4D3C0]">
              <div className="text-xs font-bold text-[#8B4E24] mb-3.5">
                2. Estimasi Jumlah Halaman / Modul
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(['standard', 'medium', 'large'] as const).map((scaleKey) => {
                  const isSelected = pageScale === scaleKey;
                  return (
                    <motion.button
                      key={scaleKey}
                      id={`scale-btn-${scaleKey}`}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => setPageScale(scaleKey)}
                      className={`p-3 min-h-[52px] rounded-2xl text-center border text-xs transition-colors cursor-pointer ${
                        isSelected
                          ? 'bg-[#F3E9DC] border-[#8B4E24] text-[#2C1A11] font-semibold'
                          : 'bg-[#FBF7F2] border-[#E4D3C0] text-[#5C4030] hover:border-[#C8A689]'
                      }`}
                    >
                      <div className="font-bold text-[#2C1A11] tabular-nums">
                        {scaleKey === 'standard' ? '1 - 5 Halaman' : scaleKey === 'medium' ? '6 - 10 Halaman' : '10+ Halaman'}
                      </div>
                      <div className="text-[11px] text-[#8A6A56] mt-0.5">
                        {scaleKey === 'standard' ? 'Cakupan Ringkas' : scaleKey === 'medium' ? 'Cakupan Menengah' : 'Kompleks & Penuh'}
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Add-on Features */}
            <div className="p-5 sm:p-6 rounded-3xl bg-[#FFFDF9] border border-[#E4D3C0]">
              <div className="text-xs font-bold text-[#8B4E24] mb-3.5">
                3. Fitur Tambahan yang Diinginkan (Opsional)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {availableAddons.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <motion.button
                      type="button"
                      key={addon.id}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3.5 min-h-[56px] rounded-2xl border text-left text-xs cursor-pointer transition-colors flex items-start gap-2.5 ${
                        isChecked
                          ? 'bg-[#F3E9DC] border-[#8B4E24] text-[#2C1A11]'
                          : 'bg-[#FBF7F2] border-[#E4D3C0] text-[#5C4030] hover:border-[#C8A689]'
                      }`}
                    >
                      <div
                        className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center border transition-colors shrink-0 ${
                          isChecked ? 'bg-[#8B4E24] border-[#8B4E24] text-[#FFFDF9]' : 'border-[#C8A689] bg-[#FFFDF9]'
                        }`}
                      >
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <div>
                        <div className="font-semibold text-[#2C1A11]">{addon.label}</div>
                        <div className="text-[11px] text-[#8A6A56] mt-0.5">{addon.description}</div>
                        <div className="text-[11px] font-mono text-[#8B4E24] font-semibold mt-1 tabular-nums">
                          +{formatRupiah(addon.price)}
                        </div>
                      </div>
                    </motion.button>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Urgency Timeline */}
            <div className="p-4 rounded-2xl bg-[#FFFDF9] border border-[#DECBB6] flex items-center justify-between gap-4">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-[#8B4E24] shrink-0" />
                <div>
                  <div className="text-xs font-bold text-[#2C1A11]">Jadwal Pengerjaan Kilat / Prioritas</div>
                  <div className="text-[11px] text-[#5C4030]">
                    Pengerjaan diprioritaskan (+20% biaya, waktu 35% lebih cepat)
                  </div>
                </div>
              </div>
              <button
                id="toggle-urgent-btn"
                type="button"
                role="switch"
                aria-checked={isUrgent}
                onClick={() => setIsUrgent(!isUrgent)}
                className={`relative inline-flex h-7 w-12 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#8B4E24] ${
                  isUrgent ? 'bg-[#8B4E24]' : 'bg-[#D5BEAA]'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-6 w-6 transform rounded-full bg-[#FFFDF9] shadow-sm transition duration-200 ${
                    isUrgent ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Right Column: Output Card (5 cols sticky) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="p-6 sm:p-7 rounded-3xl bg-[#FFFDF9] border-2 border-[#8B4E24] shadow-sm">
              <div className="flex items-center justify-between border-b border-[#EFE3D4] pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-[#8B4E24]" />
                  <span className="text-xs font-bold tracking-wide text-[#2C1A11]">Ringkasan Estimasi</span>
                </div>
                <span className="text-xs font-medium text-[#8B4E24]">
                  Transparan &amp; Fleksibel
                </span>
              </div>

              <div className="mb-6">
                <div className="text-xs text-[#8A6A56] mb-1">Perkiraan Rentang Anggaran:</div>
                <motion.div
                  key={`${calculation.minEstimate}-${calculation.maxEstimate}`}
                  initial={{ opacity: 0.6, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-2xl sm:text-3xl font-extrabold text-[#8B4E24] font-['Outfit'] leading-tight tabular-nums"
                >
                  {formatRupiah(calculation.minEstimate)}
                </motion.div>
                <div className="text-xs text-[#5C4030] mt-1 tabular-nums">
                  s/d <strong className="text-[#2C1A11] font-semibold">{formatRupiah(calculation.maxEstimate)}</strong>
                </div>
              </div>

              <div className="space-y-3 py-3.5 border-y border-[#EFE3D4] text-xs mb-6">
                <div className="flex justify-between items-center text-[#5C4030]">
                  <span className="text-[#8A6A56]">Tipe Proyek:</span>
                  <span className="font-semibold text-right max-w-[200px] truncate text-[#2C1A11]">
                    {calculation.baseName}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[#5C4030]">
                  <span className="text-[#8A6A56]">Skala Halaman:</span>
                  <span className="font-medium text-right text-[#2C1A11]">
                    {scaleMultiplier[pageScale].label.split('(')[0]}
                  </span>
                </div>
                <div className="flex justify-between items-center text-[#5C4030]">
                  <span className="text-[#8A6A56]">Fitur Ekstra Terpilih:</span>
                  <span className="font-semibold text-[#8B4E24] tabular-nums">{selectedAddons.length} Fitur</span>
                </div>
                <div className="flex justify-between items-center text-[#5C4030]">
                  <span className="text-[#8A6A56]">Estimasi Durasi:</span>
                  <span className="font-semibold text-[#3E6B38] tabular-nums">~{calculation.days} Hari Kerja</span>
                </div>
              </div>

              <div className="space-y-2 mb-6 text-xs text-[#5C4030]">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#3E6B38] shrink-0" />
                  <span>Termasuk domain, SSL, dan hosting tahun pertama</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#3E6B38] shrink-0" />
                  <span>Garansi perbaikan bug &amp; pendampingan teknis gratis</span>
                </div>
              </div>

              <div className="space-y-2.5">
                <motion.button
                  id="btn-send-estimate-wa"
                  whileTap={{ scale: 0.98 }}
                  onClick={handleSendWhatsApp}
                  className="w-full min-h-[46px] px-4 rounded-2xl text-xs font-bold text-[#FFFDF9] bg-[#8B4E24] hover:bg-[#733E1A] flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Kirim Spek Ini ke WhatsApp Geccko</span>
                </motion.button>

                <motion.button
                  id="btn-copy-estimate-summary"
                  whileTap={{ scale: 0.98 }}
                  onClick={handleCopySummary}
                  className="w-full min-h-[44px] px-4 rounded-2xl text-xs font-semibold text-[#2C1A11] bg-[#F3E9DC] hover:bg-[#E7D3BC] border border-[#DECBB6] flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {copied ? (
                    <>
                      <CheckCheck className="w-4 h-4 text-[#3E6B38]" />
                      <span className="text-[#3E6B38] font-bold">Tersalin ke Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Salin Ringkasan Estimasi</span>
                    </>
                  )}
                </motion.button>
              </div>

              <div className="text-[11px] text-[#8A6A56] text-center mt-3">
                *Harga final dapat disesuaikan kembali setelah diskusi detail spesifikasi teknis.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
