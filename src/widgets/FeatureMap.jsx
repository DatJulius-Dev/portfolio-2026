import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Cpu, Zap, Shield, ChevronRight, Activity, Terminal, 
  Fingerprint, Database, Layout, Search, Workflow 
} from 'lucide-react';

const features = [
  {
    id: 1,
    title: "QUANTUM BUILD",
    icon: <Cpu size={24} />,
    desc: "Tối ưu hóa tốc độ phát triển thông qua AI-driven refactoring và tự động hóa quy trình nén mã nguồn. Đảm bảo hiệu suất tối đa trên hạ tầng Cloud quy mô lớn.",
    color: "#10b981", // Emerald
    nodes: ["AI Copilot", "Auto Refactor", "Cloud Native", "Performance"],
    glitchText: "SYSTEM_OPTIMIZED"
  },
  {
    id: 2,
    title: "SENTINEL SECURITY",
    icon: <Shield size={24} />,
    desc: "Thiết lập hàng rào bảo mật chủ động với khả năng dự đoán lỗ hổng và cơ chế tự phục hồi hệ thống. An toàn tuyệt đối theo tiêu chuẩn Zero-Trust.",
    color: "#8b5cf6", // Violet
    nodes: ["Cyber Security", "Zero-day Defense", "Auto Backup", "Encryption"],
    glitchText: "SECURE_ACTIVE"
  },
  {
    id: 3,
    title: "BA ANALYTICS",
    icon: <Search size={24} />,
    desc: "Chuyển hóa các yêu cầu nghiệp vụ phức tạp thành giải pháp kỹ thuật chi tiết. Kết nối Stakeholders và Đội ngũ kỹ thuật thông qua tài liệu SRS chuẩn hóa.",
    color: "#3b82f6", // Blue
    nodes: ["Business Flow", "UML Design", "UAT Testing", "ROI Analysis"],
    glitchText: "LOGIC_VERIFIED"
  },
  {
    id: 4,
    title: "NEXUS ARCH",
    icon: <Workflow size={24} />,
    desc: "Thiết kế kiến trúc Microservices hiệu năng cao và Scalable API Gateways. Xây dựng nền tảng vững chắc cho các hệ sinh thái kỹ thuật số hiện đại.",
    color: "#f59e0b", // Amber
    nodes: ["FastAPI Grid", "Auth Logic", "Redis Cache", "Dockerized"],
    glitchText: "ARCH_READY"
  }
];

const TypewriterText = ({ text }) => {
  const [displayedText, setDisplayedText] = useState("");
  useEffect(() => {
    let i = 0;
    setDisplayedText("");
    const timer = setInterval(() => {
      setDisplayedText((prev) => prev + text.charAt(i));
      i++;
      if (i >= text.length) clearInterval(timer);
    }, 15);
    return () => clearInterval(timer);
  }, [text]);
  return <span className="text-slate-400 font-medium">{displayedText}<span className="animate-pulse inline-block w-2 h-4 bg-blue-500 ml-1"></span></span>;
};

