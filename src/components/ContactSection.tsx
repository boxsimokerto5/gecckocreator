import React, { useState, useEffect } from 'react';
import {
  MessageCircle,
  Mail,
  Send,
  ChevronDown,
  Copy,
  CheckCheck,
  Clock,
  ArrowUpRight,
  Check,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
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
  const [submittedNotice, setSubmittedNotice] = useState(false);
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
    setSubmittedNotice(true);
    setTimeout(() => setSubmittedNotice(false), 4000);
    window.open(`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${encoded}`, '_blank', 'noopener,noreferrer');
  };

  const toggleFaq = (index: number) => {
    setOpenFaqIndex(openFaqIndex === index ? null : index);
  };

  return (
    <section id="kontak" className="py-16 lg:py-28 relative bg-[#F3E9DC] border-t border-[#E4D3C0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-10 lg:mb-14">
          <p className="text-xs font-semibold tracking-wide text-[#8B4E24] mb-2">
            Mulai Kolaborasi Bersama Geccko Creator
          </p>
          <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2C1A11] tracking-tight font-['Outfit'] text-balance">
            Siap Membangun Website &amp; Aplikasi Impian Anda?
          </h2>
          <p className="text-sm sm:text-base text-[#5C4030] mt-2">
            Konsultasikan ide atau kendala sistem bisnis Anda. Tim kami siap memberikan masukan arsitektur teknis dan estimasi biaya secara gratis.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10">
          {/* Left Column: Direct Info & Channels (5 cols) */}
          <div className="lg:col-span-5 space-y-6">
            <div className="p-6 sm:p-7 rounded-3xl bg-[#FFFDF9] border border-[#E4D3C0] space-y-6">
              <h3 className="text-lg font-bold text-[#2C1A11] font-['Outfit']">
                Kontak Cepat &amp; Jam Respons
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4030] leading-relaxed">
                Kami mengutamakan komunikasi yang cepat dan solutif. Anda dapat langsung mengirim pesan WhatsApp atau email resmi studio.
              </p>

              <div className="space-y-3 pt-1">
                <a
                  href={`https://wa.me/${STUDIO_INFO.whatsappNumber}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between p-4 rounded-2xl bg-[#FBF7F2] border border-[#E4D3C0] hover:border-[#8B4E24] transition-colors group min-h-[60px]"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#F3E9DC] text-[#8B4E24] flex items-center justify-center shrink-0">
                      <MessageCircle className="w-5 h-5" />
                    </div>
                    <div>
                      <div className="text-[11px] text-[#8A6A56]">WhatsApp Resmi (Chat Cepat)</div>
                      <div className="text-sm font-bold text-[#2C1A11] group-hover:text-[#8B4E24] font-mono tabular-nums">
                        {STUDIO_INFO.whatsappDisplay}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-4 h-4 text-[#8A6A56] group-hover:text-[#8B4E24] transition-colors" />
                </a>

                <div className="flex items-center justify-between p-4 rounded-2xl bg-[#FBF7F2] border border-[#E4D3C0] min-h-[60px]">
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="w-10 h-10 rounded-xl bg-[#F3E9DC] text-[#8B4E24] flex items-center justify-center shrink-0">
                      <Mail className="w-5 h-5" />
                    </div>
                    <div className="min-w-0">
                      <div className="text-[11px] text-[#8A6A56]">Email Resmi Studio</div>
                      <a
                        href={`mailto:${STUDIO_INFO.email}`}
                        className="text-sm font-bold text-[#2C1A11] hover:text-[#8B4E24] transition-colors truncate block"
                      >
                        {STUDIO_INFO.email}
                      </a>
                    </div>
                  </div>
                  <button
                    onClick={handleCopyEmail}
                    className="min-w-[44px] min-h-[44px] rounded-xl bg-[#FFFDF9] hover:bg-[#F3E9DC] border border-[#E4D3C0] text-[#5C4030] hover:text-[#2C1A11] transition-colors shrink-0 flex items-center justify-center cursor-pointer"
                    title="Salin alamat email"
                    aria-label="Salin alamat email"
                  >
                    {copiedEmail ? (
                      <CheckCheck className="w-4 h-4 text-[#3E6B38]" />
                    ) : (
                      <Copy className="w-4 h-4" />
                    )}
                  </button>
                </div>
              </div>

              <div className="pt-4 border-t border-[#EFE3D4] flex items-center gap-3 text-xs text-[#5C4030]">
                <Clock className="w-4 h-4 text-[#8B4E24] shrink-0" />
                <div>
                  <strong className="text-[#2C1A11]">Senin - Sabtu (08:00 - 21:00 WIB)</strong>
                  <div className="text-[11px] text-[#8A6A56]">
                    Pesan di luar jam kerja tetap kami balas di pagi hari berikutnya.
                  </div>
                </div>
              </div>
            </div>

            <div className="p-5 sm:p-6 rounded-3xl bg-[#2C1A11] text-[#F3E9DC] space-y-3 text-xs">
              <div className="font-bold text-[#E7B67D] text-sm font-['Outfit']">
                Kenapa Memilih Geccko Creator?
              </div>
              <ul className="space-y-2 text-[#D6C2B0]">
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#E7B67D] shrink-0 mt-0.5" />
                  <span>Desain kustom berkarakter, tidak memakai template pasaran kaku</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#E7B67D] shrink-0 mt-0.5" />
                  <span>Kecepatan akses tinggi dioptimalkan untuk SEO Google</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#E7B67D] shrink-0 mt-0.5" />
                  <span>Source code bersih, modular, dan hak kepemilikan 100% milik Anda</span>
                </li>
                <li className="flex items-start gap-2">
                  <Check className="w-4 h-4 text-[#E7B67D] shrink-0 mt-0.5" />
                  <span>Pendampingan pasca peluncuran hingga website berjalan lancar</span>
                </li>
              </ul>
            </div>
          </div>

          {/* Right Column: Interactive Consultation Form (7 cols) */}
          <div className="lg:col-span-7">
            <div className="p-6 sm:p-8 rounded-3xl bg-[#FFFDF9] border border-[#E4D3C0]">
              <h3 className="text-xl font-bold text-[#2C1A11] font-['Outfit'] mb-1">
                Formulir Diskusi Proyek
              </h3>
              <p className="text-xs sm:text-sm text-[#5C4030] mb-6">
                Isi form singkat di bawah ini. Pesan akan otomatis terformat dan diteruskan ke WhatsApp studio kami.
              </p>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#5C4030] mb-1.5">
                      Nama Lengkap Anda *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Budi Santoso"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-2xl bg-[#FBF7F2] border border-[#DECBB6] text-[#2C1A11] placeholder:text-[#A88872] text-sm focus:outline-none focus:border-[#8B4E24] focus:bg-[#FFFDF9] focus:ring-2 focus:ring-[#8B4E24]/20 transition-all"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#5C4030] mb-1.5">
                      No. WhatsApp / Email *
                    </label>
                    <input
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(e) => setContactInfo(e.target.value)}
                      placeholder="Contoh: 081234567890"
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-2xl bg-[#FBF7F2] border border-[#DECBB6] text-[#2C1A11] placeholder:text-[#A88872] text-sm focus:outline-none focus:border-[#8B4E24] focus:bg-[#FFFDF9] focus:ring-2 focus:ring-[#8B4E24]/20 transition-all"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#5C4030] mb-1.5">
                      Tipe Layanan / Proyek
                    </label>
                    <select
                      value={projectCategory}
                      onChange={(e) => setProjectCategory(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-2xl bg-[#FBF7F2] border border-[#DECBB6] text-[#2C1A11] text-sm focus:outline-none focus:border-[#8B4E24] focus:bg-[#FFFDF9] focus:ring-2 focus:ring-[#8B4E24]/20 transition-all cursor-pointer"
                    >
                      <option value="Website Landing Page">Website Landing Page</option>
                      <option value="Website Company Profile">Website Company Profile</option>
                      <option value="Toko Online / E-Commerce">Toko Online / E-Commerce</option>
                      <option value="Web App & SaaS Kustom">Web App &amp; SaaS Kustom</option>
                      <option value="Aplikasi Mobile & PWA">Aplikasi Mobile &amp; PWA</option>
                      <option value="Desain UI/UX Figma">Desain UI/UX Figma</option>
                      <option value="Paket Starter Web">Paket Starter Web</option>
                      <option value="Paket Business Pro">Paket Business Pro</option>
                      <option value="Paket Custom App & SaaS">Paket Custom App &amp; SaaS</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-[#5C4030] mb-1.5">
                      Estimasi Alokasi Anggaran
                    </label>
                    <select
                      value={budgetRange}
                      onChange={(e) => setBudgetRange(e.target.value)}
                      className="w-full min-h-[44px] px-3.5 py-2.5 rounded-2xl bg-[#FBF7F2] border border-[#DECBB6] text-[#2C1A11] text-sm focus:outline-none focus:border-[#8B4E24] focus:bg-[#FFFDF9] focus:ring-2 focus:ring-[#8B4E24]/20 transition-all cursor-pointer"
                    >
                      <option value="< Rp 3.000.000">&lt; Rp 3.000.000</option>
                      <option value="Rp 3.000.000 - Rp 7.000.000">Rp 3.000.000 - Rp 7.000.000</option>
                      <option value="Rp 7.000.000 - Rp 15.000.000">Rp 7.000.000 - Rp 15.000.000</option>
                      <option value="> Rp 15.000.000 (Skala Enterprise)">&gt; Rp 15.000.000 (Skala Enterprise)</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#5C4030] mb-1.5">
                    Deskripsi Singkat Ide &amp; Fitur yang Diinginkan
                  </label>
                  <textarea
                    rows={4}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    placeholder="Ceritakan tentang tujuan website, referensi contoh web yang Anda sukai, atau fitur khusus yang dibutuhkan..."
                    className="w-full px-3.5 py-2.5 rounded-2xl bg-[#FBF7F2] border border-[#DECBB6] text-[#2C1A11] placeholder:text-[#A88872] text-sm focus:outline-none focus:border-[#8B4E24] focus:bg-[#FFFDF9] focus:ring-2 focus:ring-[#8B4E24]/20 transition-all"
                  />
                </div>

                <motion.button
                  type="submit"
                  id="submit-contact-form-btn"
                  whileTap={{ scale: 0.98 }}
                  className="w-full min-h-[48px] px-6 rounded-2xl text-sm font-bold text-[#FFFDF9] bg-[#8B4E24] hover:bg-[#733E1A] flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Kirim Pesan &amp; Buka Diskusi WhatsApp</span>
                </motion.button>

                {submittedNotice && (
                  <div className="p-3 rounded-xl bg-[#F3E9DC] border border-[#8B4E24]/40 text-xs text-[#2C1A11] font-medium text-center">
                    Ringkasan diskusi disiapkan dan jendela WhatsApp telah dibuka.
                  </div>
                )}

                <div className="text-[11px] text-[#8A6A56] text-center">
                  Data Anda dijaga kerahasiaannya dan tidak akan pernah dibagikan ke pihak ketiga.
                </div>
              </form>
            </div>
          </div>
        </div>

        {/* Interactive FAQ Section with Smooth Accordion */}
        <div id="faq" className="mt-16 lg:mt-20 pt-14 border-t border-[#DECBB6]">
          <div className="text-center max-w-2xl mx-auto mb-10">
            <h3 className="text-2xl font-bold text-[#2C1A11] font-['Outfit']">
              Pertanyaan yang Sering Diajukan (FAQ)
            </h3>
            <p className="text-xs sm:text-sm text-[#5C4030] mt-1">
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
                  className="rounded-2xl border border-[#DECBB6] bg-[#FFFDF9] overflow-hidden transition-colors"
                >
                  <button
                    onClick={() => toggleFaq(idx)}
                    className="w-full min-h-[52px] px-5 py-3.5 text-left flex items-center justify-between gap-4 font-semibold text-xs sm:text-sm text-[#2C1A11] hover:text-[#8B4E24] focus:outline-none cursor-pointer"
                  >
                    <span>{item.question}</span>
                    <motion.span
                      animate={{ rotate: isOpen ? 180 : 0 }}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="shrink-0"
                    >
                      <ChevronDown className={`w-4 h-4 ${isOpen ? 'text-[#8B4E24]' : 'text-[#8A6A56]'}`} />
                    </motion.span>
                  </button>
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        initial={{ opacity: 0, y: -4 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -4 }}
                        transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
                        className="px-5 pb-4 text-xs sm:text-sm text-[#5C4030] leading-relaxed border-t border-[#EFE3D4] pt-3 bg-[#FBF7F2]"
                      >
                        {item.answer}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
