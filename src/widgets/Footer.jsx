import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Terminal, Github, Linkedin, Mail, 
  ExternalLink, ShieldCheck, Cpu, Check, Copy 
} from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [copied, setCopied] = useState(false);
  const email = "datjulius.dev@gmail.com";

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <footer className="relative z-20 pt-32 pb-10 px-6 border-t border-white/5 bg-[#01040a] overflow-hidden">
      {/* Background Decoration - Hiệu ứng lưới tọa độ ngầm */}
      <div className="absolute inset-0 pointer-events-none opacity-20" 
           style={{ backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', size: '40px 40px' }} />
      
      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-blue-500/50 to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-purple-500/50 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-16 mb-20">
          
          {/* Cột 1: Brand & Bio (Chiếm 5 cột) */}
          <div className="md:col-span-5 space-y-8">
            <motion.div 
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-6"
            >
              <div className="group relative w-16 h-16 cursor-pointer">
                <div className="absolute inset-0 bg-blue-600 blur-xl opacity-20 group-hover:opacity-60 transition-opacity" />
                <div className="relative w-full h-full bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center transform group-hover:rotate-[10deg] transition-transform duration-500 shadow-lg shadow-blue-900/20">
                  <Terminal className="text-white" size={32} />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-3xl font-black text-white tracking-tighter uppercase italic leading-none">
                  Huynh Hoang <br /> 
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-500">Tien Dat — 2004</span>
                </h3>
                <div className="flex items-center gap-2 text-blue-500 font-black text-[9px] uppercase tracking-[0.4em]">
                   <ShieldCheck size={14} className="animate-pulse" /> 
                   <span>Verified Software Engineer / BA</span>
                </div>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed text-justify font-medium border-l-2 border-blue-500/20 pl-6 italic max-w-md">
                "Hành trình từ một sinh viên Software Engineering tại TDTU đến một Business Analyst chuyên nghiệp. Tôi kiến tạo giải pháp kỹ thuật dựa trên tư duy quản trị thực chiến."
              </p>
            </motion.div>
          </div>

          {/* Cột 2: Quick Links (Chiếm 3 cột) */}
          <div className="md:col-span-3 space-y-8">
            <h4 className="text-white font-black text-[10px] uppercase tracking-[0.5em] opacity-50">Sitemap</h4>
            <ul className="space-y-4">
              {['Ecosystem', 'Experience', 'Research', 'Tech Stack'].map((item) => (
                <li key={item}>
                  <a href={`#${item.toLowerCase().replace(' ', '')}`} className="text-slate-500 hover:text-white text-sm font-bold transition-all flex items-center gap-2 group">
                    <div className="w-0 group-hover:w-6 h-[2px] bg-blue-500 transition-all duration-300" />
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Cột 3: Contact & Social (Chiếm 4 cột) */}
          <div className="md:col-span-4 space-y-8">
            <h4 className="text-white font-black text-[10px] uppercase tracking-[0.5em] opacity-50">Connect Hub</h4>
            <div className="grid grid-cols-2 gap-4">
              <a 
                href="https://github.com/DatJulius-Dev" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group shadow-sm"
              >
                <Github size={20} className="text-slate-400 group-hover:text-white group-hover:scale-110 transition-all" />
                <span className="text-[10px] font-black text-slate-400 group-hover:text-white uppercase tracking-widest">Github</span>
              </a>

              <a 
                href="https://github.com/DatJulius-Dev" 
                target="_blank" 
                rel="noopener noreferrer" 
                className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/5 hover:border-blue-500/50 hover:bg-blue-500/5 transition-all group shadow-sm"
              >
                <Linkedin size={20} className="text-slate-400 group-hover:text-white group-hover:scale-110 transition-all" />
                <span className="text-[10px] font-black text-slate-400 group-hover:text-white uppercase tracking-widest">LinkedIn</span>
              </a>
            </div>

            {/* Email Copy Box */}
            <div 
              onClick={handleCopyEmail}
              className="p-[1px] rounded-2xl bg-gradient-to-r from-blue-500/20 via-purple-500/20 to-blue-500/20 cursor-pointer group relative overflow-hidden"
            >
              <div className="bg-[#01040a] p-4 rounded-[15px] flex items-center justify-between group-hover:bg-blue-600/5 transition-colors">
                <div className="flex items-center gap-3 text-slate-300">
                  <Mail size={18} className="text-blue-500" />
                  <span className="text-[11px] font-mono font-bold tracking-tight">{email}</span>
                </div>
                
                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.div key="check" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <Check size={14} className="text-emerald-500" />
                    </motion.div>
                  ) : (
                    <motion.div key="copy" initial={{ scale: 0 }} animate={{ scale: 1 }} exit={{ scale: 0 }}>
                      <Copy size={14} className="text-slate-600 group-hover:text-white" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Tooltip khi copy xong */}
              {copied && (
                <div className="absolute top-0 right-10 -translate-y-full bg-emerald-500 text-white text-[8px] font-black uppercase px-2 py-1 rounded mb-2">
                  Copied!
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Bottom Line: Copyright & Status */}
        <div className="pt-10 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-6">
            <p className="text-slate-600 text-[9px] font-mono tracking-[0.4em] uppercase">
              © {currentYear} HUYNH HOANG TIEN DAT. ALL RIGHTS RESERVED.
            </p>
          </div>
          
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-emerald-500 text-[9px] font-black uppercase tracking-widest animate-pulse bg-emerald-500/5 px-3 py-1 rounded-full border border-emerald-500/10">
              <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
              Available for projects
            </div>
            <div className="h-4 w-px bg-white/10" />
            <div className="flex items-center gap-2 text-slate-500 text-[9px] font-black uppercase tracking-widest font-mono">
              <Cpu size={12} className="text-blue-500/50" /> v2.0.26 Build
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Glow ở góc */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full -mr-64 -mb-64 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-purple-600/5 blur-[100px] rounded-full -ml-32 pointer-events-none" />
    </footer>
  );
};