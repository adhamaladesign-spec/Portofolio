import { useCallback, useEffect, useState } from 'react';
import {
  Language,
  PORTFOLIO_PROJECTS,
  PortfolioProject,
} from './data/projects';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { BeforeAfterSection } from './components/BeforeAfterSection';
import { PortfolioGallery } from './components/PortfolioGallery';
import { ServicesSection } from './components/ServicesSection';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ProjectLightbox } from './components/ProjectLightbox';
import { AboutSection } from './components/AboutSection';
import { ContactFooter } from './components/ContactFooter';
import { CustomCursor } from './components/CustomCursor';

const STORAGE_LANG_KEY = 'adham_portfolio_lang';
const STORAGE_IMAGES_KEY = 'adham_portfolio_custom_images';

export default function App() {
  const [lang, setLang] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_LANG_KEY);
      if (saved === 'en' || saved === 'ar') return saved;
    } catch {
      // Ignore storage errors
    }
    return 'en';
  });

  // Hidden Edit Preview: enabled only via ?edit=1 query param or Ctrl+Shift+E / Cmd+Shift+E
  const [showEditControls, setShowEditControls] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    return new URLSearchParams(window.location.search).get('edit') === '1';
  });
  const [editMode, setEditMode] = useState(false);
  const [selectedService, setSelectedService] = useState<string | undefined>(
    undefined
  );

  const [customImages, setCustomImages] = useState<Record<string, string>>(() => {
    try {
      const raw = localStorage.getItem(STORAGE_IMAGES_KEY);
      if (raw) return JSON.parse(raw) as Record<string, string>;
    } catch {
      // Ignore storage errors
    }
    return {};
  });

  const [lightboxState, setLightboxState] = useState<{
    project: PortfolioProject;
    list: PortfolioProject[];
  } | null>(null);

  // Sync HTML direction and language cleanly for RTL/LTR
  useEffect(() => {
    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    document.documentElement.lang = lang;
    document.documentElement.dir = dir;
    try {
      localStorage.setItem(STORAGE_LANG_KEY, lang);
    } catch {
      // Ignore storage errors
    }
  }, [lang]);

  // Secret keyboard shortcut for owner Edit Preview toggle (Ctrl/Cmd + Shift + E)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key.toLowerCase() === 'e') {
        e.preventDefault();
        setShowEditControls((prev) => {
          const next = !prev;
          if (!next) setEditMode(false);
          return next;
        });
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const handleToggleLang = useCallback(() => {
    setLang((prev) => (prev === 'en' ? 'ar' : 'en'));
  }, []);

  const handleImageSwap = useCallback((key: string, dataUrl: string) => {
    setCustomImages((prev) => {
      const next = { ...prev, [key]: dataUrl };
      try {
        localStorage.setItem(STORAGE_IMAGES_KEY, JSON.stringify(next));
      } catch {
        // Quota exceeded — keep in memory for the current session
      }
      return next;
    });
  }, []);

  const handleResetImages = useCallback(() => {
    setCustomImages({});
    try {
      localStorage.removeItem(STORAGE_IMAGES_KEY);
    } catch {
      // Ignore storage errors
    }
  }, []);

  const handleSelectProject = useCallback(
    (project: PortfolioProject, visibleList: PortfolioProject[]) => {
      setLightboxState({
        project,
        list: visibleList.length > 0 ? visibleList : PORTFOLIO_PROJECTS,
      });
    },
    []
  );

  const handleCloseLightbox = useCallback(() => {
    setLightboxState(null);
  }, []);

  const handlePrevProject = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev) return null;
      const idx = prev.list.findIndex((p) => p.id === prev.project.id);
      const nextIdx = (idx - 1 + prev.list.length) % prev.list.length;
      return { ...prev, project: prev.list[nextIdx] };
    });
  }, []);

  const handleNextProject = useCallback(() => {
    setLightboxState((prev) => {
      if (!prev) return null;
      const idx = prev.list.findIndex((p) => p.id === prev.project.id);
      const nextIdx = (idx + 1) % prev.list.length;
      return { ...prev, project: prev.list[nextIdx] };
    });
  }, []);

  const currentLightboxIndex = lightboxState
    ? Math.max(
        0,
        lightboxState.list.findIndex((p) => p.id === lightboxState.project.id)
      )
    : 0;

  return (
    <div className="min-h-screen bg-[#0B0B0E] text-[#F8FAFC] flex flex-col">
      <CustomCursor />
      <Navbar lang={lang} onToggleLang={handleToggleLang} />

      <main className="flex-1">
        <Hero lang={lang} customPortrait={customImages['portrait']} />

        <BeforeAfterSection
          lang={lang}
          showEditControls={showEditControls}
          editMode={editMode}
          onToggleEditMode={() => setEditMode((prev) => !prev)}
          hasCustomImages={Object.keys(customImages).length > 0}
          onResetImages={handleResetImages}
          customImages={customImages}
          onImageSwap={handleImageSwap}
        />

        <PortfolioGallery
          lang={lang}
          editMode={editMode}
          customImages={customImages}
          onImageSwap={handleImageSwap}
          onSelectProject={handleSelectProject}
        />

        <ServicesSection
          lang={lang}
          onChooseService={(serviceTitle) => setSelectedService(serviceTitle)}
        />

        <TestimonialsSection lang={lang} />

        <AboutSection lang={lang} />
      </main>

      <ContactFooter lang={lang} selectedService={selectedService} />

      <ProjectLightbox
        project={lightboxState?.project || null}
        lang={lang}
        customImage={
          lightboxState
            ? customImages[`project-${lightboxState.project.id}`]
            : undefined
        }
        currentIndex={currentLightboxIndex}
        totalCount={lightboxState?.list.length || 0}
        onClose={handleCloseLightbox}
        onPrevious={handlePrevProject}
        onNext={handleNextProject}
      />
    </div>
  );
}
