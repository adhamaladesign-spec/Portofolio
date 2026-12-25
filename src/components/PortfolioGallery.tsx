import React, { useMemo, useRef, useState } from 'react';
import { ArrowUpRight, ArrowUpLeft, Upload } from 'lucide-react';
import {
  Language,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
  ProjectCategory,
  UI_COPY,
} from '../data/projects';
import { ProjectArtwork } from './ArtPlaceholder';
import { useReveal } from '../hooks/useReveal';

interface PortfolioGalleryProps {
  lang: Language;
  editMode: boolean;
  customImages: Record<string, string>;
  onImageSwap: (key: string, dataUrl: string) => void;
  onSelectProject: (project: PortfolioProject, visibleList: PortfolioProject[]) => void;
}

export const PortfolioGallery: React.FC<PortfolioGalleryProps> = ({
  lang,
  editMode,
  customImages,
  onImageSwap,
  onSelectProject,
}) => {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [dragOverId, setDragOverId] = useState<string | null>(null);
  const { ref, isVisible } = useReveal<HTMLElement>();
  const fileInputsRef = useRef<Record<string, HTMLInputElement | null>>({});

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PORTFOLIO_PROJECTS;
    return PORTFOLIO_PROJECTS.filter(
      (project) =>
        project.category === activeCategory ||
        project.secondaryCategories?.includes(activeCategory)
    );
  }, [activeCategory]);

  const handleFileSwap = (projectId: string, file: File) => {
    if (!file.type.startsWith('image/')) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        onImageSwap(`project-${projectId}`, reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const ArrowIcon = lang === 'ar' ? ArrowUpLeft : ArrowUpRight;

  return (
    <section
      id="work"
      ref={ref}
      className={`py-16 sm:py-24 border-t border-white/[0.06] reveal-section ${
        isVisible ? 'is-visible' : ''
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8">
        {/* Heading & Filter Bar */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <div className="flex items-center gap-3 text-[13px] font-medium text-[#DC2626] mb-3">
              <span aria-hidden="true" className="w-5 h-[1px] bg-[#DC2626]" />
              <span>{UI_COPY.gallery.kicker[lang]}</span>
            </div>
            <h2
              className="font-bold text-[#F8FAFC] tracking-tight leading-[1.12]"
              style={{ fontSize: 'clamp(1.85rem, 3.4vw, 2.75rem)' }}
            >
              {UI_COPY.gallery.title[lang]}
            </h2>
            <p className="mt-3 text-[15px] sm:text-[16px] leading-[1.65] text-[#94A3B8]">
              {UI_COPY.gallery.subtitle[lang]}
            </p>
          </div>

          {/* Functional Segmented Filter Controls */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1 p-1 bg-[#141418] border border-white/[0.08] rounded-xl w-fit"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const isActive = activeCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveCategory(category.id)}
                  className={`px-3.5 py-2 text-[13px] font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-ring ${
                    isActive
                      ? 'bg-[#DC2626] text-white'
                      : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                  }`}
                >
                  {category.label[lang]}
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Editorial Grid */}
        {filteredProjects.length === 0 ? (
          <div className="py-20 text-center text-[#94A3B8] border border-white/[0.08] rounded-2xl bg-[#141418]">
            {UI_COPY.gallery.emptyState[lang]}
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 sm:gap-8">
            {filteredProjects.map((project) => {
              const overrideSrc = customImages[`project-${project.id}`];

              return (
                <article
                  key={project.id}
                  className="group flex flex-col bg-[#141418] border border-white/[0.08] rounded-2xl overflow-hidden transition-colors duration-200 hover:border-white/[0.18]"
                >
                  {/* Visual Media Frame — exact 1024×721 A4 landscape ratio matching uploaded artwork */}
                  <div
                    className="relative w-full aspect-[1024/721] overflow-hidden bg-[#0E0E12]"
                    onDragOver={(e) => {
                      if (!editMode) return;
                      e.preventDefault();
                      setDragOverId(project.id);
                    }}
                    onDragLeave={() => setDragOverId(null)}
                    onDrop={(e) => {
                      if (!editMode) return;
                      e.preventDefault();
                      setDragOverId(null);
                      const file = e.dataTransfer.files?.[0];
                      if (file) handleFileSwap(project.id, file);
                    }}
                  >
                    <button
                      type="button"
                      onClick={() => {
                        if (editMode) {
                          fileInputsRef.current[project.id]?.click();
                        } else {
                          onSelectProject(project, filteredProjects);
                        }
                      }}
                      className="block w-full h-full text-start cursor-pointer focus-ring"
                      aria-label={
                        editMode
                          ? `${UI_COPY.gallery.swapImage[lang]}: ${project.title[lang]}`
                          : `${UI_COPY.gallery.viewProject[lang]}: ${project.title[lang]}`
                      }
                    >
                      <ProjectArtwork
                        project={project}
                        overrideSrc={overrideSrc}
                        lang={lang}
                        imgClassName="object-contain bg-[#0E0E12] transition-transform duration-500 ease-out group-hover:scale-[1.02]"
                      />

                      {/* Edit Preview Overlay */}
                      {editMode && (
                        <div
                          className={`absolute inset-0 flex flex-col items-center justify-center gap-2 transition-colors ${
                            dragOverId === project.id
                              ? 'bg-[#DC2626]/45'
                              : 'bg-black/55 hover:bg-black/45'
                          }`}
                        >
                          <Upload className="w-5 h-5 text-white" />
                          <span className="text-[13px] font-semibold text-white">
                            {UI_COPY.gallery.swapImage[lang]}
                          </span>
                        </div>
                      )}
                    </button>

                    <input
                      ref={(el) => {
                        fileInputsRef.current[project.id] = el;
                      }}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={(e) => {
                        const file = e.target.files?.[0];
                        if (file) handleFileSwap(project.id, file);
                      }}
                    />
                  </div>

                  {/* Card Footer — Zero-pill clean metadata */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project, filteredProjects)}
                    className="flex-1 p-5 sm:p-6 flex items-start justify-between gap-4 text-start cursor-pointer focus-ring"
                  >
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 font-['Cairo',sans-serif] text-[12px] text-[#94A3B8] mb-1.5 tabular-nums">
                        <span>{project.sector[lang]}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.year}</span>
                        {project.images && project.images.length > 1 && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span>
                              {lang === 'ar'
                                ? `${project.images.length} صور`
                                : `${project.images.length} images`}
                            </span>
                          </>
                        )}
                      </div>
                      <h3 className="text-[18px] font-semibold text-[#F8FAFC] group-hover:text-white transition-colors truncate">
                        {project.title[lang]}
                      </h3>
                      <p className="mt-1 text-[13px] text-[#94A3B8] truncate">
                        {project.tags.join(' / ')}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="w-9 h-9 rounded-lg border border-white/[0.08] flex items-center justify-center text-[#94A3B8] group-hover:text-white group-hover:border-[#DC2626] group-hover:bg-[#DC2626] transition-colors shrink-0 mt-0.5"
                    >
                      <ArrowIcon className="w-4 h-4" />
                    </span>
                  </button>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
};
