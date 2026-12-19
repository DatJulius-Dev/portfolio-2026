import React, { useEffect, useRef, useState } from 'react';

export const THEME_PRESETS = {
  auto: {
    id: 'auto',
    label: 'Tự động',
    shortLabel: 'Auto',
    dot: 'linear-gradient(135deg, #38bdf8, #34d399, #a78bfa)',
    base: '#030816',
    g1: 'rgba(56, 189, 248, 0.16)',
    g2: 'rgba(16, 185, 129, 0.13)',
    g3: 'rgba(139, 92, 246, 0.13)',
  },
  spring: {
    id: 'spring',
    label: 'Xuân',
    shortLabel: 'Xuân',
    dot: 'linear-gradient(135deg, #34d399, #f472b6)',
    base: '#041214',
    g1: 'rgba(16, 185, 129, 0.20)',
    g2: 'rgba(244, 114, 182, 0.14)',
    g3: 'rgba(45, 212, 191, 0.13)',
  },
  summer: {
    id: 'summer',
    label: 'Hạ',
    shortLabel: 'Hạ',
    dot: 'linear-gradient(135deg, #06b6d4, #3b82f6)',
    base: '#030d1d',
    g1: 'rgba(6, 182, 212, 0.22)',
    g2: 'rgba(59, 130, 246, 0.18)',
    g3: 'rgba(14, 165, 233, 0.14)',
  },
  autumn: {
    id: 'autumn',
    label: 'Thu',
    shortLabel: 'Thu',
    dot: 'linear-gradient(135deg, #f59e0b, #fb7185)',
    base: '#120a0e',
    g1: 'rgba(245, 158, 11, 0.18)',
    g2: 'rgba(244, 63, 94, 0.15)',
    g3: 'rgba(168, 85, 247, 0.13)',
  },
  winter: {
    id: 'winter',
    label: 'Đông',
    shortLabel: 'Đông',
    dot: 'linear-gradient(135deg, #60a5fa, #818cf8)',
    base: '#04091a',
    g1: 'rgba(96, 165, 250, 0.20)',
    g2: 'rgba(99, 102, 241, 0.18)',
    g3: 'rgba(148, 163, 184, 0.11)',
  },
};

const SCROLL_STOPS = [
  {
    base: '#03091a',
    g1: 'rgba(59, 130, 246, 0.20)',
    g2: 'rgba(16, 185, 129, 0.14)',
    g3: 'rgba(99, 102, 241, 0.15)',
  },
  {
    base: '#041219',
    g1: 'rgba(6, 182, 212, 0.20)',
    g2: 'rgba(16, 185, 129, 0.17)',
    g3: 'rgba(59, 130, 246, 0.13)',
  },
  {
    base: '#09091f',
    g1: 'rgba(139, 92, 246, 0.20)',
    g2: 'rgba(59, 130, 246, 0.16)',
    g3: 'rgba(236, 72, 153, 0.11)',
  },
  {
    base: '#0f0c18',
    g1: 'rgba(245, 158, 11, 0.16)',
    g2: 'rgba(139, 92, 246, 0.17)',
    g3: 'rgba(59, 130, 246, 0.15)',
  },
];

/**
 * Zero-lag GPU-friendly dynamic background:
 * - Uses pure CSS radial-gradients (NO heavy filter: blur(140px) passes!)
 * - Updates cursor spotlight via direct DOM CSS custom properties (ZERO React re-renders)
 */
export const AmbientBackground = ({ theme = 'auto' }) => {
  const [scrollStage, setScrollStage] = useState(0);
  const spotRef = useRef(null);

  useEffect(() => {
    if (theme !== 'auto') return undefined;
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      window.requestAnimationFrame(() => {
        const docHeight =
          document.documentElement.scrollHeight - window.innerHeight;
        if (docHeight > 0) {
          const ratio = Math.min(Math.max(window.scrollY / docHeight, 0), 0.999);
          const nextStage = Math.min(
            SCROLL_STOPS.length - 1,
            Math.floor(ratio * SCROLL_STOPS.length)
          );
          setScrollStage((prev) => (prev === nextStage ? prev : nextStage));
        }
        ticking = false;
      });
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, [theme]);

  useEffect(() => {
    let rafId = null;
    const onMove = (e) => {
      if (rafId || !spotRef.current) return;
      const x = Math.round((e.clientX / window.innerWidth) * 100);
      const y = Math.round((e.clientY / window.innerHeight) * 100);
      rafId = window.requestAnimationFrame(() => {
        if (spotRef.current) {
          spotRef.current.style.setProperty('--sx', `${x}%`);
          spotRef.current.style.setProperty('--sy', `${y}%`);
        }
        rafId = null;
      });
    };
    window.addEventListener('mousemove', onMove, { passive: true });
    return () => {
      window.removeEventListener('mousemove', onMove);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  const active =
    theme === 'auto'
      ? SCROLL_STOPS[scrollStage]
      : THEME_PRESETS[theme] || THEME_PRESETS.auto;

  const meshGradient = [
    `radial-gradient(640px circle at 14% 16%, ${active.g1}, transparent 68%)`,
    `radial-gradient(680px circle at 88% 42%, ${active.g2}, transparent 68%)`,
    `radial-gradient(640px circle at 42% 88%, ${active.g3}, transparent 68%)`,
  ].join(', ');

  return (
    <div
      className="fixed inset-0 z-0 pointer-events-none overflow-hidden transition-colors duration-700"
      style={{ backgroundColor: active.base }}
      aria-hidden="true"
    >
      {/* Pure Radial-Gradient Aurora (zero blur filter overhead) */}
      <div
        className="absolute inset-0 transition-opacity duration-700"
        style={{ backgroundImage: meshGradient }}
      />

      {/* Zero-rerender Cursor Spotlight via CSS variables */}
      <div
        ref={spotRef}
        className="hidden md:block absolute inset-0"
        style={{
          '--sx': '50%',
          '--sy': '28%',
          background:
            'radial-gradient(520px circle at var(--sx) var(--sy), rgba(56, 189, 248, 0.075), transparent 65%)',
        }}
      />

      {/* Subtle Architectural Dot Grid */}
      <div
        className="absolute inset-0 opacity-[0.12]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(148,163,184,0.35) 1px, transparent 1px)',
          backgroundSize: '44px 44px',
        }}
      />
    </div>
  );
};
