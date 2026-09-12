import React, { useEffect } from 'react';
import { 
  X, 
  ExternalLink, 
  CheckCircle, 
  Calendar, 
  Clock, 
  Building2, 
  Layers, 
  MessageCircle, 
  Quote, 
  Zap, 
  Code2
} from 'lucide-react';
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

  if (!project) return null;

  const handleInquiry = () => {
    const message = encodeURIComponent(
      `Halo Geccko Creator, saya melihat proyek "${project.title}" di portofolio Anda. Saya tertarik untuk membuat website/aplikasi dengan fitur atau konsep serupa untuk bisnis saya.`
    );
    window.open(`https://wa.me/${STUDIO_INFO.whatsappNumber}?text=${message}`, '_blank', 'noopener,noreferrer');
  };

  return (
    <div 
      id="project-modal-backdrop" 
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div 
        id="project-modal-content"
        className="relative w-full max-w-4xl bg-[#0f1422] border border-slate-700/80 rounded-2xl shadow-2xl overflow-hidden my-auto max-h-[92vh] flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Modal Header Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-800 bg-[#0b0f19]/90 sticky top-0 z-20">
          <div className="flex items-center gap-2.5">
            <span className="px-2.5 py-1 rounded-md text-xs font-semibold bg-emerald-500/15 text-emerald-400 border border-emerald-500/30">
              {project.categoryLabel}
            </span>
            <span className="text-xs text-slate-400 flex items-center gap-1">
              <Calendar className="w-3.5 h-3.5" />
              {project.year}
            </span>
          </div>

          <button
            id="close-project-modal-btn"
            onClick={onClose}
            className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            aria-label="Tutup modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-6 space-y-8">
          {/* Main Title & Hero Banner */}
          <div>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mb-2 font-['Space_Grotesk']">
              {project.title}
            </h2>
            <p className="text-sm sm:text-base text-emerald-400/90 font-medium">
              {project.tagline}
            </p>

            <div className="flex flex-wrap items-center gap-4 mt-4 text-xs text-slate-400 border-y border-slate-800/80 py-3">
              <div className="flex items-center gap-1.5">
                <Building2 className="w-4 h-4 text-emerald-400" />
                <span>Klien: <strong className="text-slate-200">{project.client}</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <Clock className="w-4 h-4 text-teal-400" />
                <span>Durasi: <strong className="text-slate-200">{project.duration}</strong></span>
              </div>
              <div className="flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-cyan-400" />
                <span>Tipe: <strong className="text-slate-200">{project.categoryLabel}</strong></span>
              </div>
            </div>
          </div>

          {/* Project Preview Image */}
          <div className="relative rounded-xl overflow-hidden border border-slate-700/80 group">
            <img
              src={project.thumbnail}
              alt={project.title}
              className="w-full h-64 sm:h-80 object-cover object-center"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0b0f19] via-transparent to-transparent opacity-80" />
            
            {/* Quick Metrics Overlay */}
            {project.demoMetrics && (
              <div className="absolute bottom-4 left-4 right-4 grid grid-cols-3 gap-2 bg-[#0b0f19]/90 backdrop-blur-md p-3 rounded-xl border border-slate-700/60">
                {project.demoMetrics.map((metric, idx) => (
                  <div key={idx} className="text-center">
                    <div className="text-sm sm:text-base font-bold text-white font-['Space_Grotesk']">{metric.value}</div>
                    <div className="text-[10px] sm:text-xs text-slate-400">{metric.label}</div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Challenge & Solution Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
              <h3 className="text-sm font-bold text-amber-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <span>Tantangan Klien</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.challenge}
              </p>
            </div>

            <div className="p-4 rounded-xl bg-slate-900/70 border border-slate-800">
              <h3 className="text-sm font-bold text-emerald-400 uppercase tracking-wider mb-2 flex items-center gap-2">
                <span>Solusi Geccko Creator</span>
              </h3>
              <p className="text-xs sm:text-sm text-slate-300 leading-relaxed">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Key Features Built */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-emerald-400" />
              <span>Fitur Unggulan yang Diterapkan</span>
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              {project.features.map((feature, idx) => (
                <div key={idx} className="flex items-start gap-2.5 p-3 rounded-lg bg-slate-900/40 border border-slate-800/80 text-xs sm:text-sm text-slate-200">
                  <CheckCircle className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Measurable Results */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <Zap className="w-4 h-4 text-teal-400" />
              <span>Hasil & Dampak Bisnis Nyata</span>
            </h3>
            <div className="space-y-2">
              {project.results.map((result, idx) => (
                <div key={idx} className="flex items-center gap-3 p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/20 text-xs sm:text-sm text-emerald-300">
                  <span className="w-5 h-5 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold text-xs shrink-0">
                    {idx + 1}
                  </span>
                  <span>{result}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <h3 className="text-sm font-bold text-white uppercase tracking-wider mb-3 flex items-center gap-2">
              <Code2 className="w-4 h-4 text-cyan-400" />
              <span>Teknologi yang Digunakan</span>
            </h3>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span 
                  key={tech}
                  className="px-3 py-1.5 rounded-lg text-xs font-mono bg-slate-900 border border-slate-700 text-slate-300"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Testimonial Quote if present */}
          {project.clientTestimonial && (
            <div className="p-5 rounded-xl bg-gradient-to-r from-emerald-950/30 to-slate-900 border border-emerald-500/30 relative">
              <Quote className="w-8 h-8 text-emerald-500/20 absolute top-4 right-4" />
              <p className="text-sm sm:text-base text-slate-200 italic mb-3 relative z-10">
                "{project.clientTestimonial.quote}"
              </p>
              <div className="text-xs font-semibold text-white">
                {project.clientTestimonial.author}
              </div>
              <div className="text-xs text-slate-400">
                {project.clientTestimonial.role}
              </div>
            </div>
          )}
        </div>

        {/* Modal Footer Bar with CTA */}
        <div className="px-6 py-4 border-t border-slate-800 bg-[#0b0f19] flex flex-col sm:flex-row items-center justify-between gap-3 sticky bottom-0 z-20">
          <div className="text-xs text-slate-400 text-center sm:text-left">
            Tertarik membuat proyek seperti ini bersama <strong className="text-white">Geccko Creator</strong>?
          </div>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white bg-slate-800/80 hover:bg-slate-700 rounded-lg transition-colors flex-1 sm:flex-initial"
            >
              Tutup
            </button>
            <button
              id="modal-inquire-btn"
              onClick={handleInquiry}
              className="px-5 py-2 text-xs font-semibold text-black bg-gradient-to-r from-emerald-400 to-teal-400 hover:from-emerald-300 hover:to-teal-300 rounded-lg flex items-center justify-center gap-2 shadow-sm shadow-emerald-500/20 transition-all flex-1 sm:flex-initial"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Diskusi Konsep Serupa</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
