import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Cpu,
  Shield,
  Activity,
  Fingerprint,
  Search,
  Workflow,
  ArrowRight,
} from 'lucide-react';

const features = [
  {
    id: 1,
    title: 'QUANTUM BUILD',
    icon: <Cpu size={24} />,
    desc: 'Tối ưu hóa tốc độ phát triển thông qua AI-driven refactoring và tự động hóa quy trình đóng gói mã nguồn, đảm bảo hiệu suất ổn định trên hạ tầng Cloud quy mô lớn.',
    color: '#10b981',
    nodes: ['AI Copilot', 'Auto Refactor', 'Cloud Native', 'Performance'],
    glitchText: 'SYSTEM_OPTIMIZED',
  },
  {
    id: 2,
    title: 'SENTINEL SECURITY',
    icon: <Shield size={24} />,
    desc: 'Thiết lập hàng rào bảo mật chủ động với khả năng phát hiện sớm lỗ hổng và cơ chế tự phục hồi hệ thống, hướng tới tiêu chuẩn an toàn Zero-Trust.',
    color: '#8b5cf6',
    nodes: ['Cyber Security', 'Zero-Trust', 'Auto Backup', 'Encryption'],
    glitchText: 'SECURE_ACTIVE',
  },
  {
    id: 3,
    title: 'BA ANALYTICS',
    icon: <Search size={24} />,
    desc: 'Chuyển hóa các yêu cầu nghiệp vụ phức tạp thành giải pháp kỹ thuật chi tiết, kết nối Stakeholders và đội ngũ kỹ thuật thông qua tài liệu SRS chuẩn hóa.',
    color: '#3b82f6',
    nodes: ['Business Flow', 'UML & BPMN', 'UAT Testing', 'ROI Analysis'],
    glitchText: 'LOGIC_VERIFIED',
  },
  {
    id: 4,
    title: 'NEXUS ARCH',
    icon: <Workflow size={24} />,
    desc: 'Thiết kế kiến trúc Microservices hiệu năng cao cùng API Gateway linh hoạt, xây dựng nền tảng vững chắc cho các hệ sinh thái số hiện đại.',
    color: '#f59e0b',
    nodes: ['FastAPI Grid', 'Auth Logic', 'Redis Cache', 'Dockerized'],
    glitchText: 'ARCH_READY',
  },
];

