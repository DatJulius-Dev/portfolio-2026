import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  BookOpen,
  ChevronRight,
  Binary,
  Microscope,
  Sparkles,
  FileText,
} from 'lucide-react';

export const Research = ({ sectionRef, data }) => {
  const featuredPapers = data.filter((p) => p.isNew);
  const archivePapers = data.filter((p) => !p.isNew);

  const renderCard = (paper, idx, isFeatured = false) => (
    <motion.div
      key={paper.id || idx}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: idx * 0.12 }}
      whileHover={{ y: -8 }}
      className="group relative"
    >
      <Link to={`/research/${paper.id}`} className="block h-full">
        <div
          className={`absolute -inset-0.5 rounded-[2.25rem] blur opacity-0 group-hover:opacity-100 transition duration-500 ${
            isFeatured
              ? 'bg-gradient-to-br from-emerald-500/30 via-blue-500/20 to-indigo-600/20'
              : 'bg-gradient-to-br from-blue-600/20 to-indigo-600/0'
          }`}
        />

        <div
          className={`relative h-full p-8 md:p-10 rounded-[2.25rem] bg-[#03081c] border transition-all flex flex-col justify-between ${
            isFeatured
              ? 'border-emerald-500/25 group-hover:border-emerald-400/50'
              : 'border-white/10 group-hover:border-blue-500/40'
          }`}
        >
          <div>
            <div className="flex justify-between items-start gap-3 mb-7">
              <div
                className={`w-14 h-14 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-500 ${
                  isFeatured
                    ? 'bg-gradient-to-br from-emerald-500/20 to-blue-500/20'
                    : 'bg-gradient-to-br from-blue-500/15 to-indigo-500/15'
                }`}
              >
                <BookOpen
                  className={isFeatured ? 'text-emerald-400' : 'text-blue-400'}
                  size={26}
                />
              </div>

              <div className="flex items-center gap-2">
                {isFeatured && (
                  <span className="px-3 py-1 rounded-full bg-emerald-500/15 border border-emerald-500/35 text-[10px] font-extrabold text-emerald-300 uppercase tracking-wider">
                    Mới • {paper.date}
                  </span>
                )}
                <span className="text-xs font-mono text-slate-500 tracking-widest">
                  0{idx + 1}
                </span>
              </div>
            </div>

            <div className="space-y-4">
              <div className="flex flex-wrap gap-2">
                {paper.tags.map((tag) => (
                  <span
                    key={tag}
                    className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider border ${
                      isFeatured
                        ? 'bg-emerald-500/10 border-emerald-500/20 text-emerald-300'
                        : 'bg-blue-500/10 border-blue-500/20 text-blue-300'
                    }`}
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <h4 className="text-xl font-extrabold text-white leading-snug tracking-tight group-hover:text-blue-300 transition-colors">
                {paper.title}
              </h4>

              {isFeatured && paper.author && (
                <p className="text-xs font-semibold text-slate-400">
                  {paper.author}
                </p>
              )}

              <div className="relative">
                <p className="text-slate-400 text-sm leading-relaxed line-clamp-3">
                  {paper.desc}
                </p>
                <div className="h-px w-0 group-hover:w-full bg-gradient-to-r from-blue-500/50 to-transparent transition-all duration-700 mt-4" />
              </div>
            </div>
          </div>

          {/* Footer Card */}
          <div className="mt-8 flex items-center justify-between opacity-85 group-hover:opacity-100 transition-opacity duration-300">
            <span
              className={`flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] ${
                isFeatured ? 'text-emerald-400' : 'text-blue-400'
              }`}
            >
              {isFeatured ? <FileText size={13} /> : <Sparkles size={12} />} Đọc toàn văn PDF
            </span>
            <div className="p-2 rounded-full bg-blue-500/10 text-blue-400 group-hover:translate-x-1 transition-transform">
              <ChevronRight size={16} />
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );

  return (
    <section
      ref={sectionRef}
      className="relative z-10 py-32 bg-transparent overflow-hidden border-t border-white/5"
    >
      {/* Background Decor */}
      <div className="absolute top-1/2 left-1/4 w-[400px] h-[400px] bg-blue-600/5 blur-3xl opacity-50 rounded-full pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-[300px] h-[300px] bg-indigo-600/5 blur-3xl opacity-50 rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6">
        {/* Header Section */}
        <div className="flex flex-col mb-16 relative">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex items-center gap-4 text-blue-400 font-extrabold uppercase tracking-[0.4em] text-[10px] mb-5"
          >
            <div className="h-px w-12 bg-gradient-to-r from-blue-500 to-transparent" />
            <Microscope size={16} className="animate-pulse" />
            <span>Academic Contributions • {data.length} Papers</span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="text-5xl md:text-8xl font-black text-white italic leading-[0.95] tracking-tight uppercase"
          >
            Scientific <br />
            <span className="inline-block pr-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400">
              Publications
            </span>
          </motion.h2>

          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute top-0 right-0 opacity-10 hidden lg:block"
          >
            <Binary size={120} className="text-white" />
          </motion.div>
        </div>

        {/* 2 Featured New Master's Papers */}
        {featuredPapers.length > 0 && (
          <div className="grid lg:grid-cols-2 gap-8 mb-8">
            {featuredPapers.map((paper, idx) => renderCard(paper, idx, true))}
          </div>
        )}

        {/* 3 Foundational Papers */}
        <div className="grid lg:grid-cols-3 gap-8">
          {archivePapers.map((paper, idx) =>
            renderCard(paper, idx + featuredPapers.length, false)
          )}
        </div>
      </div>
    </section>
  );
};
