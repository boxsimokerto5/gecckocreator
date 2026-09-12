import React, { useState, useEffect } from 'react';
import { 
  Mail, 
  Phone, 
  MessageCircle, 
  Send, 
  CheckCircle2, 
  Copy, 
  CheckCheck, 
  ChevronDown, 
  Sparkles, 
  HelpCircle, 
  MapPin, 
  Clock 
} from 'lucide-react';
import { STUDIO_INFO, FAQS } from '../data/portfolioData';

interface ContactSectionProps {
  selectedServiceOrPlan?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedServiceOrPlan }) => {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    serviceType: 'Pembuatan Website Kustom',
    budget: 'Rp 3 - 7 Juta',
    message: '',
  });

  const [submitted, setSubmitted] = useState(false);
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    if (selectedServiceOrPlan) {
      setFormData((prev) => ({
        ...prev,
        serviceType: selectedServiceOrPlan,
        message: `Halo Geccko Creator, saya tertarik dengan layanan/paket "${selectedServiceOrPlan}".`,
      }));
    }
  }, [selectedServiceOrPlan]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);

    // Auto generate WhatsApp payload as well
    const text = 
      `*Halo Geccko Creator, ada pesan konsultasi baru:*\n\n` +
      `👤 *Nama:* ${formData.name}\n` +
      `📱 *WhatsApp:* ${formData.phone}\n` +
      `✉️ *Email:* ${formData.email || '-'}\n` +
      `🛠️ *Layanan:* ${formData.serviceType}\n` +
      `💰 *Anggaran:* ${formData.budget}\n` +
      `📝 *Kebutuhan Proyek:* ${formData.message}\n`;

    const waUrl = `https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent(text)}`;
    window.open(waUrl, '_blank', 'noopener,noreferrer');
  };

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(STUDIO_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  return (
    <section id="kontak" className="py-20 lg:py-28 relative">
      {/* Background Glow */}
      <div className="absolute top-1/3 right-1/4 w-96 h-96 bg-emerald-500/5 blur-[130px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 text-emerald-400 text-xs font-semibold mb-3 border border-emerald-500/20">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Hubungi Geccko Creator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight font-['Space_Grotesk']">
            Siap Mewujudkan Proyek Digital Anda?
          </h2>
          <p className="text-sm sm:text-base text-slate-400 mt-2">
            Diskusikan ide, kebutuhan fitur, atau tanyakan estimasi gratis bersama kami. Kami akan merespons dalam hitungan jam.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Info & FAQ (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contact Cards */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800 space-y-4">
              <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-2 font-['Space_Grotesk']">
                Kontak Cepat
              </h3>

              {/* WhatsApp Card */}
              <a
                href={`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encodeURIComponent('Halo Geccko Creator, saya ingin konsultasi proyek.')}`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3.5 p-3.5 rounded-xl bg-emerald-500/10 hover:bg-emerald-500/20 border border-emerald-500/30 transition-colors group"
              >
                <div className="w-10 h-10 rounded-lg bg-emerald-500/20 text-emerald-400 flex items-center justify-center shrink-0">
                  <MessageCircle className="w-5 h-5" />
                </div>
                <div className="flex-1">
                  <div className="text-xs text-slate-400">Respon Tercepat (WhatsApp)</div>
                  <div className="text-sm font-bold text-white group-hover:text-emerald-400 transition-colors">
                    {STUDIO_INFO.whatsappDisplay}
                  </div>
                </div>
              </a>

              {/* Email Card */}
              <div className="flex items-center justify-between p-3.5 rounded-xl bg-slate-950/70 border border-slate-800">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-lg bg-slate-800 text-teal-400 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <div className="text-xs text-slate-400">Email Resmi Studio</div>
                    <a 
                      href={`mailto:${STUDIO_INFO.email}`} 
                      className="text-sm font-bold text-white hover:text-emerald-400 transition-colors"
                    >
                      {STUDIO_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg text-slate-400 hover:text-white bg-slate-800/80 hover:bg-slate-700 transition-colors"
                  title="Salin Email"
                >
                  {copiedEmail ? <CheckCheck className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <div className="pt-2 text-xs text-slate-400 space-y-1.5 border-t border-slate-800/80">
                <div className="flex items-center gap-2">
                  <Clock className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Jam Operasional: Senin - Sabtu (08.30 - 21.00 WIB)</span>
                </div>
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-teal-400" />
                  <span>Melayani Klien Seluruh Indonesia & Internasional (Remote)</span>
                </div>
              </div>
            </div>

            {/* Mini FAQ Accordion */}
            <div className="p-6 rounded-2xl bg-slate-900/80 border border-slate-800">
              <div className="flex items-center gap-2 mb-4">
                <HelpCircle className="w-4 h-4 text-emerald-400" />
                <h3 className="text-sm font-bold text-white uppercase tracking-wider font-['Space_Grotesk']">
                  Pertanyaan Sering Ditanyakan (FAQ)
                </h3>
              </div>

              <div className="space-y-2.5">
                {FAQS.slice(0, 4).map((faq, idx) => {
                  const isOpen = openFaqIndex === idx;
                  return (
                    <div
                      key={idx}
                      className="rounded-xl border border-slate-800/80 overflow-hidden bg-slate-950/40"
                    >
                      <button
                        onClick={() => setOpenFaqIndex(isOpen ? null : idx)}
                        className="w-full text-left p-3 text-xs font-semibold text-slate-200 hover:text-white flex items-center justify-between gap-2 transition-colors"
                      >
                        <span>{faq.question}</span>
                        <ChevronDown className={`w-3.5 h-3.5 text-slate-400 shrink-0 transition-transform ${isOpen ? 'rotate-180 text-emerald-400' : ''}`} />
                      </button>
                      {isOpen && (
                        <div className="px-3 pb-3 text-xs text-slate-400 leading-relaxed border-t border-slate-800/50 pt-2 bg-slate-900/30">
                          {faq.answer}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-slate-900/90 border border-slate-800 shadow-2xl relative">
              {submitted ? (
                <div className="text-center py-12 space-y-4">
                  <div className="w-16 h-16 rounded-full bg-emerald-500/20 text-emerald-400 mx-auto flex items-center justify-center">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h3 className="text-xl font-bold text-white font-['Space_Grotesk']">
                    Pesan Konsultasi Terkirim!
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto">
                    Terima kasih telah menghubungi <strong className="text-emerald-400">Geccko Creator</strong>. Tab WhatsApp Anda telah terbuka untuk melanjutkan percakapan langsung dengan tim kami.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="px-5 py-2 text-xs font-semibold text-slate-300 hover:text-white bg-slate-800 rounded-lg"
                  >
                    Kirim Pesan Lain
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="border-b border-slate-800 pb-3 mb-4">
                    <h3 className="text-base sm:text-lg font-bold text-white font-['Space_Grotesk']">
                      Formulir Konsultasi Proyek
                    </h3>
                    <p className="text-xs text-slate-400 mt-0.5">
                      Isi data ringkas di bawah ini untuk mendapatkan proposal dan rancangan solusi awal.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Nama Lengkap / Perusahaan *
                      </label>
                      <input
                        type="text"
                        required
                        placeholder="Contoh: Hendrik Pratama"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Nomor WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        placeholder="Contoh: 081234567890"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Alamat Email (Opsional)
                      </label>
                      <input
                        type="email"
                        placeholder="nama@email.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                        Jenis Layanan / Kebutuhan
                      </label>
                      <select
                        value={formData.serviceType}
                        onChange={(e) => setFormData({ ...formData, serviceType: e.target.value })}
                        className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white focus:outline-none focus:border-emerald-500 transition-colors"
                      >
                        <option value="Pembuatan Website Kustom">Pembuatan Website Kustom</option>
                        <option value="Aplikasi Web & SaaS Kustom">Aplikasi Web & SaaS Kustom</option>
                        <option value="Website Toko Online (E-Commerce)">Website Toko Online (E-Commerce)</option>
                        <option value="Aplikasi Mobile & PWA">Aplikasi Mobile & PWA</option>
                        <option value="Desain UI/UX & Redesign">Desain UI/UX & Redesign</option>
                        <option value="Maintenance & Optimasi SEO">Maintenance & Optimasi SEO</option>
                        <option value="Lainnya / Konsultasi Bebas">Lainnya / Konsultasi Bebas</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Estimasi Alokasi Anggaran
                    </label>
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                      {['< Rp 3 Juta', 'Rp 3 - 7 Juta', 'Rp 7 - 15 Juta', '> Rp 15 Juta'].map((b) => (
                        <button
                          type="button"
                          key={b}
                          onClick={() => setFormData({ ...formData, budget: b })}
                          className={`py-2 px-2.5 rounded-lg text-xs font-medium border text-center transition-colors ${
                            formData.budget === b
                              ? 'bg-emerald-500/20 border-emerald-500 text-emerald-400 font-bold'
                              : 'bg-slate-950/60 border-slate-800 text-slate-400 hover:border-slate-700'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-semibold text-slate-300 mb-1.5">
                      Ceritakan Kebutuhan atau Ide Proyek Anda *
                    </label>
                    <textarea
                      required
                      rows={4}
                      placeholder="Jelaskan jenis bisnis Anda, fitur yang diinginkan, referensi website yang Anda sukai, atau target tanggal selesai..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-950/70 border border-slate-800 text-xs text-white placeholder-slate-500 focus:outline-none focus:border-emerald-500 transition-colors resize-none"
                    />
                  </div>

                  <button
                    type="submit"
                    id="submit-consultation-btn"
                    className="w-full py-3.5 px-4 rounded-xl text-xs font-bold text-black bg-gradient-to-r from-emerald-400 via-teal-400 to-emerald-400 hover:from-emerald-300 hover:to-teal-300 flex items-center justify-center gap-2 shadow-lg shadow-emerald-500/20 transition-all hover:scale-[1.01] active:scale-[0.99]"
                  >
                    <Send className="w-4 h-4" />
                    <span>Kirim Formulir & Mulai Diskusi (WhatsApp)</span>
                  </button>

                  <div className="text-[11px] text-slate-500 text-center">
                    Data Anda aman dan hanya digunakan untuk keperluan konsultasi proyek resmi.
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
