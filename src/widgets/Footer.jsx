import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Terminal,
  Github,
  MessageCircle,
  Mail,
  ShieldCheck,
  Cpu,
  Check,
  Copy,
} from 'lucide-react';

export const Footer = () => {
  const currentYear = new Date().getFullYear();
  const [copied, setCopied] = useState(false);
  const email = 'datjulius.dev@gmail.com';

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const sitemapItems = [
    { label: 'Hệ sinh thái', href: '#ecosystem' },
    { label: 'Sản phẩm nổi bật', href: '#products' },
    { label: 'Kinh nghiệm', href: '#experience' },
    { label: 'Nghiên cứu (5 bài)', href: '#research' },
    { label: 'Công nghệ', href: '#techstack' },
  ];

  return (
    <footer className="relative z-20 pt-28 pb-12 px-6 border-t border-white/5 bg-[#01040a] overflow-hidden">
      {/* Background Decoration */}
      <div
        className="absolute inset-0 pointer-events-none opacity-20"
        style={{
          backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)',
          backgroundSize: '40px 40px',
        }}
      />

      <div className="absolute inset-0 pointer-events-none opacity-30">
        <div className="absolute top-0 left-1/4 w-px h-full bg-gradient-to-b from-transparent via-blue-500/40 to-transparent" />
        <div className="absolute top-0 right-1/4 w-px h-full bg-gradient-to-b from-transparent via-purple-500/40 to-transparent" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-14 mb-16">
          {/* Cột 1: Brand & Bio */}
          <div className="md:col-span-5 space-y-6">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-6"
            >
              <div className="group relative w-14 h-14">
                <div className="absolute inset-0 bg-blue-600 blur-xl opacity-20 group-hover:opacity-60 transition-opacity" />
                <div className="relative w-full h-full bg-gradient-to-br from-blue-600 to-indigo-700 rounded-2xl flex items-center justify-center transform group-hover:rotate-[10deg] transition-transform duration-500 shadow-lg shadow-blue-900/20">
                  <Terminal className="text-white" size={28} />
                </div>
              </div>

              <div className="space-y-2">
                <h3 className="text-2xl md:text-3xl font-black text-white tracking-tight uppercase italic leading-snug">
                  Huỳnh Hoàng <br />
                  <span className="inline-block pr-3 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
                    Tiến Đạt — 2004
                  </span>
                </h3>
                <div className="flex items-center gap-2 text-blue-400 font-extrabold text-[10px] uppercase tracking-[0.25em]">
                  <ShieldCheck size={14} className="animate-pulse shrink-0" />
                  <span>BA • Data Analyst • Full-Stack AI</span>
                </div>
              </div>

              <p className="text-slate-400 text-sm leading-relaxed font-medium border-l-2 border-blue-500/30 pl-5 italic max-w-md">
                "Kết hợp tư duy phân tích dữ liệu, nghiệp vụ quản trị và công nghệ AI để kiến tạo các sản phẩm phần mềm hữu ích trong y tế, giáo dục và chuyển đổi số."
              </p>
            </motion.div>
          </div>

          {/* Cột 2: Quick Links */}
          <div className="md:col-span-3 space-y-6">
            <h4 className="text-white font-extrabold text-[10px] uppercase tracking-[0.4em] opacity-60">
              Điều hướng nhanh
            </h4>
            <ul className="space-y-3.5">
              {sitemapItems.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-slate-400 hover:text-white text-sm font-semibold transition-all flex items-center gap-2 group"
                  >
                    <div className="w-0 group-hover:w-5 h-[2px] bg-blue-500 transition-all duration-300" />
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Cột 3: Contact & Social */}
          <div className="md:col-span-4 space-y-6">
            <h4 className="text-white font-extrabold text-[10px] uppercase tracking-[0.4em] opacity-60">
              Kết nối
            </h4>
            <div className="grid grid-cols-2 gap-4">
              <a
                href="https://github.com/DatJulius-Dev"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all group shadow-sm"
              >
                <Github
                  size={20}
                  className="text-slate-400 group-hover:text-white group-hover:scale-110 transition-all"
                />
                <span className="text-xs font-bold text-slate-300 group-hover:text-white tracking-wide">
                  GitHub
                </span>
              </a>

              <a
                href="https://zalo.me/0376303548"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-3 p-4 rounded-2xl bg-white/[0.03] border border-white/10 hover:border-blue-500/50 hover:bg-blue-500/10 transition-all group shadow-sm"
              >
                <MessageCircle
                  size={20}
                  className="text-slate-400 group-hover:text-white group-hover:scale-110 transition-all"
                />
                <span className="text-xs font-bold text-slate-300 group-hover:text-white tracking-wide">
                  Zalo
                </span>
              </a>
            </div>

            {/* Email Copy Box */}
            <button
              type="button"
              onClick={handleCopyEmail}
              className="w-full text-left p-[1px] rounded-2xl bg-gradient-to-r from-blue-500/25 via-purple-500/25 to-blue-500/25 cursor-pointer group relative overflow-visible"
            >
              <div className="bg-[#01040a] p-4 rounded-[15px] flex items-center justify-between group-hover:bg-blue-600/10 transition-colors">
                <div className="flex items-center gap-3 text-slate-300">
                  <Mail size={18} className="text-blue-400 shrink-0" />
                  <span className="text-xs font-mono font-semibold tracking-tight">
                    {email}
                  </span>
                </div>

                <AnimatePresence mode="wait">
                  {copied ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Check size={15} className="text-emerald-400" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="copy"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Copy size={15} className="text-slate-500 group-hover:text-white" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {copied && (
                <div className="absolute -top-8 right-4 bg-emerald-500 text-white text-[10px] font-bold px-2.5 py-1 rounded-md shadow-lg">
                  Đã sao chép!
                </div>
              )}
            </button>
          </div>
        </div>

        {/* Bottom Line */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-5">
          <p className="text-slate-500 text-[10px] font-mono tracking-[0.25em] uppercase text-center md:text-left">
            © {currentYear} HUỲNH HOÀNG TIẾN ĐẠT. ALL RIGHTS RESERVED.
          </p>

          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 text-emerald-400 text-[10px] font-bold uppercase tracking-wider bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
              <div className="w-1.5 h-1.5 bg-emerald-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(16,185,129,0.6)]" />
              Sẵn sàng nhận dự án
            </div>
            <div className="h-4 w-px bg-white/10" />
            <div className="flex items-center gap-1.5 text-slate-500 text-[10px] font-bold uppercase tracking-wider font-mono">
              <Cpu size={12} className="text-blue-400/70" /> v3.0.26
            </div>
          </div>
        </div>
      </div>

      {/* Decorative Glow */}
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[120px] rounded-full -mr-64 -mb-64 pointer-events-none" />
      <div className="absolute top-1/2 left-0 w-64 h-64 bg-purple-600/5 blur-[100px] rounded-full -ml-32 pointer-events-none" />
    </footer>
  );
};