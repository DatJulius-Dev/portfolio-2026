import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Github, Database, Cpu, Zap, Code, 
  Coffee, Infinity as InfinityIcon, HardDrive, Box, Binary, Terminal, Flame 
} from 'lucide-react';

const satellites = [
  { id: 'github', label: 'GitHub', icon: <Github size={18} />, color: '#ffffff', features: ['Actions', 'Repos', 'Security'] },
  { id: 'react', label: 'ReactJS', icon: <Code size={18} />, color: '#61dafb', features: ['Hooks', 'Next.js', 'V-DOM'] },
  { id: 'java', label: 'Java', icon: <Coffee size={18} />, color: '#f89820', features: ['Spring Boot', 'JVM', 'Maven'] },
  { id: 'mysql', label: 'MySQL', icon: <Database size={18} />, color: '#4479a1', features: ['Relational', 'SQL', 'ACID'] },
  { id: 'c_lang', label: 'C Language', icon: <Binary size={18} />, color: '#a8b9cc', features: ['Pointer', 'Low-level', 'Embedded'] },
  { id: 'supabase', label: 'Supabase', icon: <Database size={18} />, color: '#3ecf8e', features: ['Postgres', 'Auth', 'Edge'] },
  { id: 'jenkins', label: 'Jenkins', icon: <InfinityIcon size={18} />, color: '#d24939', features: ['CI/CD', 'Pipeline', 'Automation'] },
  { id: 'docker', label: 'Docker', icon: <Box size={18} />, color: '#2496ed', features: ['Container', 'Image', 'Compose'] },
  { id: 'firebase', label: 'Firebase', icon: <Flame size={18} />, color: '#ffca28', features: ['NoSQL', 'Auth', 'Hosting'] },
  { id: 'python', label: 'Python', icon: <Terminal size={18} />, color: '#3776ab', features: ['AI/ML', 'FastAPI', 'Data'] },
  { id: 'kernel', label: 'Kernel', icon: <Cpu size={18} />, color: '#f05032', features: ['Drivers', 'Memory', 'Scheduler'] },
  { id: 'mongodb', label: 'MongoDB', icon: <HardDrive size={18} />, color: '#47a248', features: ['NoSQL', 'Atlas', 'JSON'] },
];

export const Ecosystem = () => {
  const [hovered, setHovered] = useState(null);
  const [rotation, setRotation] = useState(0);

  // Auto orbit effect
  useEffect(() => {
    const interval = setInterval(() => setRotation(prev => (prev + 0.2) % 360), 50);
    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative min-h-screen flex items-center justify-center py-12 overflow-hidden bg-[#020617] font-sans">
      {/* Background Decor */}
      <div className="absolute inset-0 opacity-[0.1]" 
           style={{ backgroundImage: 'radial-gradient(circle at 50% 50%, #475569 1px, transparent 1px)', backgroundSize: '40px 40px' }} />

      <div className="relative w-[850px] h-[850px] flex items-center justify-center">
        
        {/* Central Core */}
        <div className="relative z-50 group">
          <div className="absolute inset-0 bg-blue-500/10 blur-[100px] rounded-full" />
          <motion.div 
            animate={{ rotate: 360 }}
            transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 bg-slate-900/80 border border-blue-500/30 rounded-[2rem] flex items-center justify-center shadow-[0_0_60px_rgba(59,130,246,0.2)] backdrop-blur-xl"
          >
            <Zap size={40} className="text-blue-400 fill-blue-400/10" />
          </motion.div>
        </div>

        {/* Subtle Orbit Path */}
        <div className="absolute w-[600px] h-[600px] border border-white/5 rounded-full pointer-events-none" />

        {/* Satellites */}
        {satellites.map((s, i) => {
          const baseAngle = i * (360 / satellites.length);
          const currentAngleDeg = (baseAngle + rotation) % 360;
          const currentAngleRad = currentAngleDeg * (Math.PI / 180);
          const radius = 300;
          
          const x = Math.cos(currentAngleRad) * radius;
          const y = Math.sin(currentAngleRad) * radius;

          return (
            <div key={s.id} className="absolute"
                 style={{ 
                   left: '50%', top: '50%', 
                   transform: `translate(-50%, -50%) translate(${x}px, ${y}px)`,
                   zIndex: hovered === s.id ? 100 : 20 
                 }}>
              
              {/* Node Wrapper */}
              <div className="relative flex items-center justify-center">
                <motion.div
                  onMouseEnter={() => setHovered(s.id)}
                  onMouseLeave={() => setHovered(null)}
                  whileHover={{ scale: 1.15 }}
                  className="relative z-30 group cursor-pointer"
                >
                  <div className="w-14 h-14 bg-slate-950/90 border border-white/10 rounded-2xl flex items-center justify-center shadow-2xl backdrop-blur-md transition-all group-hover:border-white/40"
                       style={{ 
                         boxShadow: hovered === s.id ? `0 0 40px ${s.color}33` : '0 10px 20px rgba(0,0,0,0.4)' 
                       }}>
                    <div style={{ color: s.color }}>{s.icon}</div>
                  </div>

                  {/* Tooltip Label */}
                  <AnimatePresence>
                    {hovered === s.id && (
                      <motion.div 
                        initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                        className="absolute -bottom-10 left-1/2 -translate-x-1/2 px-2 py-0.5 bg-slate-900 border border-white/10 rounded text-[9px] font-black text-white uppercase tracking-widest whitespace-nowrap"
                      >
                        {s.label}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </motion.div>

                {/* FEATURE BUTTONS - Bung ra khi hover */}
                <AnimatePresence>
                  {hovered === s.id && s.features.map((feat, idx) => {
                    const featRadius = 80; // Độ xa khi bung ra
                    const spreadAngle = (idx - 1) * 35; // Độ xòe của 3 nút
                    
                    // Tính toán hướng ly tâm để nút bung ra phía ngoài orbit
                    const finalAngleRad = (currentAngleDeg + spreadAngle) * (Math.PI / 180);
                    const fX = Math.cos(finalAngleRad) * featRadius;
                    const fY = Math.sin(finalAngleRad) * featRadius;

                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                        animate={{ opacity: 1, scale: 1, x: fX, y: fY }}
                        exit={{ opacity: 0, scale: 0, x: 0, y: 0 }}
                        transition={{ type: "spring", stiffness: 250, damping: 18 }}
                        className="absolute z-20 pointer-events-auto"
                      >
                        <div className="px-4 py-1.5 bg-slate-900/95 border border-white/10 rounded-xl shadow-[0_10px_30px_rgba(0,0,0,0.6)] flex items-center gap-2 hover:border-white/40 transition-colors"
                             style={{ borderLeft: `3px solid ${s.color}` }}>
                          <div className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: s.color }} />
                          <span className="text-[10px] font-bold text-slate-200 uppercase tracking-tighter whitespace-nowrap">
                            {feat}
                          </span>
                        </div>
                      </motion.div>
                    );
                  })}
                </AnimatePresence>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
};