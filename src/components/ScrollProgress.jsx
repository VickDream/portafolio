import { useEffect, useRef } from 'react';
import '../styles/ScrollProgress.css';

/**
 * Barra de progreso de lectura en la parte superior.
 * Se actualiza por requestAnimationFrame desde el contenedor que scrollea,
 * sin re-render de React en cada frame.
 */
export default function ScrollProgress({ containerRef }) {
  const barRef = useRef(null);

  useEffect(() => {
    const container = containerRef.current;
    const bar = barRef.current;
    if (!container || !bar) return;

    let frame = 0;

    const update = () => {
      const max = container.scrollHeight - container.clientHeight;
      const progress = max > 0 ? container.scrollTop / max : 0;
      bar.style.transform = `scaleX(${Math.min(progress, 1)})`;
      frame = 0;
    };

    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    container.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);

    return () => {
      if (frame) cancelAnimationFrame(frame);
      container.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, [containerRef]);

  return (
    <div className="scroll-progress" aria-hidden="true">
      <span className="scroll-progress-bar" ref={barRef} />
    </div>
  );
}
