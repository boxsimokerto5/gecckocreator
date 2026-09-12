import React, { useState } from 'react';
import { 
  ArrowUpRight, 
  ExternalLink, 
  Sparkles, 
  Layers, 
  Check, 
  Eye, 
  Code2, 
  Building2 
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project, ProjectCategory } from '../types';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: { key: ProjectCategory; label: string }[] = [
    { key: 'all', label: 'Semua Proyek' },
    { key: 'webapp', label: 'Web App & SaaS' },
    { key: 'ecommerce', label: 'E-Commerce' },
    { key: 'company', label: 'Company Profile' },
    { key: 'mobile', label: 'Mobile & Portal' },
  ];

  const filteredProjects = activeCategory === 'all'
    ? PROJECTS
    : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="proyek" className="py-20 lg:py-28 relative bg-white">
      {/* Background Subtle Accent */}
      <div className="absolute top-1/2 left-0 w-72 h-72 bg-emerald-100/30 blur-[120px] pointer-events-none rounded-full" />
      <div className="absolute bottom-10 right-0 w-72 h-72 bg-teal-100/30 blur-[120px] pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-800 text-xs font-semibold mb-3 border border-emerald-200">
              <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
              <span>Portofolio Pilihan Geccko Creator</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight font-['Space_Grotesk']">
              Proyek Unggulan yang Kami Bangun
            </h2>
            <p className="text-sm sm:text-base text-slate-600 mt-2 max-w-xl">
              Setiap proyek dirancang dengan arsitektur kode yang bersih, performa responsif, dan estetika modern yang membantu klien meraih tujuan bisnis mereka.
            </p>
          </div>

          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-1.5 bg-slate-100/90 p-1.5 rounded-xl border border-slate-200/80">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key;
              const count = cat.key === 'all' 
                ? PROJECTS.length 
                : PROJECTS.filter((p) => p.category === cat.key).length;

              return (
                <button
                  key={cat.key}
                  id={`filter-cat-${cat.key}`}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`px-3.5 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-emerald-600 text-white font-semibold shadow-xs'
                      : 'text-slate-600 hover:text-slate-900 hover:bg-white/80'
                  }`}
                >
                  <span>{cat.label}</span>
                  <span className={`text-[10px] px-1.5 py-0.2 rounded-full ${
                    isActive ? 'bg-white/20 text-white' : 'bg-slate-200/80 text-slate-600'
                  }`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
          {filteredProjects.map((project) => (
            <div
              key={project.id}
              id={`project-card-${project.id}`}
              className="group rounded-2xl bg-white border border-slate-200/80 hover:border-emerald-300 hover:shadow-xl shadow-xs transition-all duration-300 flex flex-col justify-between overflow-hidden cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Card Image Preview */}
              <div className="relative h-52 sm:h-56 overflow-hidden bg-slate-100">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-black/10 to-transparent" />
                
                {/* Top Badges */}
                <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-md text-[11px] font-semibold bg-white/95 text-emerald-800 border border-slate-200 shadow-xs backdrop-blur-sm">
                    {project.categoryLabel}
                  </span>
                  <span className="px-2 py-0.5 rounded text-[10px] font-mono bg-white/90 text-slate-700 border border-slate-200 shadow-xs backdrop-blur-sm">
                    {project.year}
                  </span>
                </div>

                {/* Bottom Overlay Metric inside image */}
                {project.demoMetrics && project.demoMetrics.length > 0 && (
                  <div className="absolute bottom-3 left-3.5 right-3.5 flex items-center gap-2">
                    <div className="px-2.5 py-1 rounded-lg bg-white/95 backdrop-blur-md border border-slate-200 text-[11px] text-slate-800 font-medium flex items-center gap-1.5 shadow-xs">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>{project.demoMetrics[0].label}:</span>
                      <strong className="text-emerald-700 font-bold">{project.demoMetrics[0].value}</strong>
                    </div>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-slate-500 mb-1.5">
                    <Building2 className="w-3.5 h-3.5 text-emerald-600" />
                    <span>{project.client}</span>
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-700 transition-colors line-clamp-1 font-['Space_Grotesk']">
                    {project.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 mt-2 line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-slate-100">
                  {/* Tech Stack Chips */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.techStack.slice(0, 3).map((tech) => (
                      <span
                        key={tech}
                        className="px-2 py-0.5 rounded text-[10px] font-mono bg-slate-50 border border-slate-200/80 text-slate-600"
                      >
                        {tech}
                      </span>
                    ))}
                    {project.techStack.length > 3 && (
                      <span className="px-1.5 py-0.5 rounded text-[10px] font-mono bg-slate-50 border border-slate-200 text-slate-400">
                        +{project.techStack.length - 3}
                      </span>
                    )}
                  </div>

                  {/* Action Link */}
                  <div className="flex items-center justify-between text-xs pt-1">
                    <span className="text-emerald-700 font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                      <span>Pelajari Solusi</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-slate-400 text-[11px] flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      Detail Lengkap
                    </span>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Detail Case Study Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
