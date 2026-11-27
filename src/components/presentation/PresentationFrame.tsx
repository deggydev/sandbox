import type { ReactNode } from 'react';
import { AppLogo } from '../app/AppLogo';
import { AnimatedBackdrop } from './AnimatedBackdrop';
import { ParticleField } from '../visuals/ParticleField';

interface PresentationFrameProps {
  children: ReactNode;
  headerLeft?: ReactNode;
  headerRight?: ReactNode;
  footerLeft?: ReactNode;
  footerCenter?: ReactNode;
  footerRight?: ReactNode;
}

export function PresentationFrame({ 
  children,
  headerLeft,
  headerRight,
  footerLeft,
  footerCenter,
  footerRight
}: PresentationFrameProps) {
  return (
    <div className="presentation-frame bg-[var(--color-app-bg)] w-full flex flex-col relative text-[var(--color-app-text)] transition-colors" aria-label="Presentacion educativa">
      {/* Header */}
      <header className="presentation-header h-14 sm:h-16 lg:h-20 px-3 sm:px-6 lg:px-10 flex items-center justify-between shrink-0 z-10 relative border-b border-[var(--color-app-border)]/40 lg:border-b-0">
        <div className="shrink-0">{headerLeft || <AppLogo variant="presentation" />}</div>
        {headerRight && (
          <div className="flex items-center justify-end shrink-0 ml-2 z-20">
            {headerRight}
          </div>
        )}
      </header>

      {/* Canvas */}
      <main className="presentation-main flex-1 overflow-y-auto overflow-x-hidden relative flex flex-col custom-slide-scroll">
        <div className="absolute inset-0 z-0 opacity-[0.06]">
          <AnimatedBackdrop />
        </div>
        <div className="absolute inset-0 z-0 opacity-70">
          <ParticleField />
        </div>
        <div className="relative z-10 flex-1 flex flex-col min-h-0">
          {children}
        </div>
      </main>

      {/* Footer */}
      {/* Pie: curso · controles al centro · número de diapositiva */}
      <footer className="presentation-footer h-14 lg:h-16 px-3 sm:px-6 lg:px-10 grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-2 sm:gap-4 shrink-0 border-t border-[var(--color-app-border)] z-10 relative bg-[var(--color-app-surface)]">
        <div className="text-xs sm:text-sm font-semibold tracking-wider text-[var(--color-app-muted)] uppercase truncate">
          {footerLeft}
        </div>
        <div className="justify-self-center">
          {footerCenter}
        </div>
        <div className="hidden md:block justify-self-end text-xs sm:text-sm font-bold text-[var(--color-app-muted)] tracking-widest truncate">
          {footerRight}
        </div>
      </footer>
    </div>
  );
}
