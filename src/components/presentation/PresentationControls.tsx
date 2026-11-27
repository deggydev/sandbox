import { Icon } from '@iconify/react';
import { IconButton } from '../ui/IconButton';
import { useFullscreen } from '../../hooks/useFullscreen';

interface PresentationControlsProps {
  onNext: () => void;
  onPrev: () => void;
  onExit: () => void;
  onOverview: () => void;
  onGoTo: (index: number) => void;
  currentIndex: number;
  totalSlides: number;
  isVisible: boolean;
}

/**
 * Barra de avance + controles. Vive en el centro del pie de página de la
 * presentación (no flota sobre la diapositiva). Se atenúa cuando no se mueve
 * el mouse y vuelve al moverlo.
 */
export function PresentationControls({
  onNext,
  onPrev,
  onExit,
  onOverview,
  onGoTo,
  currentIndex,
  totalSlides,
  isVisible
}: PresentationControlsProps) {
  const { isFullscreen, toggleFullscreen } = useFullscreen();

  return (
    <div
      className={`presentation-controls-dock flex flex-col items-stretch gap-1 transition-opacity duration-300 ${
        isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div
        className="presentation-progress flex items-center gap-[3px] h-2 px-3"
        role="progressbar"
        aria-valuemin={1}
        aria-valuemax={totalSlides}
        aria-valuenow={currentIndex + 1}
        aria-label={`Diapositiva ${currentIndex + 1} de ${totalSlides}`}
      >
        {Array.from({ length: totalSlides }).map((_, i) => (
          <button
            key={i}
            type="button"
            onClick={() => onGoTo(i)}
            aria-label={`Ir a diapositiva ${i + 1}`}
            title={`Diapositiva ${i + 1}`}
            className={`flex-1 rounded-full transition-all duration-200 hover:h-2 hover:bg-[var(--color-app-primary)] ${
              i < currentIndex
                ? 'h-1 bg-[var(--color-app-primary)]/60'
                : i === currentIndex
                ? 'h-1.5 bg-[var(--color-app-primary)]'
                : 'h-1 bg-[var(--color-app-border)]'
            }`}
          />
        ))}
      </div>

      <div className="presentation-controls flex items-center justify-center gap-0.5 sm:gap-1 bg-[var(--color-app-surface)]/90 border border-[var(--color-app-border)] px-1 py-px rounded-full">
        <IconButton size="sm" className="w-7! h-7!" onClick={onExit} aria-label="Salir" title="Salir (Esc)">
          <Icon icon="mdi:close" className="text-lg" />
        </IconButton>

        <div className="w-px h-4 bg-[var(--color-app-border)] mx-0.5" />

        <IconButton size="sm" className="w-7! h-7!" onClick={onOverview} aria-label="Vista general" title="Vista general (G)">
          <Icon icon="mdi:view-grid-outline" className="text-lg" />
        </IconButton>

        <div className="w-px h-4 bg-[var(--color-app-border)] mx-0.5" />

        <IconButton
          size="sm"
          className="w-7! h-7!"
          onClick={onPrev}
          disabled={currentIndex === 0}
          aria-label="Anterior"
          title="Anterior (Flecha Izquierda)"
        >
          <Icon icon="mdi:chevron-left" className="text-xl" />
        </IconButton>

        <span className="text-xs sm:text-sm font-bold min-w-[2.75rem] sm:min-w-[3.25rem] text-center text-[var(--color-app-text)] select-none tabular-nums">
          {currentIndex + 1} / {totalSlides}
        </span>

        <IconButton
          size="sm"
          className="w-7! h-7!"
          onClick={onNext}
          disabled={currentIndex === totalSlides - 1}
          aria-label="Siguiente"
          title="Siguiente (Flecha Derecha)"
        >
          <Icon icon="mdi:chevron-right" className="text-xl" />
        </IconButton>

        <div className="w-px h-4 bg-[var(--color-app-border)] mx-0.5" />

        <IconButton size="sm" className="w-7! h-7!" onClick={toggleFullscreen} aria-label="Pantalla completa" title="Pantalla completa (F)">
          <Icon icon={isFullscreen ? 'mdi:fullscreen-exit' : 'mdi:fullscreen'} className="text-lg" />
        </IconButton>
      </div>
    </div>
  );
}
