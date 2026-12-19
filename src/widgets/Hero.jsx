import React, { useState, useEffect, useRef, useCallback } from 'react';
import {
  Sparkles,
  Cpu,
  Layers,
  BookOpen,
  Clock,
  Copy,
  Check,
  Command,
} from 'lucide-react';

const FULL_HERO_TEXT =
  'Kết nối tư duy Phân tích Nghiệp vụ (BA), Phân tích Dữ liệu (Data Analysis), Tự động hóa doanh nghiệp (VBA / Web) và Kỹ thuật AI/Full-Stack để xây dựng những hệ thống thực chiến — từ y tế số, nhà máy HFE đến EdTech và trợ lý Sen AI.';

// Isolated Typewriter — prevents HomePage from re-rendering while typing
const HeroTypewriter = () => {
  const [displayed, setDisplayed] = useState('');
  const [done, setDone] = useState(false);

  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i < FULL_HERO_TEXT.length) {
        setDisplayed(FULL_HERO_TEXT.slice(0, i + 1));
        i++;
      } else {
        clearInterval(interval);
        setDone(true);
      }
    }, 22);
    return () => clearInterval(interval);
  }, []);

  return (
    <p className="text-slate-300 text-base md:text-lg font-medium leading-relaxed min-h-[82px]">
      {displayed}
      {!done && (
        <span className="inline-block w-1 h-5 ml-1.5 bg-blue-400 animate-pulse align-middle" />
      )}
    </p>
  );
};

