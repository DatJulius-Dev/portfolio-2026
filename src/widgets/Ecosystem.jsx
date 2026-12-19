import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Github,
  Database,
  Cpu,
  Zap,
  Code,
  Coffee,
  Infinity as InfinityIcon,
  HardDrive,
  Box,
  Binary,
  Terminal,
  Flame,
} from 'lucide-react';

const satellites = [
  { id: 'github', label: 'GitHub', icon: <Github size={19} />, color: '#e2e8f0', features: ['Actions', 'Repos', 'Security'] },
  { id: 'react', label: 'React', icon: <Code size={19} />, color: '#61dafb', features: ['Hooks', 'Tailwind', 'SPA'] },
  { id: 'java', label: 'Java', icon: <Coffee size={19} />, color: '#f89820', features: ['Spring Boot', 'JVM', 'OOP'] },
  { id: 'mysql', label: 'MySQL', icon: <Database size={19} />, color: '#38bdf8', features: ['Relational', 'SQL', 'ACID'] },
  { id: 'c_lang', label: 'C / C++', icon: <Binary size={19} />, color: '#a8b9cc', features: ['Pointer', 'Low-level', 'Algorithms'] },
  { id: 'supabase', label: 'Supabase', icon: <Database size={19} />, color: '#3ecf8e', features: ['Postgres', 'Auth', 'Edge'] },
  { id: 'jenkins', label: 'CI/CD', icon: <InfinityIcon size={19} />, color: '#f43f5e', features: ['Render', 'Cron-job', 'UptimeRobot'] },
  { id: 'docker', label: 'Docker', icon: <Box size={19} />, color: '#2496ed', features: ['Container', 'Image', 'Compose'] },
  { id: 'firebase', label: 'Firebase', icon: <Flame size={19} />, color: '#ffca28', features: ['Firestore', 'Auth', 'Hosting'] },
  { id: 'python', label: 'Python', icon: <Terminal size={19} />, color: '#60a5fa', features: ['AI/ML', 'FastAPI', 'Data'] },
  { id: 'kernel', label: 'IT Admin', icon: <Cpu size={19} />, color: '#fb923c', features: ['Windows', 'LAN/Printer', 'VBA Macro'] },
  { id: 'mongodb', label: 'MongoDB', icon: <HardDrive size={19} />, color: '#47a248', features: ['NoSQL', 'Atlas', 'JSON'] },
];

