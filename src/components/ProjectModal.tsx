import React, { useEffect } from 'react';
import {
  X,
  CheckCircle,
  Calendar,
  Clock,
  Building2,
  Layers,
  MessageCircle,
  Quote,
  Zap,
  Code2,
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { Project } from '../types';
import { STUDIO_INFO } from '../data/portfolioData';

interface ProjectModalProps {
  project: Project | null;
  onClose: () => void;
}

export const ProjectModal: React.FC<ProjectModalProps> = ({ project, onClose }) => {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };

    if (project) {
      document.body.style.overflow = 'hidden';
      window.addEventListener('keydown', handleKeyDown);
    }

    return () => {
      document.body.style.overflow = 'unset';
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  const handleInquiry = () => {
    if (!project) return;
    const message = encodeURIComponent(
      `Halo Geccko Creator, saya melihat proyek "${project.title}" di portofolio Anda. Saya tertarik untuk membuat website/aplikasi dengan fitur atau konsep serupa untuk bisnis saya.`
    );
    window.open(`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          id="project-modal-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-6 bg-[#2C1A11]/65 backdrop-blur-sm overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) onClose();
          }}
        >
          <motion.div
            id="project-modal-content"
            initial={{ opacity: 0, y: 40, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 32, scale: 0.98 }}
            transition={{ duration: 0.26, ease: [0.16, 1, 0.3, 1] }}
            className="relative w-full max-w-4xl bg-[#FFFDF9] border-t sm:border border-[#E4D3C0] rounded-t-3xl sm:rounded-3xl shadow-2xl overflow-hidden sm:my-auto max-h-[90vh] flex flex-col text-[#2C1A11]"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Mobile Drag Handle */}
            <div className="sm:hidden pt-3 pb-1 bg-[#FFFDF9] flex justify-center">
              <div className="w-10 h-1.5 rounded-full bg-[#D5BEAA]" />
            </div>

            {/* Modal Header Bar */}
            <div className="flex items-center justify-between px-5 sm:px-6 py-3.5 sm:py-4 border-b border-[#EFE3D4] bg-[#FFFDF9] sticky top-0 z-20">
              <div className="flex items-center gap-2.5 text-xs text-[#8A6A56]">
                <span className="font-semibold text-[#8B4E24]">{project.categoryLabel}</span>
                <span aria-hidden="true">·</span>
                <span className="flex items-center gap-1 tabular-nums">
                  <Calendar className="w-3.5 h-3.5 text-[#8A6A56]" />
                  {project.year}
                </span>
              </div>

              <button
                id="close-project-modal-btn"
                onClick={onClose}
                className="min-w-[44px] min-h-[44px] sm:min-w-0 sm:min-h-0 p-2 rounded-xl text-[#8A6A56] hover:text-[#2C1A11] hover:bg-[#F3E9DC] transition-colors flex items-center justify-center cursor-pointer"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="overflow-y-auto p-5 sm:p-6 space-y-7">
              <div>
                <h2 className="text-xl sm:text-3xl font-bold text-[#2C1A11] mb-2 font-['Outfit']">
                  {project.title}
                </h2>
                <p className="text-sm sm:text-base text-[#8B4E24] font-medium">
                  {project.tagline}
                </p>

                <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-[#5C4030] border-y border-[#EFE3D4] py-3">
                  <div className="flex items-center gap-1.5">
                    <Building2 className="w-4 h-4 text-[#8B4E24]" />
                    <span>
                      Klien: <strong className="text-[#2C1A11]">{project.client}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-4 h-4 text-[#8B4E24]" />
                    <span>
                      Durasi: <strong className="text-[#2C1A11] tabular-nums">{project.duration}</strong>
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <Layers className="w-4 h-4 text-[#8B4E24]" />
                    <span>
                      Tipe: <strong className="text-[#2C1A11]">{project.categoryLabel}</strong>
                    </span>
                  </div>
                </div>
              </div>

              {/* Project Preview Image */}
              <div className="relative rounded-2xl overflow-hidden border border-[#E4D3C0]">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-56 sm:h-80 object-cover object-center"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A11]/60 via-transparent to-transparent" />

                {project.demoMetrics && (
                  <div className="absolute bottom-3 left-3 right-3 sm:bottom-4 sm:left-4 sm:right-4 grid grid-cols-3 gap-2 bg-[#FFFDF9]/95 backdrop-blur-md p-2.5 sm:p-3 rounded-xl border border-[#E4D3C0]">
                    {project.demoMetrics.map((metric, idx) => (
                      <div key={idx} className="text-center">
                        <div className="text-xs sm:text-base font-bold text-[#2C1A11] font-['Outfit'] tabular-nums">
                          {metric.value}
                        </div>
                        <div className="text-[10px] sm:text-xs text-[#8A6A56]">{metric.label}</div>
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Challenge & Solution Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div className="p-4 rounded-2xl bg-[#FBF7F2] border border-[#E4D3C0]">
                  <h3 className="text-xs font-bold text-[#8B4E24] tracking-wide mb-2">
                    Tantangan Klien
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C4030] leading-relaxed">
                    {project.challenge}
                  </p>
                </div>

                <div className="p-4 rounded-2xl bg-[#F3E9DC] border border-[#DECBB6]">
                  <h3 className="text-xs font-bold text-[#2C1A11] tracking-wide mb-2">
                    Solusi Geccko Creator
                  </h3>
                  <p className="text-xs sm:text-sm text-[#5C4030] leading-relaxed">
                    {project.solution}
                  </p>
                </div>
              </div>

              {/* Key Features Built */}
              <div>
                <h3 className="text-sm font-bold text-[#2C1A11] tracking-wide mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#8B4E24]" />
                  <span>Fitur Unggulan yang Diterapkan</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {project.features.map((feature, idx) => (
                    <div
                      key={idx}
                      className="flex items-start gap-2.5 p-3 rounded-xl bg-[#FBF7F2] border border-[#E4D3C0] text-xs sm:text-sm text-[#5C4030]"
                    >
                      <CheckCircle className="w-4 h-4 text-[#3E6B38] shrink-0 mt-0.5" />
                      <span>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Measurable Results */}
              <div>
                <h3 className="text-sm font-bold text-[#2C1A11] tracking-wide mb-3 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-[#3E6B38]" />
                  <span>Hasil &amp; Dampak Bisnis Nyata</span>
                </h3>
                <div className="space-y-2">
                  {project.results.map((result, idx) => (
                    <div
                      key={idx}
                      className="flex items-center gap-3 p-3 rounded-xl bg-[#F3E9DC]/70 border border-[#DECBB6] text-xs sm:text-sm text-[#2C1A11]"
                    >
                      <span className="w-5 h-5 rounded-full bg-[#8B4E24] text-[#FFFDF9] flex items-center justify-center font-bold text-xs shrink-0 tabular-nums">
                        {idx + 1}
                      </span>
                      <span className="font-medium">{result}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Tech Stack */}
              <div>
                <h3 className="text-sm font-bold text-[#2C1A11] tracking-wide mb-3 flex items-center gap-2">
                  <Code2 className="w-4 h-4 text-[#8B4E24]" />
                  <span>Teknologi yang Digunakan</span>
                </h3>
                <div className="flex flex-wrap gap-2">
                  {project.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 rounded-lg text-xs font-mono bg-[#F7F0E6] border border-[#E4D3C0] text-[#5C4030]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {project.clientTestimonial && (
                <div className="p-5 rounded-2xl bg-[#F3E9DC] border border-[#DECBB6] relative">
                  <Quote className="w-7 h-7 text-[#C8A689] absolute top-4 right-4" />
                  <p className="text-sm sm:text-base text-[#2C1A11] italic mb-3 relative z-10 pr-8">
                    &ldquo;{project.clientTestimonial.quote}&rdquo;
                  </p>
                  <div className="text-xs font-semibold text-[#2C1A11]">
                    {project.clientTestimonial.author}
                  </div>
                  <div className="text-xs text-[#8A6A56]">
                    {project.clientTestimonial.role}
                  </div>
                </div>
              )}
            </div>

            {/* Modal Footer Bar */}
            <div className="px-5 sm:px-6 py-3.5 border-t border-[#EFE3D4] bg-[#FBF7F2] flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-0 z-20">
              <div className="text-xs text-[#5C4030] text-center sm:text-left hidden sm:block">
                Tertarik membuat proyek seperti ini bersama <strong className="text-[#2C1A11]">Geccko Creator</strong>?
              </div>

              <div className="flex items-center gap-2.5 w-full sm:w-auto">
                <button
                  onClick={onClose}
                  className="px-4 min-h-[44px] text-xs font-medium text-[#5C4030] hover:text-[#2C1A11] bg-[#FFFDF9] hover:bg-[#F3E9DC] border border-[#DECBB6] rounded-xl transition-colors flex-1 sm:flex-initial cursor-pointer"
                >
                  Tutup
                </button>
                <motion.button
                  id="modal-inquire-btn"
                  whileTap={{ scale: 0.97 }}
                  onClick={handleInquiry}
                  className="px-5 min-h-[44px] text-xs font-semibold text-[#FFFDF9] bg-[#8B4E24] hover:bg-[#733E1A] rounded-xl flex items-center justify-center gap-2 transition-colors flex-1 sm:flex-initial cursor-pointer"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>Diskusi Konsep Serupa</span>
                </motion.button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
