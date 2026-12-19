import React from 'react';
import { Award, Rocket, Layout, Bot } from 'lucide-react';
import { TypewriterEffect } from './TypewriterEffect';

export const Academic = ({ sectionRef }) => (
  <section
    ref={sectionRef}
    className="relative z-10 py-32 bg-[#01040a] overflow-hidden border-t border-white/5"
  >
    <div className="max-w-7xl mx-auto px-6">
      <div className="flex flex-col mb-16 reveal opacity-0 translate-y-10 transition-all duration-1000">
        <div className="flex items-center gap-3 text-orange-500 font-extrabold uppercase tracking-[0.35em] text-[10px] mb-4">
          <div className="h-px w-8 bg-orange-500" />
          <Award size={14} />
          <span>Academic Foundations</span>
        </div>
        <h2 className="text-5xl md:text-7xl font-black text-white italic leading-[1.05] tracking-tight uppercase">
          Software <br />
          <span className="inline-block pr-3 text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-500">
            Engineering
          </span>
        </h2>
      </div>

      <div className="grid lg:grid-cols-12 gap-8 items-stretch">
        {/* CỘT TRÁI: THÔNG TIN TRƯỜNG */}
        <div className="lg:col-span-7 reveal opacity-0 translate-y-10 transition-all duration-1000 delay-200">
          <div className="group relative p-10 rounded-[2.5rem] bg-gradient-to-br from-white/5 to-transparent border border-white/10 hover:border-orange-500/30 transition-all duration-700 h-full flex flex-col justify-between overflow-hidden">
            <span className="absolute -bottom-8 -right-6 text-[10rem] md:text-[12rem] font-black text-white/[0.025] pointer-events-none italic tracking-tight">
              TDTU
            </span>
            <div className="relative z-10">
              <h3 className="text-2xl md:text-3xl font-extrabold text-white mb-4 uppercase tracking-tight">
                Đại học Tôn Đức Thắng (TDTU)
              </h3>
              <TypewriterEffect
                text="Khoa Công nghệ Thông tin — nơi tôi rèn luyện tư duy kỹ thuật phần mềm, phân tích hệ thống và xây dựng nền tảng cho vai trò Full-Stack Engineer & Business Analyst."
                speed={30}
              />
            </div>
            <div className="mt-16 flex flex-wrap gap-10 relative z-10">
              <div className="space-y-1">
                <p className="text-[10px] font-extrabold text-orange-500 uppercase tracking-widest">
                  Chuyên ngành
                </p>
                <p className="text-white font-bold uppercase tracking-tight">
                  Software Engineering
                </p>
              </div>
              <div className="space-y-1 border-l border-white/10 pl-10">
                <p className="text-[10px] font-extrabold text-orange-500 uppercase tracking-widest">
                  Trạng thái
                </p>
                <p className="text-white font-bold uppercase tracking-tight text-sm">
                  Cử nhân CNTT (2023 – Hiện tại)
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* CỘT PHẢI: THÀNH TỰU & NGHIÊN CỨU */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          {/* Card 1: Sinh viên 5 tốt */}
          <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 delay-300 group p-6 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:border-blue-500/50 transition-all flex items-center gap-5 shadow-lg">
            <div className="w-14 h-14 shrink-0 rounded-2xl bg-blue-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Rocket className="text-blue-400" size={24} />
            </div>
            <div>
              <h4 className="text-white font-extrabold uppercase tracking-tight text-base leading-snug mb-1">
                Five-Good Student Award
              </h4>
              <p className="text-slate-400 text-xs font-medium">
                Sinh viên 5 Tốt — Năm học 2023, 2024
              </p>
            </div>
          </div>

          {/* Card 2: Nghiên cứu khoa học */}
          <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 delay-400 group p-6 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:border-emerald-500/50 transition-all flex items-center gap-5 shadow-lg shadow-emerald-500/5">
            <div className="w-14 h-14 shrink-0 rounded-2xl bg-emerald-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Bot className="text-emerald-400" size={24} />
            </div>
            <div>
              <h4 className="text-white font-extrabold uppercase tracking-tight text-base leading-snug mb-1">
                Chatbot Tư vấn Thuế
              </h4>
              <p className="text-emerald-400 text-[11px] font-bold uppercase tracking-wider mb-1">
                Nghiên cứu khoa học cấp Khoa
              </p>
              <p className="text-slate-400 text-xs font-medium underline underline-offset-4 decoration-white/15">
                GVHD: PGS.TS. Lê Anh Cường
              </p>
            </div>
          </div>

          {/* Card 3: Hackfest */}
          <div className="reveal opacity-0 translate-y-10 transition-all duration-1000 delay-500 group p-6 rounded-[2rem] bg-white/[0.03] border border-white/10 hover:border-pink-500/50 transition-all flex items-center gap-5 shadow-lg shadow-pink-500/5">
            <div className="w-14 h-14 shrink-0 rounded-2xl bg-pink-500/10 flex items-center justify-center group-hover:scale-110 transition-transform">
              <Layout className="text-pink-400" size={24} />
            </div>
            <div>
              <h4 className="text-white font-extrabold uppercase tracking-tight text-base leading-snug mb-1">
                Top 100 Finalist
              </h4>
              <p className="text-slate-400 text-xs font-medium">
                Web3 Hackfest 2025 (Dự án MetaHeritage)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  </section>
);