// Isolated Live Vietnam Clock (updates only itself once per 30s)
const VietnamClock = () => {
  const getVNTime = () =>
    new Intl.DateTimeFormat('vi-VN', {
      hour: '2-digit',
      minute: '2-digit',
      timeZone: 'Asia/Ho_Chi_Minh',
    }).format(new Date());

  const [time, setTime] = useState(getVNTime);

  useEffect(() => {
    const id = setInterval(() => setTime(getVNTime()), 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className="inline-flex items-center gap-1.5 text-slate-300 font-mono text-xs">
      <Clock size={12} className="text-cyan-400" />
      {time} <span className="text-slate-500">GMT+7</span>
    </span>
  );
};

// Sub-component: Hiệu ứng giải mã ký tự (Hacker Scramble)
const HackerText = ({ text, className }) => {
  const [displayText, setDisplayText] = useState(text);
  const intervalRef = useRef(null);
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890@#$%&*';

  const scramble = useCallback(() => {
    let iteration = 0;
    clearInterval(intervalRef.current);

    intervalRef.current = setInterval(() => {
      setDisplayText(
        text
          .split('')
          .map((_, index) => {
            if (index < iteration) return text[index];
            return chars[Math.floor(Math.random() * chars.length)];
          })
          .join('')
      );

      if (iteration >= text.length) {
        clearInterval(intervalRef.current);
      }
      iteration += 1 / 3;
    }, 30);
  }, [text]);

  useEffect(() => {
    scramble();
    return () => clearInterval(intervalRef.current);
  }, [scramble]);

  return (
    <span onMouseEnter={scramble} className={`cursor-pointer ${className}`}>
      {displayText}
    </span>
  );
};

export const Hero = ({
  onScrollDown,
  onScrollProducts,
  onScrollResearch,
  onOpenCommand,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText('datjulius.dev@gmail.com').catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center px-6 pt-28 pb-24 relative border-b border-white/5 overflow-hidden z-10 bg-transparent">
      {/* Lightweight architectural grid (zero blur filters) */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div
          className="absolute inset-0 opacity-[0.12]"
          style={{
            backgroundImage:
              'linear-gradient(to right, rgba(148,163,184,0.08) 1px, transparent 1px), linear-gradient(to bottom, rgba(148,163,184,0.08) 1px, transparent 1px)',
            backgroundSize: '64px 64px',
            maskImage: 'radial-gradient(circle at center, black 35%, transparent 80%)',
            WebkitMaskImage:
              'radial-gradient(circle at center, black 35%, transparent 80%)',
          }}
        />
      </div>

      {/* CONTENT */}
      <div className="space-y-7 relative z-20 max-w-5xl mx-auto">
        <div className="flex flex-col items-center gap-5">
          {/* Badges */}
          <div className="flex flex-wrap justify-center gap-3">
            <div className="flex items-center gap-2 px-4 py-1.5 bg-white/[0.05] border border-white/10 rounded-full cursor-default">
              <div className="w-1.5 h-1.5 rounded-full bg-blue-400 animate-ping" />
              <span className="text-[10px] font-extrabold text-blue-300 uppercase tracking-[0.2em]">
                BA &amp; Data Analyst
              </span>
            </div>
            <div className="flex items-center gap-2 px-4 py-1.5 bg-white/[0.05] border border-white/10 rounded-full cursor-default">
              <Sparkles size={12} className="text-emerald-400 animate-spin-slow" />
              <span className="text-[10px] font-extrabold text-emerald-300 uppercase tracking-[0.2em]">
                Full-Stack • AI • Automation
              </span>
            </div>
          </div>

          {/* MAIN TITLE */}
          <h1 className="text-5xl sm:text-7xl md:text-[8.8rem] font-black text-white tracking-tight leading-[0.9] uppercase select-none flex flex-col items-center">
            <div className="flex overflow-hidden">
              {'CREATIVE'.split('').map((char, i) => (
                <span
                  key={i}
                  className="animate-slide-up inline-block hover:text-blue-400 transition-colors duration-300"
                  style={{ animationDelay: `${i * 0.06}s` }}
                >
                  {char}
                </span>
              ))}
            </div>

            <div className="relative mt-1">
              <span className="relative inline-block pr-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-400 to-emerald-400 animate-gradient-x italic">
                <HackerText text="LOGIC" className="font-black italic" />
              </span>
            </div>
          </h1>
        </div>

        {/* Description Box */}
        <div className="relative max-w-2xl mx-auto p-6 md:p-8 rounded-[2rem] bg-[#070d1f]/70 border border-white/10 group hover:border-blue-500/35 transition-colors shadow-2xl">
          <HeroTypewriter />
          <div className="absolute top-4 left-6 flex gap-1.5">
            <div className="w-2.5 h-2.5 rounded-full bg-red-500/40 group-hover:bg-red-500 transition-colors" />
            <div className="w-2.5 h-2.5 rounded-full bg-yellow-500/40 group-hover:bg-yellow-500 transition-colors" />
            <div className="w-2.5 h-2.5 rounded-full bg-green-500/40 group-hover:bg-green-500 transition-colors" />
          </div>
          <Cpu className="absolute bottom-4 right-6 text-white/10 w-6 h-6 group-hover:text-blue-400/40 transition-colors" />
        </div>

        {/* Quick CTA Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3.5 pt-1">
          <button
            type="button"
            onClick={onScrollProducts}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-500 hover:to-indigo-500 text-white font-extrabold text-xs uppercase tracking-wider shadow-lg shadow-blue-600/25 transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <Layers size={15} /> Khám phá Sản phẩm
          </button>
          <button
            type="button"
            onClick={onScrollResearch}
            className="inline-flex items-center gap-2.5 px-7 py-3.5 rounded-2xl bg-white/[0.05] hover:bg-white/10 text-slate-200 border border-white/15 hover:border-emerald-400/50 font-extrabold text-xs uppercase tracking-wider transition-all hover:-translate-y-0.5 cursor-pointer"
          >
            <BookOpen size={15} className="text-emerald-400" /> Đọc 6 Bài Nghiên Cứu
          </button>
        </div>

        {/* Live Status & Quick Utility Strip (Zero-Lag Pro Polish) */}
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2 pt-2 text-xs">
          <span className="inline-flex items-center gap-2 text-emerald-300 font-semibold">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            Sẵn sàng hợp tác dự án
          </span>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <VietnamClock />
          <span className="text-slate-700 hidden sm:inline">•</span>
          <button
            type="button"
            onClick={handleCopyEmail}
            className="inline-flex items-center gap-1.5 text-slate-300 hover:text-cyan-300 transition-colors font-medium cursor-pointer"
          >
            {copied ? (
              <>
                <Check size={13} className="text-emerald-400" />
                <span className="text-emerald-300">Đã sao chép Email!</span>
              </>
            ) : (
              <>
                <Copy size={13} className="text-slate-400" />
                <span>datjulius.dev@gmail.com</span>
              </>
            )}
          </button>
          <span className="text-slate-700 hidden sm:inline">•</span>
          <button
            type="button"
            onClick={onOpenCommand}
            className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-white/[0.05] border border-white/10 text-slate-300 hover:text-white hover:border-cyan-400/40 transition-colors cursor-pointer font-mono text-[11px]"
          >
            <Command size={11} className="text-cyan-400" /> Ctrl + K
          </button>
        </div>
      </div>

      {/* SCROLL BUTTON */}
      <button
        type="button"
        onClick={onScrollDown}
        aria-label="Cuộn xuống phần tiếp theo"
        className="absolute bottom-6 group flex flex-col items-center gap-2 outline-none z-30 cursor-pointer"
      >
        <div className="relative w-6 h-10 border-2 border-white/15 rounded-full p-1 group-hover:border-blue-500/60 transition-colors">
          <div className="w-1.5 h-1.5 bg-blue-400 rounded-full mx-auto animate-scroll-down" />
        </div>
        <span className="text-[10px] font-extrabold uppercase tracking-[0.4em] text-slate-500 group-hover:text-blue-400 transition-colors duration-300">
          Enter System
        </span>
      </button>

      <style>{`
        @keyframes slide-up {
          0% { transform: translateY(100%); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up {
          animation: slide-up 0.7s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0;
        }
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 4s ease infinite;
        }
        @keyframes scroll-down {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(20px); opacity: 0; }
        }
        .animate-scroll-down {
          animation: scroll-down 1.5s infinite;
        }
        .animate-spin-slow {
          animation: spin 10s linear infinite;
        }
      `}</style>
    </section>
  );
};
