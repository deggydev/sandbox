import { useState, useEffect, useRef, useCallback, useMemo } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { PresentationFrame } from './PresentationFrame';
import { PresentationControls } from './PresentationControls';
import { SlideRenderer } from './SlideRenderer';
import { SlideOverview } from './SlideOverview';
import { ThemeSwitcher } from '../app/ThemeSwitcher';
import { usePresentation } from '../../hooks/usePresentation';
import { useKeyboardNavigation } from '../../hooks/useKeyboardNavigation';
import { StepNavContext, type StepHandler, type StepNav } from './stepNavigation';

interface PresentationPlayerProps {
  slides: any[];
  courseCode: string;
  contextTitle: string; // e.g. "Semana 01 | Conocimiento teórico"
}

export function PresentationPlayer({ slides, courseCode, contextTitle }: PresentationPlayerProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const [controlsVisible, setControlsVisible] = useState(true);
  const [overviewOpen, setOverviewOpen] = useState(false);
  const touchStartXRef = useRef<number | null>(null);
  const touchStartYRef = useRef<number | null>(null);
  
  const { currentIndex, nextSlide, previousSlide, goToSlide, totalSlides } = usePresentation(slides.length);

  // Diapositivas con pasos: primero avanzan sus pasos y luego la diapositiva.
  const stepHandlerRef = useRef<StepHandler | null>(null);
  const [entry, setEntry] = useState<'start' | 'end'>('start');
  const registerStepHandler = useCallback((handler: StepHandler) => {
    stepHandlerRef.current = handler;
    return () => {
      if (stepHandlerRef.current === handler) stepHandlerRef.current = null;
    };
  }, []);
  const stepNav = useMemo<StepNav>(() => ({ register: registerStepHandler, entry }), [registerStepHandler, entry]);

  const handleNext = () => {
    if (stepHandlerRef.current?.next()) return;
    setEntry('start');
    nextSlide();
  };

  const handlePrev = () => {
    if (stepHandlerRef.current?.prev()) return;
    setEntry('end');
    previousSlide();
  };

  const handleGoTo = (index: number) => {
    setEntry('start');
    goToSlide(index);
  };

  const handleExit = () => {
    if (overviewOpen) {
      setOverviewOpen(false);
      return;
    }
    if (document.fullscreenElement && document.exitFullscreen) {
      document.exitFullscreen().catch(console.error);
    }
    // Si la presentación se abrió directo (enlace o pestaña nueva), no hay
    // página anterior en el historial: navigate(-1) no haría nada.
    const historyIdx = (window.history.state as { idx?: number } | null)?.idx ?? 0;
    if (historyIdx > 0) {
      navigate(-1);
      return;
    }
    const parentPath = location.pathname.replace(/\/(?:(?:theory|workshop)\/)?present\/?$/, '') || '/';
    navigate(parentPath, { replace: true });
  };

  const handleFullscreenToggle = () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen().catch(console.error);
    } else if (document.exitFullscreen) {
      document.exitFullscreen().catch(console.error);
    }
  };

  useKeyboardNavigation({
    onNext: handleNext,
    onPrev: handlePrev,
    onFullscreenToggle: handleFullscreenToggle,
    onOverview: () => setOverviewOpen(true),
    onExit: handleExit
  });

  // Auto-hide controls logic for mouse and touch
  useEffect(() => {
    let timeoutId: number;
    
    const showControlsBriefly = () => {
      setControlsVisible(true);
      clearTimeout(timeoutId);
      timeoutId = window.setTimeout(() => {
        setControlsVisible(false);
      }, 3500); // hide after 3.5s of inactivity
    };

    window.addEventListener('mousemove', showControlsBriefly);
    window.addEventListener('touchstart', showControlsBriefly, { passive: true });
    
    // Initial hide
    timeoutId = window.setTimeout(() => setControlsVisible(false), 3500);

    return () => {
      window.removeEventListener('mousemove', showControlsBriefly);
      window.removeEventListener('touchstart', showControlsBriefly);
      clearTimeout(timeoutId);
    };
  }, []);

  // Touch swipe handling for mobile devices
  const handleTouchStart = (e: React.TouchEvent) => {
    touchStartXRef.current = e.touches[0].clientX;
    touchStartYRef.current = e.touches[0].clientY;
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    if (touchStartXRef.current === null || touchStartYRef.current === null) return;
    
    const touchEndX = e.changedTouches[0].clientX;
    const touchEndY = e.changedTouches[0].clientY;
    
    const diffX = touchStartXRef.current - touchEndX;
    const diffY = touchStartYRef.current - touchEndY;

    // Only trigger if horizontal swipe is significantly stronger than vertical scroll
    if (Math.abs(diffX) > Math.abs(diffY) && Math.abs(diffX) > 50) {
      if (diffX > 0) {
        // Swiped Left -> Next slide (o siguiente paso)
        handleNext();
      } else {
        // Swiped Right -> Previous slide (o paso anterior)
        handlePrev();
      }
    }

    touchStartXRef.current = null;
    touchStartYRef.current = null;
  };

  const currentSlideData = slides[currentIndex];

  if (!currentSlideData) {
    return (
      <div className="text-white text-center p-10">
        <h2 className="text-2xl font-bold">No hay diapositivas disponibles</h2>
        <button onClick={handleExit} className="mt-4 px-4 py-2 bg-blue-600 rounded">Volver</button>
      </div>
    );
  }

  return (
    <div 
      className="relative w-full h-full min-h-screen lg:min-h-0 flex items-center justify-center cursor-default select-none overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      role="application"
      aria-label="Reproductor de presentacion"
    >
      <PresentationFrame
        headerRight={
          <div className="flex items-center gap-2 sm:gap-3">
            <span className="hidden md:inline text-xs sm:text-sm font-semibold text-[var(--color-app-muted)] truncate max-w-[280px]">
              {contextTitle}
            </span>
            <ThemeSwitcher />
          </div>
        }
        footerLeft={courseCode}
        footerCenter={
          <PresentationControls
            onNext={handleNext}
            onPrev={handlePrev}
            onExit={handleExit}
            onOverview={() => setOverviewOpen(true)}
            onGoTo={handleGoTo}
            currentIndex={currentIndex}
            totalSlides={totalSlides}
            isVisible={controlsVisible}
          />
        }
        footerRight={`Diapositiva ${currentIndex + 1} de ${totalSlides}`}
      >
        <StepNavContext.Provider value={stepNav}>
          <div key={currentIndex} className="slide-enter flex-1 flex flex-col min-h-0">
            <SlideRenderer slide={currentSlideData} />
          </div>
        </StepNavContext.Provider>
      </PresentationFrame>

      {overviewOpen && (
        <SlideOverview
          slides={slides}
          currentIndex={currentIndex}
          onSelect={(index) => {
            handleGoTo(index);
            setOverviewOpen(false);
          }}
          onClose={() => setOverviewOpen(false)}
        />
      )}
    </div>
  );
}
