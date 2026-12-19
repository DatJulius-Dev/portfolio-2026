import React from 'react';
import { Zap } from 'lucide-react';

export const TechStack = ({ sectionRef, categories }) => (
  <section ref={sectionRef} className="py-32 px-6 max-w-7xl mx-auto reveal opacity-0 translate-y-10 transition-all duration-1000 z-10">
    <h2 className="text-4xl font-black text-white mb-16 tracking-tighter italic uppercase flex items-center gap-4"><Zap className="text-blue-500" /> Mastery Stack</h2>
    <div className="grid md:grid-cols-3 gap-16">
      {categories.map((stack, sIdx) => (
        <div key={sIdx} className="space-y-8">
          <h3 className="text-[10px] font-black uppercase tracking-[0.4em] text-blue-500/60 border-b border-white/5 pb-4">{stack.category}</h3>
          <div className="flex flex-wrap gap-4">
            {stack.items.map((tech, tIdx) => (
              <div key={tIdx} className="reveal opacity-0 translate-y-10 flex items-center gap-3 px-5 py-3 bg-white/5 border border-white/10 rounded-2xl cursor-pointer hover:scale-110 hover:border-blue-500 active:scale-95 transition-all duration-500 group shadow-lg shadow-blue-500/5" style={{ transitionDelay: `${(sIdx * 3 + tIdx) * 100}ms` }}>
                <div>{tech.icon}</div>
                <span className="text-sm font-bold text-slate-400 group-hover:text-white transition-colors tracking-tighter">{tech.name}</span>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  </section>
);