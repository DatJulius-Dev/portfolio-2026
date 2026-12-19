import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom'; // 1. Import Link

export const Experience = ({ sectionRef, data }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.3 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, x: -10 },
    visible: { 
      opacity: 1, 
      y: 0, 
      x: 0,
      transition: { duration: 0.8, ease: "easeOut" }
    }
  };

  return (
    <section ref={sectionRef} className="relative z-10 py-32 bg-[#020617] overflow-hidden">
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-[150px]" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-[150px]" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col mb-24"
        >
          <div className="flex items-center gap-3 text-indigo-500 font-black uppercase tracking-[0.4em] text-[10px] mb-4">
            <motion.div initial={{ width: 0 }} whileInView={{ width: 32 }} className="h-px bg-indigo-500" /> 
            <Briefcase size={14} /> 
            <span>Professional Journey</span>
          </div>
          
          <h2 className="text-5xl md:text-8xl font-black text-white italic leading-[0.9] tracking-tighter uppercase">
            Career <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-600 tracking-tighter">
              Experience
            </span>
          </h2>
        </motion.div>

        <motion.div 
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          className="grid gap-16"
        >
          {data.map((exp, idx) => (
            <motion.div key={idx} variants={itemVariants} className="group relative pl-8 md:pl-0">
              <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10 overflow-hidden">
                <motion.div 
                  whileInView={{ top: ["-100%", "100%"] }}
                  transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                  className="absolute left-0 w-full h-20 bg-gradient-to-b from-transparent via-indigo-500 to-transparent"
                />
              </div>

              <div className="grid md:grid-cols-12 gap-8 relative">
                <div className="md:col-span-3 pt-4">
                  <div className="flex items-center gap-3 text-indigo-400 font-bold mb-3">
                    <Calendar size={16} className="group-hover:rotate-12 transition-transform" /> 
                    <span className="tracking-widest text-sm uppercase">{exp.period}</span>
                  </div>
                  <div className="flex items-center gap-3 text-slate-500 text-[10px] font-black uppercase tracking-widest">
                    <MapPin size={12} /> 
                    <span>{exp.location}</span>
                  </div>
                </div>

                {/* 2. Bọc nội dung Card bằng Link */}
                <Link to={`/project/${exp.id || idx}`} className="md:col-span-9 block">
                  <motion.div 
                    whileHover={{ x: 10 }}
                    className="p-10 rounded-[2.5rem] bg-white/[0.01] border border-white/5 backdrop-blur-sm group-hover:border-indigo-500/40 group-hover:bg-indigo-500/[0.03] transition-all duration-500 relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                    <div className="relative z-10">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="text-3xl font-black text-white mb-1 uppercase tracking-tight group-hover:text-indigo-300 transition-colors">
                            {exp.role}
                          </h3>
                          <h4 className="text-indigo-400/80 font-bold tracking-widest text-sm uppercase">
                            {exp.company}
                          </h4>
                        </div>
                        <ChevronRight className="text-white/10 group-hover:text-indigo-500 group-hover:translate-x-2 transition-all" />
                      </div>

                      <p className="text-slate-400 leading-relaxed mb-10 italic border-l-2 border-indigo-500/20 pl-6 text-lg">
                        {exp.desc}
                      </p>

                      <div className="flex flex-wrap gap-3">
                        {exp.techs.map(t => (
                          <span key={t} className="px-4 py-1.5 bg-white/5 border border-white/5 rounded-full text-[10px] font-bold text-slate-500 uppercase tracking-widest group-hover:border-indigo-500/20 group-hover:text-indigo-400 transition-all">
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                </Link>
              </div>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
};