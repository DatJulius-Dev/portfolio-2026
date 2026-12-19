import React, { useState, useEffect, useRef } from 'react';
import { ArrowDown, Sparkles, Cpu } from 'lucide-react';

// Sub-component: Chữ cái chạy loạn xạ (Hacker Effect)
const HackerText = ({ text, className }) => {
  const [displayText, setDisplayText] = useState(text);
  const chars = "ABCDEFGHIJKLMNOPQRSTUVWXYZ1234567890@#$%^&*"; // Ký tự random

  useEffect(() => {
    let iteration = 0;
    let interval = null;

    // Hàm chạy hiệu ứng
    const scramble = () => {
      clearInterval(interval);
      interval = setInterval(() => {
        setDisplayText(prev => 
          text
            .split("")
            .map((letter, index) => {
              if (index < iteration) return text[index]; // Đã giải mã xong
              return chars[Math.floor(Math.random() * chars.length)]; // Random
            })
            .join("")
        );

        if (iteration >= text.length) clearInterval(interval);
        iteration += 1 / 3; // Tốc độ giải mã
      }, 30);
    };

    // Chạy khi mount
    scramble();

    // Chạy lại khi hover (Tương tác thú vị)
    const element = document.getElementById('hacker-logic');
    element?.addEventListener('mouseenter', scramble);

    return () => {
      clearInterval(interval);
      element?.removeEventListener('mouseenter', scramble);
    };
  }, [text]);

  return (
    <span id="hacker-logic" className={`cursor-pointer ${className}`}>
      {displayText}
    </span>
  );
};

export const Hero = ({ text, isDone, onScrollDown, mousePos }) => {
  // Parallax logic
  const transformBlob = (factor) => ({
    transform: `translate(${(mousePos?.x || 0) * factor}px, ${(mousePos?.y || 0) * factor}px)`,
    transition: 'transform 0.2s ease-out'
  });

  return (
    <section className="h-screen flex flex-col items-center justify-center text-center px-6 relative border-b border-white/5 overflow-hidden z-10 bg-[#020617]">
      
      {/* 1. BACKGROUND */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div style={transformBlob(0.02)} className="absolute top-1/4 -left-20 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] animate-pulse" />
        <div style={transformBlob(-0.03)} className="absolute bottom-1/4 -right-20 w-[500px] h-[500px] bg-indigo-600/10 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full opacity-[0.03]" style={{ backgroundImage: 'url("https://grainy-gradients.vercel.app/noise.svg")' }} />
      </div>

      {/* 2. CONTENT */}
      <div className="space-y-10 relative z-20">
        
        {/* Badges */}
        <div className="flex flex-col items-center gap-6">
          <div className="flex justify-center gap-3 reveal transition-all">
             <div className="flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-md shadow-2xl hover:bg-white/10 transition-colors cursor-default">
                <div className="w-1.5 h-1.5 rounded-full bg-blue-500 animate-ping" />
                <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.2em]">Full-Stack Engineer</span>
             </div>
             <div className="flex items-center gap-2 px-4 py-1.5 bg-white/5 border border-white/10 rounded-full backdrop-blur-md shadow-2xl hover:bg-white/10 transition-colors cursor-default">
                <Sparkles size={12} className="text-emerald-400 animate-spin-slow" />
                <span className="text-[10px] font-black text-emerald-400 uppercase tracking-[0.2em]">Product Mindset</span>
             </div>
          </div>

          {/* --- MAIN TITLE ANIMATION --- */}
          <h1 className="text-7xl md:text-[10rem] font-black text-white tracking-tighter leading-[0.85] uppercase select-none flex flex-col items-center">
            
            {/* Dòng 1: CREATIVE (Slide Up từng chữ) */}
            <div className="flex overflow-hidden">
              {"CREATIVE".split("").map((char, i) => (
                <span 
                  key={i} 
                  className="animate-slide-up inline-block hover:text-blue-500 transition-colors duration-300"
                  style={{ animationDelay: `${i * 0.1}s` }} // Delay từng chữ
                >
                  {char}
                </span>
              ))}
            </div>

            {/* Dòng 2: LOGIC (Hacker Scramble) */}
            <div className="relative">
              <span className="relative inline-block text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-500 to-purple-600 animate-gradient-x italic">
                <HackerText text="LOGIC" className="font-black italic" />
                {/* Glow Effect phía sau chữ Logic */}
                <div className="absolute -inset-x-4 -inset-y-2 bg-blue-500/20 blur-2xl -z-10 rounded-full opacity-50 animate-pulse" />
              </span>
            </div>
          </h1>
        </div>

        {/* Description Box */}
        <div className="relative max-w-2xl mx-auto p-8 rounded-[2rem] bg-white/[0.01] border border-white/5 backdrop-blur-sm group hover:border-white/10 transition-colors">
          <p className="text-slate-400 text-lg md:text-xl font-medium leading-relaxed min-h-[80px]">
            {text}
            {!isDone && <span className="inline-block w-1 h-6 ml-2 bg-blue-500 animate-pulse align-middle" />}
          </p>
          {/* Tech Decor Dots */}
          <div className="absolute top-4 left-6 flex gap-1.5">
            <div className="w-2 h-2 rounded-full bg-red-500/20 group-hover:bg-red-500 transition-colors" />
            <div className="w-2 h-2 rounded-full bg-yellow-500/20 group-hover:bg-yellow-500 transition-colors" />
            <div className="w-2 h-2 rounded-full bg-green-500/20 group-hover:bg-green-500 transition-colors" />
          </div>
          {/* Icon CPU trang trí góc phải */}
          <Cpu className="absolute bottom-4 right-6 text-white/5 w-6 h-6 group-hover:text-white/20 transition-colors" />
        </div>
      </div>

      {/* 3. SCROLL BUTTON */}
      <button onClick={onScrollDown} className="absolute bottom-12 group flex flex-col items-center gap-4 outline-none z-30 cursor-pointer">
        <div className="relative w-6 h-10 border-2 border-white/10 rounded-full p-1 group-hover:border-blue-500/50 transition-colors">
          <div className="w-1.5 h-1.5 bg-blue-500 rounded-full mx-auto animate-scroll-down" />
        </div>
        <span className="text-[9px] font-black uppercase tracking-[0.5em] text-slate-500 group-hover:text-blue-400 group-hover:tracking-[0.7em] transition-all duration-500">
          Enter System
        </span>
      </button>

      {/* --- CSS ANIMATIONS --- */}
      <style>{`
        @keyframes slide-up {
          0% { transform: translateY(100%); opacity: 0; }
          100% { transform: translateY(0); opacity: 1; }
        }
        .animate-slide-up {
          animation: slide-up 0.8s cubic-bezier(0.16, 1, 0.3, 1) forwards;
          opacity: 0; /* Bắt đầu ẩn để đợi animation */
        }
        @keyframes gradient-x {
          0% { background-position: 0% 50%; }
          50% { background-position: 100% 50%; }
          100% { background-position: 0% 50%; }
        }
        .animate-gradient-x {
          background-size: 200% 200%;
          animation: gradient-x 3s ease infinite;
        }
        @keyframes scroll-down {
          0% { transform: translateY(0); opacity: 1; }
          100% { transform: translateY(20px); opacity: 0; }
        }
        .animate-scroll-down {
          animation: scroll-down 1.5s infinite;
        }
        .animate-spin-slow {
          animation: spin 8s linear infinite;
        }
      `}</style>
    </section>
  );
};