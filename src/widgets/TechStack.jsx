import React from 'react';
import { Zap } from 'lucide-react';

export const TechStack = ({ sectionRef, categories }) => (
  <section
    ref={sectionRef}
    className="py-32 px-6 max-w-7xl mx-auto reveal opacity-0 translate-y-10 transition-all duration-1000 relative z-10"
  >
    <div className="mb-14">
      <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-500/10 border border-blue-500/25 text-blue-300 text-[11px] font-extrabold uppercase tracking-[0.22em] mb-4">
        <Zap size={13} className="text-cyan-400" />
        Kỹ năng toàn diện • Kỹ thuật & Hành chính số
      </div>
      <h2 className="text-4xl md:text-5xl font-black text-white tracking-tight italic uppercase flex items-center gap-4 pr-2">
        Mastery Stack
      </h2>
      <p className="text-slate-400 mt-3 max-w-2xl text-sm md:text-base font-medium leading-relaxed">
        Kết hợp nền tảng lập trình Full-Stack, phân tích dữ liệu, vận hành Cloud tự động và nghiệp vụ hành chính — quản trị IT thực chiến tại cơ quan nhà nước.
      </p>
    </div>

    <div className="grid md:grid-cols-2 gap-7 lg:gap-8">
      {categories.map((stack, sIdx) => (
        <div
          key={sIdx}
          className="bg-[#0b1120]/65 backdrop-blur-md border border-white/10 hover:border-blue-500/40 rounded-[2rem] p-7 md:p-8 transition-all duration-500 shadow-xl shadow-black/20 flex flex-col justify-between"
        >
          <div>
            <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4 mb-6">
              <div>
                <h3 className="text-xs font-extrabold uppercase tracking-[0.22em] text-blue-300">
                  {stack.category}
                </h3>
                {stack.subtitle && (
                  <p className="text-xs text-slate-400 mt-1 font-medium">
                    {stack.subtitle}
                  </p>
                )}
              </div>
              <span className="shrink-0 px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-mono font-bold text-slate-400">
                {stack.items.length} kỹ năng
              </span>
            </div>

            <div className="flex flex-wrap gap-3">
              {stack.items.map((tech, tIdx) => (
                <div
                  key={tIdx}
                  className="flex items-center gap-2.5 px-4 py-2.5 bg-white/[0.04] border border-white/10 rounded-xl cursor-default hover:-translate-y-0.5 hover:border-cyan-400/50 hover:bg-blue-500/10 transition-all duration-300 group shadow-sm"
                >
                  <div className="shrink-0">{tech.icon}</div>
                  <span className="text-xs md:text-sm font-bold text-slate-200 group-hover:text-white transition-colors">
                    {tech.name}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      ))}
    </div>
  </section>
);