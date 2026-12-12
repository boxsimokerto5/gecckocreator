import React, { useState } from 'react';
import { ArrowUpRight, Eye, Building2 } from 'lucide-react';
import { motion } from 'motion/react';
import { PROJECTS } from '../data/portfolioData';
import { Project, ProjectCategory } from '../types';
import { ProjectModal } from './ProjectModal';

export const ProjectsSection: React.FC = () => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  const categories: { key: ProjectCategory; label: string }[] = [
    { key: 'all', label: 'Semua' },
    { key: 'webapp', label: 'Web App' },
    { key: 'ecommerce', label: 'E-Commerce' },
    { key: 'company', label: 'Company' },
    { key: 'mobile', label: 'Mobile' },
  ];

  const filteredProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  return (
    <section id="proyek" className="py-16 lg:py-28 relative bg-[#FBF7F2]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between mb-8 lg:mb-12 gap-5">
          <div>
            <p className="text-xs font-semibold tracking-wide text-[#8B4E24] mb-2">
              Portofolio Pilihan Geccko Creator
            </p>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-[#2C1A11] tracking-tight font-['Outfit'] text-balance">
              Proyek Unggulan yang Kami Bangun
            </h2>
            <p className="text-sm sm:text-base text-[#5C4030] mt-2 max-w-xl">
              Setiap proyek dirancang dengan arsitektur kode yang bersih, performa responsif, dan estetika matang untuk membantu klien mencapai target bisnis mereka.
            </p>
          </div>

          {/* Horizontal Scrollable Category Filter on Mobile */}
          <div className="flex items-center gap-1.5 bg-[#F3E9DC] p-1.5 rounded-2xl border border-[#E4D3C0] overflow-x-auto no-scrollbar max-w-full">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key;
              const count =
                cat.key === 'all'
                  ? PROJECTS.length
                  : PROJECTS.filter((p) => p.category === cat.key).length;

              return (
                <button
                  key={cat.key}
                  id={`filter-cat-${cat.key}`}
                  onClick={() => setActiveCategory(cat.key)}
                  className={`relative px-3.5 min-h-[40px] rounded-xl text-xs font-medium transition-colors flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer ${
                    isActive ? 'text-[#FFFDF9] font-semibold' : 'text-[#5C4030] hover:text-[#2C1A11]'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="projectFilterActivePill"
                      transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                      className="absolute inset-0 bg-[#8B4E24] rounded-xl"
                    />
                  )}
                  <span className="relative z-10">{cat.label}</span>
                  <span className={`relative z-10 tabular-nums text-[11px] ${isActive ? 'text-[#F3E9DC]' : 'text-[#8A6A56]'}`}>
                    {count}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <p className="md:hidden text-xs font-medium text-[#8B4E24] mb-4">
          Geser kartu ke samping · Ketuk untuk lihat studi kasus
        </p>

        {/* Mobile Horizontal Swipe Carousel -> Desktop Grid */}
        <div className="flex md:grid md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6 lg:gap-7 overflow-x-auto md:overflow-visible snap-x snap-mandatory no-scrollbar -mx-4 px-4 md:mx-0 md:px-0 pb-2 md:pb-0">
          {filteredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              id={`project-card-${project.id}`}
              layout
              initial={{ opacity: 0, y: 14 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: Math.min(index * 0.05, 0.25), ease: [0.16, 1, 0.3, 1] }}
              whileTap={{ scale: 0.98 }}
              whileHover={{ y: -4 }}
              className="w-[84vw] sm:w-[340px] md:w-auto shrink-0 snap-center group rounded-3xl bg-[#FFFDF9] border border-[#E4D3C0] hover:border-[#8B4E24]/70 transition-colors duration-200 flex flex-col justify-between overflow-hidden cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              {/* Card Image Preview */}
              <div className="relative aspect-[4/3] overflow-hidden bg-[#EFE3D4]">
                <img
                  src={project.thumbnail}
                  alt={project.title}
                  className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#2C1A11]/75 via-[#2C1A11]/15 to-transparent" />

                {project.demoMetrics && project.demoMetrics.length > 0 && (
                  <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-xs text-[#FFFDF9]">
                    <span className="text-[#F3E9DC]">{project.demoMetrics[0].label}</span>
                    <strong className="font-bold font-['Outfit'] tabular-nums">
                      {project.demoMetrics[0].value}
                    </strong>
                  </div>
                )}
              </div>

              {/* Card Body */}
              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-2 text-xs text-[#8A6A56] mb-2">
                    <span className="font-semibold text-[#8B4E24]">{project.categoryLabel}</span>
                    <span aria-hidden="true">·</span>
                    <span className="tabular-nums">{project.year}</span>
                  </div>

                  <h3 className="text-lg font-bold text-[#2C1A11] group-hover:text-[#8B4E24] transition-colors line-clamp-1 font-['Outfit']">
                    {project.title}
                  </h3>

                  <div className="flex items-center gap-1.5 text-xs text-[#8A6A56] mt-1 mb-2.5">
                    <Building2 className="w-3.5 h-3.5 text-[#8B4E24] shrink-0" />
                    <span>{project.client}</span>
                  </div>

                  <p className="text-xs sm:text-sm text-[#5C4030] line-clamp-2 leading-relaxed">
                    {project.description}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-[#EFE3D4]">
                  <div className="text-[11px] font-mono text-[#8A6A56] mb-3.5 truncate">
                    {project.techStack.slice(0, 3).join(' · ')}
                    {project.techStack.length > 3 ? ` · +${project.techStack.length - 3}` : ''}
                  </div>

                  <div className="flex items-center justify-between text-xs min-h-[28px]">
                    <span className="text-[#8B4E24] font-semibold group-hover:translate-x-0.5 transition-transform flex items-center gap-1">
                      <span>Pelajari Solusi</span>
                      <ArrowUpRight className="w-3.5 h-3.5" />
                    </span>
                    <span className="text-[#8A6A56] text-[11px] flex items-center gap-1">
                      <Eye className="w-3 h-3" />
                      <span>Detail</span>
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Detail Case Study Bottom Sheet / Modal */}
      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
};
