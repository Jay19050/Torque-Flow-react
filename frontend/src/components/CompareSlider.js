import { useCallback, useRef, useState } from 'react';
import '../styles/sections.css';

const STEP = 4;
const MIN = 4;
const MAX = 96;

/* Draggable before/after comparison. Pointer drag anywhere on the frame,
   full keyboard support on the handle (arrows/Home/End). The top layer is
   clipped from the right; nothing autoplays so reduced-motion needs no
   special case. */
function CompareSlider({ before, after, label = 'Before and after comparison' }) {
  const [pos, setPos] = useState(50);
  const trackRef = useRef(null);

  const clamp = (pct) => Math.min(MAX, Math.max(MIN, Math.round(pct)));

  const setFromClientX = useCallback((clientX) => {
    const el = trackRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    if (rect.width === 0) return;
    setPos(clamp(((clientX - rect.left) / rect.width) * 100));
  }, []);

  const onPointerDown = (e) => {
    e.currentTarget.setPointerCapture?.(e.pointerId);
    setFromClientX(e.clientX);
    const move = (ev) => setFromClientX(ev.clientX);
    const up = () => {
      window.removeEventListener('pointermove', move);
      window.removeEventListener('pointerup', up);
    };
    window.addEventListener('pointermove', move);
    window.addEventListener('pointerup', up);
  };

  const onKeyDown = (e) => {
    if (e.key === 'ArrowLeft') { e.preventDefault(); setPos((p) => Math.max(MIN, p - STEP)); }
    else if (e.key === 'ArrowRight') { e.preventDefault(); setPos((p) => Math.min(MAX, p + STEP)); }
    else if (e.key === 'Home') { e.preventDefault(); setPos(MIN); }
    else if (e.key === 'End') { e.preventDefault(); setPos(MAX); }
  };

  return (
    <div ref={trackRef} className="tf-compare" onPointerDown={onPointerDown}>
      <img
        className="tf-compare__img"
        src={after.src}
        alt={after.alt}
        loading="lazy"
        draggable={false}
      />
      <img
        className="tf-compare__img tf-compare__img--before"
        src={before.src}
        alt={before.alt || ''}
        aria-hidden={before.alt ? undefined : 'true'}
        loading="lazy"
        draggable={false}
        style={{ clipPath: `inset(0 ${100 - pos}% 0 0)` }}
      />
      <span className="tf-compare__tag tf-compare__tag--before">Before</span>
      <span className="tf-compare__tag tf-compare__tag--after">After</span>
      <div className="tf-compare__divider" style={{ left: `${pos}%` }} aria-hidden="true" />
      <button
        type="button"
        className="tf-compare__handle"
        style={{ left: `${pos}%` }}
        role="slider"
        aria-label={label}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={pos}
        aria-valuetext={`${pos} percent after`}
        onKeyDown={onKeyDown}
        onClick={(e) => e.stopPropagation()}
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor"
             strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M9 6 3 12l6 6" />
          <path d="m15 6 6 6-6 6" />
        </svg>
      </button>
    </div>
  );
}

export default CompareSlider;
