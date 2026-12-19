import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom'; // Thêm Link để điều hướng
import { 
  FlaskConical, BookOpen, ChevronRight, Binary, 
  Microscope, Sparkles 
} from 'lucide-react';

export const Research = ({ sectionRef, data }) => {
  return (
    <section 
      ref={sectionRef} 
      className="relative z-10 py-40 bg-[#020617] overflow-hidden border-t border-white/5"
    >
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-blue-600/5 blur-[120px] rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-indigo-600/5 blur-[100px] rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col mb-24 relative">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="flex items-center gap-4 text-blue-500 font-black uppercase tracking-[0.5em] text-[10px] mb-6"
          >
            <div className="h-px w-12 bg-gradient-to-r from-blue-500 to-transparent"></div>
            <Microscope size={16} className="animate-pulse" />
            <span>Academic Contributions</span>
          </motion.div>
          
          <motion.h2 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-6xl md:text-8xl font-black text-white italic leading-[0.9] tracking-tighter uppercase"
          >
            Scientific <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-500">
              Publications
            </span>
          </motion.h2>

          <motion.div 
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            className="absolute top-0 right-0 opacity-10 hidden lg:block"
          >
            <Binary size={120} className="text-white" />
          </motion.div>
        </div>

        {/* Publications Grid */}
        <div className="grid lg:grid-cols-3 gap-8 relative">
          {data.map((paper, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7, delay: idx * 0.2 }}
              whileHover={{ y: -10 }}
              className="group relative"
            >
              {/* Card Link: Bọc toàn bộ card để xử lý sự kiện nhấn */}
              <Link to={`/research/${paper.id}`} className="block h-full">
                <div className="absolute -inset-0.5 bg-gradient-to-br from-blue-600/20 to-indigo-600/0 rounded-[2.5rem] blur opacity-0 group-hover:opacity-100 transition duration-500" />
                
                <div className="relative h-full p-10 rounded-[2.5rem] bg-[#03081c] border border-white/5 group-hover:border-blue-500/30 transition-all flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start mb-10">
                      <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500/10 to-indigo-500/10 flex items-center justify-center group-hover:scale-110 transition-transform duration-500">
                        <BookOpen className="text-blue-400" size={28} />
                      </div>
                      <span className="text-[10px] font-mono text-slate-600 tracking-widest">
                        0{idx + 1}
                      </span>
                    </div>

                    <div className="space-y-6">
                      <div className="flex flex-wrap gap-2">
                        {paper.tags.map(tag => (
                          <span key={tag} className="px-3 py-1 rounded-full bg-blue-500/5 border border-blue-500/10 text-[9px] font-black text-blue-400 uppercase tracking-widest">
                            {tag}
                          </span>
                        ))}
                      </div>

                      <h4 className="text-xl font-bold text-white leading-tight tracking-tight group-hover:text-blue-300 transition-colors">
                        {paper.title}
                      </h4>

                      <div className="relative">
                        <p className="text-slate-400 text-sm leading-relaxed italic line-clamp-3">
                          {paper.desc}
                        </p>
                        <div className="h-px w-0 group-hover:w-full bg-gradient-to-r from-blue-500/50 to-transparent transition-all duration-700 mt-4" />
                      </div>
                    </div>
                  </div>

                  {/* Footer Card */}
                  <div className="mt-12 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                    <span className="flex items-center gap-2 text-[9px] font-black text-blue-500 uppercase tracking-[0.2em]">
                      <Sparkles size={12} /> Read Full Abstract
                    </span>
                    <div className="p-2 rounded-full bg-blue-500/10 text-blue-400">
                      <ChevronRight size={16} />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};