const TypewriterText = ({ text }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    let i = 0;
    setDisplayedText('');
    const timer = setInterval(() => {
      if (i < text.length) {
        setDisplayedText(text.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 15);
    return () => clearInterval(timer);
  }, [text]);

  return (
    <span className="text-slate-300 font-medium">
      {displayedText}
      {displayedText.length < text.length && (
        <span className="animate-pulse inline-block w-1.5 h-4 bg-blue-500 ml-1 align-middle" />
      )}
    </span>
  );
};

export const FeatureMap = ({ onExplore }) => {
  const [activeTab, setActiveTab] = useState(features[0]);

  const handleExplore = () => {
    if (onExplore) {
      onExplore();
      return;
    }
    const target = document.getElementById('experience');
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="relative min-h-screen py-28 px-6 flex flex-col items-center justify-center overflow-hidden bg-transparent">
      {/* Dynamic Background */}
      <div className="absolute inset-0 opacity-20 pointer-events-none">
        <div
          className="absolute top-0 left-0 w-full h-full"
          style={{
            backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20 items-center relative z-10">
        {/* LEFT: INFORMATION MODULE */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, x: -20, filter: 'blur(8px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: 20, filter: 'blur(8px)' }}
              transition={{ duration: 0.35 }}
              className="p-8 md:p-12 rounded-[2.5rem] border border-white/10 relative bg-white/[0.02] backdrop-blur-3xl shadow-2xl overflow-hidden"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10 pointer-events-none">
                {React.cloneElement(activeTab.icon, { size: 160 })}
              </div>

              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
                <div
                  className="w-2 h-2 rounded-full animate-ping"
                  style={{ backgroundColor: activeTab.color }}
                />
                <span
                  className="text-[10px] font-extrabold tracking-[0.25em] uppercase font-mono"
                  style={{ color: activeTab.color }}
                >
                  {activeTab.glitchText}
                </span>
              </div>

              <h3 className="text-4xl md:text-5xl font-black mb-6 tracking-tight text-white uppercase italic leading-tight pr-3">
                <span className="text-slate-600 not-italic mr-3 font-mono">
                  0{activeTab.id}
                </span>
                {activeTab.title}
              </h3>

              <div className="text-base md:text-lg leading-relaxed mb-10 min-h-[120px] text-slate-300 max-w-lg">
                <TypewriterText text={activeTab.desc} />
              </div>

              <div className="flex flex-wrap items-center gap-6">
                <motion.button
                  type="button"
                  onClick={handleExplore}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  className="px-8 py-4 rounded-2xl font-extrabold text-xs uppercase tracking-widest bg-white text-slate-950 transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.25)] cursor-pointer inline-flex items-center gap-2.5"
                >
                  Khám phá dự án <ArrowRight size={15} />
                </motion.button>
                <div className="flex -space-x-3">
                  {[1, 2, 3].map((i) => (
                    <div
                      key={i}
                      className="w-10 h-10 rounded-full border-2 border-[#020617] bg-slate-800 flex items-center justify-center"
                    >
                      <Activity size={14} className="text-slate-400" />
                    </div>
                  ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT: THE NEURAL CORE */}
        <div className="relative h-[420px] sm:h-[520px] lg:h-[580px] flex items-center justify-center scale-[0.7] sm:scale-90 lg:scale-100">
          {/* Orbiting Rings */}
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              animate={{ rotate: 360 }}
              transition={{ duration: ring * 15, repeat: Infinity, ease: 'linear' }}
              className="absolute border border-white/5 rounded-full pointer-events-none"
              style={{ width: ring * 190, height: ring * 190 }}
            />
          ))}

          {/* Central Power Core */}
          <div className="relative z-30">
            <motion.div
              animate={{
                boxShadow: [
                  `0 0 20px ${activeTab.color}33`,
                  `0 0 50px ${activeTab.color}66`,
                  `0 0 20px ${activeTab.color}33`,
                ],
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-36 h-36 border-2 rounded-[2.5rem] flex items-center justify-center bg-[#020617] relative overflow-hidden transition-colors duration-500 shadow-2xl"
              style={{ borderColor: activeTab.color }}
            >
              <div className="flex gap-2 items-end h-12">
                {[0.4, 0.9, 0.5, 1, 0.3].map((h, i) => (
                  <motion.div
                    key={i}
                    animate={{
                      height: [`${h * 100}%`, `${Math.min(h * 100 + 30, 100)}%`, `${h * 100}%`],
                    }}
                    transition={{ duration: 1, repeat: Infinity, delay: i * 0.1 }}
                    className="w-2 rounded-full"
                    style={{ backgroundColor: activeTab.color }}
                  />
                ))}
              </div>
            </motion.div>
          </div>

          {/* Radial Neural Nodes */}
          <div className="absolute inset-0 flex items-center justify-center">
            {activeTab.nodes.map((node, index) => {
              const angle = index * (360 / activeTab.nodes.length) - 90;
              const distance = 225;
              return (
                <motion.div
                  key={node}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.08 }}
                  className="absolute flex items-center justify-center"
                  style={{
                    transform: `rotate(${angle}deg) translate(${distance}px) rotate(-${angle}deg)`,
                  }}
                >
                  <motion.div
                    whileHover={{ scale: 1.08, y: -4 }}
                    className="px-5 py-3 rounded-2xl bg-[#03081c]/95 border border-white/15 backdrop-blur-sm flex items-center gap-3 shadow-2xl cursor-default transition-all hover:border-white/30"
                  >
                    <Fingerprint size={14} style={{ color: activeTab.color }} />
                    <span className="text-[11px] font-extrabold text-white uppercase tracking-wider whitespace-nowrap">
                      {node}
                    </span>
                  </motion.div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* CONTROLLER BAR */}
      <div className="mt-10 flex gap-3.5 p-3.5 bg-white/[0.03] backdrop-blur-sm rounded-[2rem] border border-white/10 shadow-2xl z-30">
        {features.map((f) => (
          <button
            key={f.id}
            type="button"
            title={f.title}
            aria-label={f.title}
            onClick={() => setActiveTab(f)}
            className={`relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-300 cursor-pointer ${
              activeTab.id === f.id
                ? 'bg-white/10 shadow-inner'
                : 'hover:bg-white/5 grayscale opacity-55 hover:opacity-100 hover:grayscale-0'
            }`}
          >
            <div
              className={`transition-all duration-300 ${
                activeTab.id === f.id ? 'text-white scale-110' : 'text-slate-400'
              }`}
            >
              {f.icon}
            </div>
            {activeTab.id === f.id && (
              <motion.div
                layoutId="activeGlow"
                className="absolute inset-0 border-2 rounded-2xl"
                style={{ borderColor: f.color }}
              />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};
