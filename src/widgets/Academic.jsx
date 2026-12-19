import React from 'react';
import { Award, Rocket, Layout, Bot } from 'lucide-react';
import { TypewriterEffect } from './TypewriterEffect';

export const Academic = ({ sectionRef }) => (
  <section ref={sectionRef} className="relative z-10 py-32 bg-[#01040a] overflow-hidden border-t border-white/5">
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col mb-16 reveal opacity-0 translate-y-10 transition-all duration-1000">
        <div className="flex items-center gap-3 text-orange-500 font-black uppercase tracking-[0.4em] text-[10px] mb-4">
          <div className="h-px w-8 bg-orange-500"></div><Award size={14} /><span>Academic Foundations</span>
        </div>
        <h2 className="text-5xl md:text-7xl font-black text-white italic leading-none tracking-tighter uppercase">Software <br/><span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500 tracking-tighter">Engineering</span></h2>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        {/* CỘT TRÁI: THÔNG TIN TRƯỜNG */}
        <div className="lg:col-span-7 reveal opacity-0 translate-y-10 transition-all duration-1000 delay-200">
          <div className="group relative p-10 rounded-[3rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-orange-500/30 transition-all duration-700 h-full flex flex-col justify-between overflow-hidden font-bold">
            <span className="absolute -bottom-10 -right-10 text-[12rem] font-black text-white/[0.02] pointer-events-none italic tracking-tighter">TDTU</span>
            <div className="relative z-10">
              <h3 className="text-3xl font-bold text-white mb-4 uppercase tracking-tight">Ton Duc Thang University</h3>
              <TypewriterEffect text="Khoa Công nghệ Thông tin - Nơi tôi rèn luyện tư duy lập trình và xây dựng nền tảng cho vai trò Full-stack Specialist." speed={40} />
            </div>
            <div className="mt-20 flex gap-12 relative z-10">
              <div className="space-y-1"><p className="text-[10px] font-black text-orange-500 uppercase tracking-widest">Major</p><p className="text-white font-bold uppercase tracking-tighter">Software Engineering</p></div>
              <div className="space-y-1 border-l border-white/10 pl-12"><p className="text-[10px] font-black text-orange-500 uppercase tracking-widest">Status</p><p className="text-white font-bold uppercase tracking-tighter italic text-xs tracking-tighter">New Bachelor</p></div>
            </div>
          </div>
        </div>

        {/* CỘT PHẢI: THÀNH TỰU & NGHIÊN CỨU */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Card 1: Merit */}
          <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 delay-400 group p-6 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:border-blue-500/50 transition-all flex items-center gap-6 shadow-lg">
            <div className="w-14 h-14 shrink-0 rounded-2xl bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform"><Rocket className="text-blue-500" size={24} /></div>
            <div>
              <h4 className="text-white font-black uppercase tracking-tight text-md leading-tight mb-1">Student with Five Good Merit</h4>
              <p className="text-slate-500 text-[10px] font-bold uppercase italic tracking-tighter">Academic Years 2023, 2024</p>
            </div>
          </div>

          {/* Card 2: Research (NEW) */}
          <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 delay-500 group p-6 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:border-emerald-500/50 transition-all flex items-center gap-6 shadow-lg shadow-emerald-500/5">
            <div className="w-14 h-14 shrink-0 rounded-2xl bg-emerald-500/10 flex items-center justify-center group-hover:scale-110 transition-transform"><Bot className="text-emerald-500" size={24} /></div>
            <div>
              <h4 className="text-white font-black uppercase tracking-tight text-md leading-tight mb-1">Chatbot Tư vấn Thuế</h4>
              <p className="text-emerald-400/80 text-[10px] font-black uppercase tracking-widest mb-1">Nghiên cứu khoa học cấp Khoa</p>
              <p className="text-slate-500 text-[10px] font-bold italic tracking-tighter underline underline-offset-4 decoration-white/10">HD: PGS.TS Lê Anh Cường</p>
            </div>
          </div>

          {/* Card 3: Hackfest */}
          <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 delay-600 group p-6 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:border-pink-500/50 transition-all flex items-center gap-6 shadow-lg shadow-pink-500/5">
            <div className="w-14 h-14 shrink-0 rounded-2xl bg-pink-500/10 flex items-center justify-center group-hover:scale-110 transition-transform"><Layout className="text-pink-500" size={24} /></div>
            <div>
              <h4 className="text-white font-black uppercase tracking-tight text-md leading-tight mb-1">Top 100 Finalist</h4>
              <p className="text-slate-500 text-[10px] font-bold uppercase italic tracking-tighter">Web3 Hackfest 2025 (MetaHeritage)</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);