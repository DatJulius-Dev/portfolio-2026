import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Calendar, MapPin, ChevronRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Experience = ({ sectionRef, data }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.25 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30, x: -10 },
    visible: {
      opacity: 1,
      y: 0,
      x: 0,
      transition: { duration: 0.7, ease: 'easeOut' },
    },
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-10 py-32 bg-transparent overflow-hidden"
    >
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none opacity-5">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-indigo-500 rounded-full blur-3xl opacity-50" />
        <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-purple-600 rounded-full blur-3xl opacity-50" />
      </div>

      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="flex flex-col mb-20"
        >
          <div className="flex items-center gap-3 text-indigo-400 font-extrabold uppercase tracking-[0.35em] text-[10px] mb-4">
            <motion.div
              initial={{ width: 0 }}
              whileInView={{ width: 32 }}
              className="h-px bg-indigo-500"
            />
            <Briefcase size={14} />
            <span>Professional Journey</span>
          </div>

          <h2 className="text-5xl md:text-8xl font-black text-white italic leading-[0.95] tracking-tight uppercase">
            Career <br />
            <span className="inline-block pr-4 text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-purple-400 to-indigo-500">
              Experience
            </span>
          </h2>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-80px' }}
          className="grid gap-12"
        >
          {data.map((exp, idx) => (
            <motion.div
              key={exp.id || idx}
              variants={itemVariants}
              className="group relative pl-6 md:pl-0"
            >
              <div className="absolute left-0 top-0 bottom-0 w-px bg-white/10 overflow-hidden md:hidden">
                <motion.div
                  whileInView={{ top: ['-100%', '100%'] }}
                  transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
                  className="absolute left-0 w-full h-20 bg-gradient-to-b from-transparent via-indigo-500 to-transparent"
                />
              </div>

              <div className="grid md:grid-cols-12 gap-6 md:gap-8 relative">
                <div className="md:col-span-3 pt-4">
                  <div className="flex items-center gap-3 text-indigo-400 font-bold mb-2.5">
                    <Calendar
                      size={16}
                      className="group-hover:rotate-12 transition-transform shrink-0"
                    />
                    <span className="tracking-wider text-sm uppercase">
                      {exp.period}
                    </span>
                  </div>
                  <div className="flex items-center gap-2.5 text-slate-400 text-xs font-semibold">
                    <MapPin size={13} className="shrink-0 text-slate-500" />
                    <span>{exp.location}</span>
                  </div>
                </div>

                <Link
                  to={`/project/${exp.id || idx}`}
                  className="md:col-span-9 block"
                >
                  <motion.div
                    whileHover={{ x: 8 }}
                    className="p-8 md:p-10 rounded-[2.25rem] bg-white/[0.02] border border-white/10 backdrop-blur-sm group-hover:border-indigo-500/40 group-hover:bg-indigo-500/[0.04] transition-all duration-500 relative overflow-hidden"
                  >
                    <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/[0.02] to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000" />

                    <div className="relative z-10">
                      <div className="flex justify-between items-start gap-4 mb-4">
                        <div>
                          <h3 className="text-2xl md:text-3xl font-black text-white mb-1 uppercase tracking-tight group-hover:text-indigo-300 transition-colors">
                            {exp.role}
                          </h3>
                          <h4 className="text-indigo-400 font-bold tracking-widest text-xs uppercase">
                            {exp.company}
                          </h4>
                        </div>
                        <div className="flex items-center gap-1 text-slate-500 group-hover:text-indigo-400 transition-colors shrink-0">
                          <span className="hidden sm:inline text-[10px] font-bold uppercase tracking-widest">
                            Chi tiết
                          </span>
                          <ChevronRight className="group-hover:translate-x-1 transition-transform" />
                        </div>
                      </div>

                      <p className="text-slate-300 leading-relaxed mb-8 border-l-2 border-indigo-500/30 pl-5 text-base">
                        {exp.desc}
                      </p>

                      <div className="flex flex-wrap gap-2.5">
                        {exp.techs.map((t) => (
                          <span
                            key={t}
                            className="px-3.5 py-1.5 bg-white/5 border border-white/10 rounded-full text-[11px] font-bold text-slate-300 tracking-wide group-hover:border-indigo-500/30 group-hover:text-indigo-300 transition-all"
                          >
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
