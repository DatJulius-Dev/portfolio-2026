import React from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export const BrandLogo = ({ onDoubleClick, compact = false }) => {
  const navigate = useNavigate();
  const location = useLocation();

  const handleClick = (e) => {
    e.preventDefault();
    if (location.pathname === '/') {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      navigate('/');
      setTimeout(() => window.scrollTo({ top: 0, behavior: 'smooth' }), 60);
    }
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      onDoubleClick={onDoubleClick}
      title="Về đầu trang chủ (Nhấp đúp xem System Info)"
      className="group flex items-center gap-2.5 text-left outline-none cursor-pointer shrink-0 select-none"
    >
      {/* Bespoke Geometric Monogram Mark (HD / TD) */}
      <div className="relative w-10 h-10 flex items-center justify-center">
        <svg
          viewBox="0 0 44 44"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-10 h-10 transition-transform duration-300 group-hover:scale-105"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id="hhtd-stroke" x1="4" y1="4" x2="40" y2="40" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="50%" stopColor="#6366f1" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
            <linearGradient id="hhtd-bg" x1="0" y1="0" x2="44" y2="44" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#0f172a" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>

          {/* Outer Chamfered Hex/Squircle Frame */}
          <path
            d="M12 3H32L41 12V32L32 41H12L3 32V12L12 3Z"
            fill="url(#hhtd-bg)"
            stroke="url(#hhtd-stroke)"
            strokeWidth="1.75"
          />

          {/* Inner Architectural Grid Accent */}
          <path
            d="M13 13V31M13 22H23.5M23.5 13V31"
            stroke="#f8fafc"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Interlocking 'D' Curve in Cyan-Emerald Gradient */}
          <path
            d="M23.5 13H27C30.866 13 33.5 16.05 33.5 22C33.5 27.95 30.866 31 27 31H23.5"
            stroke="url(#hhtd-stroke)"
            strokeWidth="2.8"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Precision Accent Node */}
          <circle cx="13" cy="22" r="1.8" fill="#38bdf8" />
        </svg>
      </div>

      {!compact && (
        <div className="flex flex-col leading-none">
          <div className="flex items-baseline gap-0.5">
            <span className="font-black text-white text-base md:text-lg tracking-tight group-hover:text-cyan-300 transition-colors">
              HHTD
            </span>
            <span className="font-mono font-bold text-xs text-cyan-400">
              .dev
            </span>
          </div>
          <span className="text-[9px] font-bold uppercase tracking-[0.22em] text-slate-400 mt-0.5">
            TIẾN ĐẠT • 2004
          </span>
        </div>
      )}
    </button>
  );
};
