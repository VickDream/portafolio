import { useRef } from 'react';

/**
 * Inclina un elemento en 3D siguiendo el puntero y mueve un "glare" sobre él.
 *
 * Se usan variables CSS (no estado de React) para no re-renderizar
 * en cada movimiento del mouse.
 *
 * Uso:
 *   const tilt = useTilt();
 *   <div ref={tilt.ref} onMouseMove={(e) => tilt.onMouseMove(tilt.ref, e)} />
 */
export default function useTilt() {
  const ref = useRef(null);

  const onMouseMove = (elRef, event, { max = 8, scale = 1.02 } = {}) => {
    const el = elRef?.current;
    if (!el) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    const rect = el.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const x = Math.max(0, Math.min(1, (event.clientX - rect.left) / rect.width));
    const y = Math.max(0, Math.min(1, (event.clientY - rect.top) / rect.height));

    el.style.setProperty('--tilt-x', `${((0.5 - y) * max * 2).toFixed(2)}deg`);
    el.style.setProperty('--tilt-y', `${((x - 0.5) * max * 2).toFixed(2)}deg`);
    el.style.setProperty('--glare-x', `${(x * 100).toFixed(1)}%`);
    el.style.setProperty('--glare-y', `${(y * 100).toFixed(1)}%`);
    el.style.setProperty('--tilt-scale', scale);
  };

  const onMouseLeave = (elRef) => {
    const el = elRef?.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--tilt-scale', 1);
  };

  return { ref, onMouseMove, onMouseLeave };
}
