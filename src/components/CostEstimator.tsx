import React, { useState, useMemo } from 'react';
import { 
  Calculator, 
  Sparkles, 
  Check, 
  MessageCircle, 
  Copy, 
  CheckCheck, 
  Clock, 
  Tag, 
  Layers, 
  ShieldCheck 
} from 'lucide-react';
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
    
    let totalBase = base.basePrice * scale.multiplier;
    let addonsTotal = 0;

    selectedAddons.forEach((addonId) => {
      const addon = availableAddons.find((a) => a.id === addonId);
      if (addon) addonsTotal += addon.price;
    });

    let total = totalBase + addonsTotal;
    let days = base.baseDays + scale.extraDays;

    if (isUrgent) {
      total *= 1.2; // 20% surcharge for expedited rush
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
    <section id="kalkulator" className="py-20 lg:py-28 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-3 border border-emerald-500/20">
            <Calculator className="w-3.5 h-3.5" />
            <span>Kalkulator Proyek Interaktif</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
            Hitung Perkiraan Biaya & Waktu Pengerjaan
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2">
            Sesuaikan jenis proyek dan fitur yang Anda inginkan untuk mendapatkan simulasi anggaran transparan sebelum konsultasi bersama tim Geccko Creator.
          </p>
        </div>

        {/* Calculator Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Config Options (7 cols) */}
          <div className="lg:col-span-7 space-y-6">
            {/* Step 1: Project Type */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800">
              <label className="block text-xs font-bold text-emerald-400 uppercase tracking-wider mb-3">
                1. Pilih Tipe Proyek
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {(Object.keys(projectBaseMap) as ProjectType[]).map((type) => {
                  const info = projectBaseMap[type];
                  const isSelected = projectType === type;
                  return (
                    <button
                      key={type}
                      id={`type-btn-${type}`}
                      onClick={() => setProjectType(type)}
                      className={`p-3.5 rounded-xl text-left border transition-all ${
                        isSelected
                          ? 'bg-emerald-500/15 border-emerald-500 text-white shadow-sm shadow-emerald-500/20'
                          : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div className="text-xs font-bold font-['Space_Grotesk'] flex items-center justify-between">
                        <span>{info.name}</span>
                        {isSelected && <Check className="w-3.5 h-3.5 text-emerald-400" />}
                      </div>
                      <div className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                        {info.desc}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 2: Scale of Project */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800">
              <label className="block text-xs font-bold text-teal-400 uppercase tracking-wider mb-3">
                2. Estimasi Jumlah Halaman / Modul
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {(['standard', 'medium', 'large'] as const).map((scaleKey) => {
                  const scale = scaleMultiplier[scaleKey];
                  const isSelected = pageScale === scaleKey;
                  return (
                    <button
                      key={scaleKey}
                      id={`scale-btn-${scaleKey}`}
                      onClick={() => setPageScale(scaleKey)}
                      className={`p-3 rounded-xl text-center border text-xs transition-all ${
                        isSelected
                          ? 'bg-teal-500/15 border-teal-500 text-white font-semibold'
                          : 'bg-slate-950/60 border-slate-800/80 text-slate-300 hover:border-slate-700'
                      }`}
                    >
                      <div>{scaleKey === 'standard' ? '1 - 5 Halaman' : scaleKey === 'medium' ? '6 - 10 Halaman' : '10+ Halaman'}</div>
                      <div className="text-[10px] text-slate-400 mt-0.5">
                        {scaleKey === 'standard' ? 'Cakupan Ringkas' : scaleKey === 'medium' ? 'Cakupan Menengah' : 'Kompleks & Penuh'}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Step 3: Add-on Features */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800">
              <label className="block text-xs font-bold text-cyan-400 uppercase tracking-wider mb-3">
                3. Fitur Tambahan yang Diinginkan (Opsional)
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {availableAddons.map((addon) => {
                  const isChecked = selectedAddons.includes(addon.id);
                  return (
                    <div
                      key={addon.id}
                      onClick={() => toggleAddon(addon.id)}
                      className={`p-3 rounded-xl border text-xs cursor-pointer transition-all flex items-start gap-2.5 ${
                        isChecked
                          ? 'bg-cyan-500/10 border-cyan-500/70 text-white'
                          : 'bg-slate-950/40 border-slate-800/80 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className={`w-4 h-4 rounded mt-0.5 flex items-center justify-center border transition-colors shrink-0 ${
                        isChecked ? 'bg-cyan-500 border-cyan-400 text-black' : 'border-slate-700 bg-slate-900'
                      }`}>
                        {isChecked && <Check className="w-3 h-3 stroke-[3]" />}
                      </div>
                      <div>
                        <div className="font-semibold text-slate-200">{addon.label}</div>
                        <div className="text-[11px] text-slate-400 mt-0.5">{addon.description}</div>
                        <div className="text-[10px] font-mono text-cyan-400 mt-1">+{formatRupiah(addon.price)}</div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Step 4: Urgency Timeline */}
            <div className="p-4 rounded-xl bg-slate-900/50 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Clock className="w-4 h-4 text-amber-400" />
                <div>
                  <div className="text-xs font-bold text-white">Jadwal Pengerjaan Kilat / Prioritas</div>
                  <div className="text-[11px] text-slate-400">Pengerjaan diprioritaskan dengan lembur tim (+20% biaya, waktu 35% lebih cepat)</div>
                </div>
              </div>
              <button
                id="toggle-urgent-btn"
                onClick={() => setIsUrgent(!isUrgent)}
                className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 ease-in-out focus:outline-none ${
                  isUrgent ? 'bg-amber-500' : 'bg-slate-800'
                }`}
              >
                <span
                  className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-lg ring-0 transition duration-200 ease-in-out ${
                    isUrgent ? 'translate-x-5' : 'translate-x-0'
                  }`}
                />
              </button>
            </div>
          </div>

          {/* Right Column: Output Card (5 cols sticky) */}
          <div className="lg:col-span-5 lg:sticky lg:top-24">
            <div className="p-6 sm:p-7 rounded-2xl bg-gradient-to-b from-slate-900 to-[#0c111e] border-2 border-emerald-500/40 shadow-2xl shadow-emerald-950/30">
              <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-5">
                <div className="flex items-center gap-2">
                  <Tag className="w-4 h-4 text-emerald-400" />
                  <span className="text-xs font-bold uppercase tracking-wider text-slate-300">Ringkasan Estimasi</span>
                </div>
                <span className="text-[10px] font-semibold text-emerald-400 bg-emerald-500/10 px-2.5 py-0.5 rounded-full border border-emerald-500/20">
                  Transparan & Fleksibel
                </span>
              </div>

              {/* Price Display */}
              <div className="mb-6">
                <div className="text-xs text-slate-400 mb-1">Perkiraan Rentang Anggaran:</div>
                <div className="text-2xl sm:text-3xl font-extrabold text-white font-['Space_Grotesk'] leading-tight text-emerald-400">
                  {formatRupiah(calculation.minEstimate)}
                </div>
                <div className="text-xs text-slate-400 mt-1">
                  s/d <strong className="text-slate-200 font-semibold">{formatRupiah(calculation.maxEstimate)}</strong>
                </div>
              </div>

              {/* Specs Breakdown */}
              <div className="space-y-3 py-3 border-y border-slate-800/80 text-xs mb-6">
                <div className="flex justify-between items-center text-slate-300">
                  <span className="text-slate-400">Tipe Proyek:</span>
                  <span className="font-semibold text-right max-w-[200px] truncate">{calculation.baseName}</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span className="text-slate-400">Skala Halaman:</span>
                  <span className="font-medium text-right">{scaleMultiplier[pageScale].label.split('(')[0]}</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span className="text-slate-400">Fitur Ekstra Terpilih:</span>
                  <span className="font-medium text-emerald-400">{selectedAddons.length} Fitur</span>
                </div>
                <div className="flex justify-between items-center text-slate-300">
                  <span className="text-slate-400">Estimasi Durasi:</span>
                  <span className="font-semibold text-teal-300">~{calculation.days} Hari Kerja</span>
                </div>
              </div>

              {/* Guarantees */}
              <div className="space-y-1.5 mb-6 text-[11px] text-slate-400">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Termasuk domain, SSL, dan hosting tahun pertama</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Garansi perbaikan bug & pendampingan teknis gratis</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="space-y-2.5">
                <button
                  id="btn-send-estimate-wa"
                  onClick={handleSendWhatsApp}
                  className="w-full py-3 px-4 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-400 hover:from-emerald-300 hover:to-teal-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01] active:scale-[0.99]"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Kirim Spek Ini ke WhatsApp Geccko</span>
                </button>

                <button
                  id="btn-copy-estimate-summary"
                  onClick={handleCopySummary}
                  className="w-full py-2.5 px-4 rounded-xl text-xs font-semibold text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-800 border border-slate-700/80 flex items-center justify-center gap-2 transition-colors"
                >
                  {copied ? (
                    <>
                      <CheckCheck className="w-4 h-4 text-emerald-400" />
                      <span className="text-emerald-400">Tersalin ke Clipboard!</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" />
                      <span>Salin Ringkasan Estimasi</span>
                    </>
                  )}
                </button>
              </div>

              <div className="text-[10px] text-slate-500 text-center mt-3">
                *Harga final dapat disesuaikan kembali setelah diskusi detail spesifikasi teknis.
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
