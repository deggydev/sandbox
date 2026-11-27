import { createContext, useContext } from 'react';

/**
 * Navegación por pasos dentro de una diapositiva.
 * Una diapositiva con pasos (tipo `steps`) registra su manejador: las flechas,
 * el espacio y los botones del reproductor avanzan primero los pasos y, al
 * llegar al último, pasan a la siguiente diapositiva.
 */
export interface StepHandler {
  /** Devuelve true si avanzó un paso (y el reproductor no debe cambiar de diapositiva). */
  next: () => boolean;
  /** Devuelve true si retrocedió un paso. */
  prev: () => boolean;
}

export interface StepNav {
  /** Registra el manejador de la diapositiva actual; devuelve la función para quitarlo. */
  register: (handler: StepHandler) => () => void;
  /** 'end' cuando se llegó retrocediendo: la diapositiva se muestra completa. */
  entry: 'start' | 'end';
}

export const StepNavContext = createContext<StepNav>({
  register: () => () => {},
  entry: 'start',
});

export function useStepNav() {
  return useContext(StepNavContext);
}