export const Ecosystem = () => {
  const [activeId, setActiveId] = useState(null);
  const activeItem = satellites.find((s) => s.id === activeId) || null;

  return (
    <section className="relative min-h-[680px] lg:min-h-[820px] flex flex-col items-center justify-center py-20 overflow-hidden bg-transparent font-sans">
      <div className="relative z-20 text-center px-6 mb-6">
        <span className="text-[10px] font-extrabold uppercase tracking-[0.4em] text-blue-400">
          Interactive Orbit
        </span>
        <h2 className="text-3xl md:text-5xl font-black text-white uppercase italic tracking-tight mt-2 pr-2">
          Tech{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-400 pr-2">
            Ecosystem
          </span>
        </h2>
        <p className="text-slate-400 text-xs md:text-sm mt-2">
          Di chuột hoặc chạm vào từng biểu tượng để xem chi tiết — quỹ đạo sẽ tự tạm dừng mượt mà
        </p>
      </div>

      {/* Pure CSS GPU-Composited Orbit (zero React interval re-renders, zero overlapping pills) */}
      <div className="relative w-[680px] h-[680px] -my-32 sm:-my-14 lg:my-0 scale-[0.52] sm:scale-[0.78] lg:scale-100 flex items-center justify-center">
        {/* Static Orbit Track Rings */}
        <div className="absolute w-[560px] h-[560px] border border-white/10 rounded-full pointer-events-none" />
        <div className="absolute w-[390px] h-[390px] border border-dashed border-white/[0.06] rounded-full pointer-events-none" />

        {/* Central Interactive Core HUD — Displays hovered tech cleanly without EVER overlapping */}
        <div className="relative z-40 flex items-center justify-center">
          <AnimatePresence mode="wait">
            {activeItem ? (
              <motion.div
                key={activeItem.id}
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.18 }}
                className="w-[300px] px-6 py-5 rounded-3xl bg-[#070f24]/95 border border-white/15 shadow-2xl text-center"
                style={{ boxShadow: `0 0 40px ${activeItem.color}25` }}
              >
                <div className="flex items-center justify-center gap-2.5 mb-3">
                  <span
                    className="w-9 h-9 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center"
                    style={{ color: activeItem.color }}
                  >
                    {activeItem.icon}
                  </span>
                  <h3 className="text-lg font-black text-white uppercase tracking-tight">
                    {activeItem.label}
                  </h3>
                </div>

                {/* Clean horizontal flex-wrap pills — guaranteed zero overlap at any rotation angle */}
                <div className="flex flex-wrap items-center justify-center gap-2">
                  {activeItem.features.map((feat) => (
                    <span
                      key={feat}
                      className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-white/15 text-[11px] font-bold text-slate-100 uppercase tracking-wide whitespace-nowrap"
                      style={{ borderColor: `${activeItem.color}55` }}
                    >
                      <span
                        className="w-1.5 h-1.5 rounded-full shrink-0"
                        style={{ backgroundColor: activeItem.color }}
                      />
                      {feat}
                    </span>
                  ))}
                </div>
              </motion.div>
            ) : (
              <motion.div
                key="core-idle"
                initial={{ opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.92 }}
                transition={{ duration: 0.18 }}
                className="flex flex-col items-center gap-3"
              >
                <div className="w-24 h-24 bg-slate-900/90 border border-blue-500/40 rounded-[2rem] flex items-center justify-center shadow-[0_0_50px_rgba(59,130,246,0.22)]">
                  <Zap size={38} className="text-blue-400 fill-blue-400/10" />
                </div>
                <span className="text-[10px] font-extrabold uppercase tracking-[0.28em] text-slate-400">
                  12 Core Technologies
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Rotating Ring Container — pauses smoothly when any satellite is hovered */}
        <div
          className={`absolute inset-0 orbit-ring ${activeId ? 'orbit-paused' : ''}`}
        >
          {satellites.map((s, i) => {
            const angleDeg = i * (360 / satellites.length);
            const angleRad = (angleDeg * Math.PI) / 180;
            const radius = 280;
            const x = Math.round(Math.cos(angleRad) * radius * 100) / 100;
            const y = Math.round(Math.sin(angleRad) * radius * 100) / 100;
            const isSelected = activeId === s.id;

            return (
              <div
                key={s.id}
                className="absolute"
                style={{
                  left: '50%',
                  top: '50%',
                  transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                  zIndex: isSelected ? 60 : 20,
                }}
              >
                {/* Counter-rotating wrapper keeps icons upright at all times */}
                <div className={`orbit-counter ${activeId ? 'orbit-paused' : ''}`}>
                  <button
                    type="button"
                    onMouseEnter={() => setActiveId(s.id)}
                    onMouseLeave={() => setActiveId(null)}
                    onClick={() => setActiveId((prev) => (prev === s.id ? null : s.id))}
                    aria-label={s.label}
                    className="relative group cursor-pointer outline-none"
                  >
                    <div
                      className={`w-14 h-14 bg-slate-950/90 border rounded-2xl flex items-center justify-center transition-transform duration-200 ${
                        isSelected
                          ? 'scale-125 border-white/60'
                          : 'border-white/15 hover:scale-110 hover:border-white/40'
                      }`}
                      style={{
                        boxShadow: isSelected
                          ? `0 0 32px ${s.color}55`
                          : '0 8px 20px rgba(0,0,0,0.4)',
                      }}
                    >
                      <div style={{ color: s.color }}>{s.icon}</div>
                    </div>

                    {/* Clean Compact Name Badge directly below icon */}
                    {isSelected && (
                      <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 px-2.5 py-0.5 bg-slate-900 border border-white/20 rounded-md text-[10px] font-extrabold text-white uppercase tracking-wider whitespace-nowrap shadow-lg pointer-events-none">
                        {s.label}
                      </div>
                    )}
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style>{`
        @keyframes orbit-spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        @keyframes orbit-spin-reverse {
          from { transform: rotate(0deg); }
          to { transform: rotate(-360deg); }
        }
        .orbit-ring {
          animation: orbit-spin 55s linear infinite;
          will-change: transform;
        }
        .orbit-counter {
          animation: orbit-spin-reverse 55s linear infinite;
          will-change: transform;
        }
        .orbit-paused {
          animation-play-state: paused !important;
        }
      `}</style>
    </section>
  );
};
