import React, { useState, useEffect } from 'react';
import { 
  MessageCircle, 
  Mail, 
  Send, 
  Sparkles, 
  ChevronDown, 
  ChevronUp, 
  Copy, 
  CheckCheck, 
  Phone, 
  Clock, 
  ShieldAlert,
  ArrowUpRight 
} from 'lucide-react';
import { STUDIO_INFO, FAQS } from '../data/portfolioData';

interface ContactSectionProps {
  selectedServiceOrPlan?: string;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ selectedServiceOrPlan }) => {
  const [name, setName] = useState('');
  const [contactInfo, setContactInfo] = useState('');
  const [projectCategory, setProjectCategory] = useState(selectedServiceOrPlan || 'Website Company Profile');
  const [budgetRange, setBudgetRange] = useState('Rp 3.000.000 - Rp 7.000.000');
  const [description, setDescription] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [openFaqIndex, setOpenFaqIndex] = useState<number | null>(0);

  useEffect(() => {
    if (selectedServiceOrPlan) {
      setProjectCategory(selectedServiceOrPlan);
    }
  }, [selectedServiceOrPlan]);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(STUDIO_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2500);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const formattedMessage = 
      `Halo Geccko Creator, perkenalkan saya ${name || 'Klien'}.\n\n` +
      `📌 *Kebutuhan Proyek:* ${projectCategory}\n` +
      `💼 *Kontak Balik:* ${contactInfo || '-'}\n` +
      `💰 *Estimasi Budget:* ${budgetRange}\n` +
      `📝 *Catatan / Kebutuhan:* ${description || 'Saya ingin konsultasi lebih lanjut terkait pembuatan website/aplikasi.'}\n\n` +
      `Mohon tanggapan mengenai estimasi biaya dan waktu pelaksanaannya. Terima kasih!`;

    const encoded = encodeURIComponent(formattedMessage);
    window.open(`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section id="kontak" className="py-20 lg:py-28 relative bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold mb-3 border border-emerald-200">
            <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
            <span>Mulai Kolaborasi Bersama Geccko Creator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Space_Grotesk']">
            Siap Membangun Website & Aplikasi Impian Anda?
          </h2>
          <p className="text-sm sm:text-base text-slate-600 mt-2">
            Konsultasikan ide atau kendala sistem bisnis Anda. Tim kami siap memberikan masukan arsitektur teknis dan estimasi biaya secara gratis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left Column: Direct Info & Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            {/* Quick Contact Card */}
            <div className="p-6 sm:p-7 rounded-2xl bg-slate-50 border border-slate-200 shadow-xs space-y-6">
              <h3 className="text-lg font-bold text-slate-900 font-['Space_Grotesk']">
                Kontak Cepat & Jam Respons
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                Kami sangat mengutamakan komunikasi yang cepat dan solutif. Anda dapat langsung mengirim pesan WhatsApp atau email resmi studio.
              </p>

              <div className="space-y-3 pt-2">
                {/* WhatsApp Direct */}
                <a
                  href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-xl bg-white border border-slate-200 hover:border-emerald-300 transition-colors group shadow-xs"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-emerald-50 text-emerald-700 flex items-center justify-center">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500">WhatsApp Resmi (Chat Cepat)</div>
                      <div className="text-sm font-bold text-slate-900 group-hover:text-emerald-700 font-mono">
                        {STUDIO_INFO.whatsappDisplay}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-emerald-700 transition-colors" />
                </a>

                {/* Email Direct */}
                <div className="flex items-center justify-between p-4 rounded-xl bg-white border border-slate-200 shadow-xs">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-teal-50 text-teal-700 flex items-center justify-center">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] text-slate-500">Email Resmi Studio</div>
                      <a 
                        href={`mailto:${STUDIO_INFO.email}`} 
                        className="text-sm font-bold text-slate-900 hover:text-teal-700 transition-colors"
                      >
                        {STUDIO_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="p-2 rounded-lg bg-slate-50 hover:bg-slate-100 text-slate-600 hover:text-slate-900 transition-colors"
                    title="Salin alamat email"
                  >
                    {copiedEmail ? (
                      <CheckCheck className="w-4 h-4 text-emerald-600" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              {/* Working Hours */}
              <div className="pt-4 border-t border-slate-200 flex items-center gap-3 text-xs text-slate-600">
                <Clock className="w-4 h-4 text-emerald-600 shrink-0" />
                <div>
                  <strong className="text-slate-900">Senin - Sabtu (08:00 - 21:00 WIB)</strong>
                  <div className="text-[11px] text-slate-500">Pesan di luar jam kerja tetap kami respon di pagi hari berikutnya.</div>
                </div>
              </div>
            </div>

            {/* Why Geccko Creator Mini Box */}
            <div className="p-5 rounded-2xl bg-emerald-50/70 border border-emerald-200/80 space-y-2.5 text-xs text-emerald-950">
              <div className="font-bold flex items-center gap-1.5 text-emerald-900">
                <Sparkles className="w-4 h-4 text-emerald-600" />
                <span>Kenapa Memilih Geccko Creator?</span>
              </div>
              <ul className="space-y-1.5 text-slate-700 pl-1">
                <li>• Desain kustom elegan, tidak memakai template pasaran kaku</li>
                <li>• Kecepatan akses tinggi dioptimalkan untuk SEO Google</li>
                <li>• Source code bersih, modular, dan hak kepemilikan 100% milik Anda</li>
                <li>• Pendampingan pasca launching hingga website berjalan lancar</li>
              </ul>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-2xl bg-white border border-slate-200 shadow-sm">
              <h3 className="text-xl font-bold text-slate-900 font-['Space_Grotesk'] mb-1">
                Formulir Diskusi Proyek
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 mb-6">
                Isi form singkat di bawah ini. Tombol akan otomatis memformat pesan ke WhatsApp studio kami.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Name */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Nama Lengkap Anda *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all"
                    />
                  </div>

                  {/* Phone / Contact */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      No. WhatsApp / Email *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="Contoh: 081234567890"
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {/* Project Category */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Tipe Layanan / Proyek
                    </label>
                    <select
                      value={projectCategory}
                      onChange={(e) => setProjectCategory(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all cursor-pointer"
                    >
                      <option value="Website Landing Page">Website Landing Page</option>
                      <option value="Website Company Profile">Website Company Profile</option>
                      <option value="Toko Online / E-Commerce">Toko Online / E-Commerce</option>
                      <option value="Web App & SaaS Kustom">Web App & SaaS Kustom</option>
                      <option value="Aplikasi Mobile & PWA">Aplikasi Mobile & PWA</option>
                      <option value="Desain UI/UX Figma">Desain UI/UX Figma</option>
                      <option value="Paket Starter Web">Paket Starter Web</option>
                      <option value="Paket Business Pro">Paket Business Pro</option>
                      <option value="Paket Custom App & SaaS">Paket Custom App & SaaS</option>
                    </select>
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                      Estimasi Alokasi Anggaran
                    </label>
                    <select
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all cursor-pointer"
                    >
                      <option value="< Rp 3.000.000">&lt; Rp 3.000.000</option>
                      <option value="Rp 3.000.000 - Rp 7.000.000">Rp 3.000.000 - Rp 7.000.000</option>
                      <option value="Rp 7.000.000 - Rp 15.000.000">Rp 7.000.000 - Rp 15.000.000</option>
                      <option value="> Rp 15.000.000 (Skala Enterprise)">&gt; Rp 15.000.000 (Skala Enterprise)</option>
                    </select>
                  </div>
                </div>

                {/* Description */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1.5">
                    Deskripsi Singkat Ide & Fitur yang Diinginkan
                  </label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Ceritakan tentang tujuan website, referensi contoh web yang Anda sukai, atau fitur khusus yang dibutuhkan..."
                    className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-slate-900 placeholder:text-slate-400 text-xs sm:text-sm focus:outline-none focus:border-emerald-500 focus:bg-white focus:ring-2 focus:ring-emerald-100 transition-all"
                  />
                </div>

                {/* Submit button */}
                <button
                  type="submit"
                  id="submit-contact-form-btn"
                  className="w-full py-3.5 px-6 rounded-xl text-xs sm:text-sm font-bold text-white bg-emerald-600 hover:bg-emerald-700 flex items-center justify-center gap-2 shadow-sm shadow-emerald-600/20 transition-all hover:scale-[1.01] active:scale-[0.99]"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Pesan & Buka Diskusi WhatsApp</span>
                </button>

                <div className="text-[11px] text-slate-500 text-center">
                  Data Anda dijaga kerahasiaannya dan tidak akan pernah dibagikan ke pihak ketiga.
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Interactive FAQ Section */}
        <div id="faq" className="mt-20 pt-16 border-t border-slate-200">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl font-bold text-slate-900 font-['Space_Grotesk']">
              Pertanyaan yang Sering Diajukan (FAQ)
            </h3>
            <p className="text-xs sm:text-sm text-slate-600 mt-1">
              Jawaban cepat seputar proses, kepemilikan data, dan garansi layanan Geccko Creator.
            </p>
          </div>

          <div className="max-w-3xl mx-auto space-y-3">
            {FAQS.map((item, idx) => {
              const isOpen = openFaqIndex === idx;
              return (
                <div
                  key={idx}
                  id={`faq-item-${idx}`}
                  className="rounded-xl border border-slate-200 bg-slate-50/60 overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full px-5 py-4 text-left flex items-center justify-between gap-4 font-semibold text-xs sm:text-sm text-slate-900 hover:text-emerald-700 focus:outline-none"
                  >
                    <span>{item.question}</span>
                    {isOpen ? (
                      <ChevronUp className="w-4 h-4 text-emerald-600 shrink-0" />
                    ) : (
                      <ChevronDown className="w-4 h-4 text-slate-400 shrink-0" />
                    )}
                  </button>
                  {isOpen && (
                    <div className="px-5 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed border-t border-slate-100 pt-3 bg-white">
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