export const FeatureMap = () => {
  const [activeTab, setActiveTab] = useState(features[0]);

  return (
    <section className="relative min-h-screen py-32 px-6 flex items-center justify-center overflow-hidden bg-[#020617]">
      
      {/* Dynamic Background */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-0 w-full h-full" style={{ 
          backgroundImage: 'radial-gradient(#1e293b 1px, transparent 1px)', 
          backgroundSize: '40px 40px' 
        }} />
      </div>

      <div className="max-w-7xl w-full grid grid-cols-1 lg:grid-cols-2 gap-24 items-center relative z-10">
        
        {/* LEFT: INFORMATION MODULE */}
        <div className="relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab.id}
              initial={{ opacity: 0, x: -20, filter: "blur(10px)" }}
              animate={{ opacity: 1, x: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, x: 20, filter: "blur(10px)" }}
              transition={{ duration: 0.4 }}
              className="p-12 rounded-[2.5rem] border border-white/5 relative bg-white/[0.02] backdrop-blur-3xl shadow-2xl"
            >
              <div className="absolute top-0 right-0 p-8 opacity-10">
                {React.cloneElement(activeTab.icon, { size: 180 })}
              </div>
              
              <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-white/5 border border-white/10 mb-8">
                <div className="w-2 h-2 rounded-full animate-ping" style={{ backgroundColor: activeTab.color }} />
                <span className="text-[10px] font-black tracking-[0.3em] uppercase" style={{ color: activeTab.color }}>
                  {activeTab.glitchText}
                </span>
              </div>

              <h3 className="text-6xl font-black mb-8 tracking-tighter text-white uppercase italic leading-none">
                <span className="text-slate-700 not-italic mr-4">0{activeTab.id}</span>
                {activeTab.title}
              </h3>
              
              <div className="text-lg leading-relaxed mb-12 h-32 text-slate-400 max-w-lg">
                <TypewriterText text={activeTab.desc} />
              </div>

              <div className="flex items-center gap-6">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-10 py-4 rounded-2xl font-black text-xs uppercase tracking-widest bg-white text-black transition-all hover:shadow-[0_0_30px_rgba(255,255,255,0.3)] cursor-pointer"
                >
                  Explore Module
                </motion.button>
                <div className="flex -space-x-3">
                   {[1,2,3].map(i => (
                     <div key={i} className="w-10 h-10 rounded-full border-2 border-[#020617] bg-slate-800 flex items-center justify-center">
                        <Activity size={14} className="text-slate-400" />
                     </div>
                   ))}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* RIGHT: THE NEURAL CORE */}
        <div className="relative h-[600px] flex items-center justify-center">
          
          {/* Orbiting Rings */}
          {[1, 2, 3].map((ring) => (
            <motion.div
              key={ring}
              animate={{ rotate: 360 }}
              transition={{ duration: ring * 15, repeat: Infinity, ease: "linear" }}
              className="absolute border border-white/5 rounded-full"
              style={{ width: ring * 200, height: ring * 200 }}
            />
          ))}

          {/* Central Power Core */}
          <div className="relative z-30">
            <motion.div 
              animate={{ 
                boxShadow: [`0 0 20px ${activeTab.color}33`, `0 0 50px ${activeTab.color}66`, `0 0 20px ${activeTab.color}33`] 
              }}
              transition={{ duration: 2, repeat: Infinity }}
              className="w-36 h-36 border-2 rounded-[3rem] flex items-center justify-center bg-[#020617] relative overflow-hidden group transition-colors duration-500 shadow-2xl"
              style={{ borderColor: activeTab.color }}
            >
              <div className="flex gap-2 items-end h-12">
                {[0.4, 0.9, 0.5, 1, 0.3].map((h, i) => (
                  <motion.div
                    key={i}
                    animate={{ height: [`${h*100}%`, `${(h*100)+30}%`, `${h*100}%`] }}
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
              const angle = (index * (360 / activeTab.nodes.length)) - 90;
              const distance = 240;
              return (
                <motion.div 
                  key={node}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  className="absolute flex items-center justify-center"
                  style={{ transform: `rotate(${angle}deg) translate(${distance}px) rotate(-${angle}deg)` }}
                >
                  <div className="relative group/node">
                    <motion.div
                      whileHover={{ scale: 1.1, y: -5 }}
                      className="px-6 py-3 rounded-2xl bg-[#03081c]/90 border border-white/10 backdrop-blur-xl flex items-center gap-3 shadow-2xl cursor-pointer transition-all hover:border-white/30"
                    >
                      <Fingerprint size={14} style={{ color: activeTab.color }} />
                      <span className="text-[11px] font-black text-white uppercase tracking-widest whitespace-nowrap">
                        {node}
                      </span>
                    </motion.div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>

      {/* HEXAGONAL CONTROLLER */}
      <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex gap-4 p-4 bg-white/[0.03] backdrop-blur-2xl rounded-[2.5rem] border border-white/10 shadow-2xl z-50">
        {features.map(f => (
          <button 
            key={f.id} 
            onClick={() => setActiveTab(f)}
            className={`relative w-14 h-14 rounded-2xl flex items-center justify-center transition-all duration-500 ${activeTab.id === f.id ? 'bg-white/10 shadow-inner' : 'hover:bg-white/5 grayscale opacity-50 hover:opacity-100 hover:grayscale-0'}`}
          >
            <div className={`transition-all duration-500 ${activeTab.id === f.id ? 'text-white scale-110' : 'text-slate-500'}`}>
              {f.icon}
            </div>
            {activeTab.id === f.id && (
              <motion.div layoutId="activeGlow" className="absolute inset-0 border-2 rounded-2xl" style={{ borderColor: f.color }} />
            )}
          </button>
        ))}
      </div>
    </section>
  );
};