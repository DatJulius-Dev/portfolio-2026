import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import {
  Layers,
  Sparkles,
  CheckCircle2,
  ArrowUpRight,
  Bot,
  GraduationCap,
  Stethoscope,
  Activity,
  MessageSquare,
  Github,
  ShoppingBag,
  ShieldAlert,
} from 'lucide-react';

const CATEGORIES = ['Tất cả', 'Computer Vision', 'AI & Y tế', 'Data Mining & Automation', 'Chatbot & AI', 'EdTech'];

const getProductIcon = (id) => {
  switch (id) {
    case 'eduexam-pro':
      return <GraduationCap size={24} />;
    case 'sen-ai-bot':
      return <Bot size={24} />;
    case 'bayes-medgraph-studio':
      return <Stethoscope size={24} />;
    case 'careplus-telehealth-studio':
      return <Activity size={24} />;
    case 'recomart-hybrid':
      return <ShoppingBag size={24} />;
    case 'bigdata-fakejob-soa':
      return <ShieldAlert size={24} />;
    default:
      return <Layers size={24} />;
  }
};

export const Products = ({ sectionRef, data, onOpenSenChat, onScrollContact }) => {
  const [selectedCategory, setSelectedCategory] = useState('Tất cả');

  const filtered =
    selectedCategory === 'Tất cả'
      ? data
      : data.filter((item) => item.category === selectedCategory);

  return (
    <section
      ref={sectionRef}
      className="relative z-10 py-32 overflow-hidden border-t border-white/5"
    >
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        {/* Header & Filter */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 mb-16">
          <div>
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center gap-3 text-emerald-400 font-extrabold uppercase tracking-[0.35em] text-[10px] mb-4"
            >
              <div className="h-px w-10 bg-gradient-to-r from-emerald-400 to-transparent" />
              <Sparkles size={14} />
              <span>Featured Products &amp; GitHub Works</span>
            </motion.div>

            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl md:text-7xl font-black text-white italic leading-[0.98] tracking-tight uppercase"
            >
              Sản phẩm <br />
              <span className="inline-block pr-4 text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 via-cyan-400 to-blue-500">
                &amp; Đồ án
              </span>
            </motion.h2>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap gap-2 p-2 rounded-2xl bg-white/[0.04] border border-white/10 backdrop-blur-xl self-start lg:self-end">
            {CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-3.5 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer ${
                    active
                      ? 'bg-blue-600 text-white shadow-lg shadow-blue-600/25'
                      : 'text-slate-400 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Product Cards Grid */}
        <motion.div layout className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          <AnimatePresence mode="popLayout">
            {filtered.map((product) => (
              <motion.article
                layout
                key={product.id}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, scale: 0.96 }}
                transition={{ duration: 0.35 }}
                whileHover={{ y: -6 }}
                className="group relative rounded-[2.25rem] p-[1px] bg-gradient-to-b from-white/15 via-white/5 to-transparent shadow-2xl"
              >
                <div className="h-full rounded-[2.2rem] bg-[#040a1e]/85 backdrop-blur-2xl p-8 md:p-9 flex flex-col justify-between relative overflow-hidden">
                  <div
                    className="absolute -top-24 -right-24 w-56 h-56 rounded-full blur-[90px] opacity-15 group-hover:opacity-30 transition-opacity pointer-events-none"
                    style={{ backgroundColor: product.accent }}
                  />

                  <div>
                    <div className="flex items-start justify-between gap-4 mb-5">
                      <div className="flex items-center gap-4">
                        <div
                          className="w-13 h-13 p-3 rounded-2xl flex items-center justify-center shrink-0 shadow-lg"
                          style={{
                            backgroundColor: `${product.accent}22`,
                            border: `1px solid ${product.accent}55`,
                            color: product.accent,
                          }}
                        >
                          {getProductIcon(product.id)}
                        </div>
                        <div>
                          <span
                            className="text-[10px] font-extrabold uppercase tracking-[0.2em] block mb-1"
                            style={{ color: product.accent }}
                          >
                            {product.category}
                          </span>
                          <h3 className="text-xl md:text-2xl font-black text-white tracking-tight leading-snug">
                            {product.name}
                          </h3>
                        </div>
                      </div>

                      <span className="px-3 py-1 rounded-full bg-white/5 border border-white/10 text-[10px] font-bold text-slate-300 whitespace-nowrap">
                        {product.badge}
                      </span>
                    </div>

                    <p className="text-sm font-semibold text-blue-300/90 mb-3">
                      {product.subtitle}
                    </p>
                    <p className="text-slate-400 text-sm leading-relaxed mb-5">
                      {product.desc}
                    </p>

                    <ul className="space-y-2.5 mb-7">
                      {product.highlights.map((item, idx) => (
                        <li
                          key={idx}
                          className="flex items-start gap-2.5 text-xs md:text-sm text-slate-300 leading-relaxed"
                        >
                          <CheckCircle2
                            size={15}
                            className="shrink-0 mt-0.5"
                            style={{ color: product.accent }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Techs & Action Row */}
                  <div className="pt-5 border-t border-white/10 flex flex-col gap-4">
                    <div className="flex flex-wrap gap-2">
                      {product.techs.map((tech) => (
                        <span
                          key={tech}
                          className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold text-slate-300"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      {product.githubUrl && (
                        <a
                          href={product.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-white/5 hover:bg-white/15 text-slate-200 border border-white/15 text-xs font-bold transition-all"
                        >
                          <Github size={14} /> GitHub
                        </a>
                      )}

                      {product.actionType === 'research' && (
                        <Link
                          to={product.actionTarget}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/35 text-xs font-extrabold transition-all"
                        >
                          {product.actionLabel} <ArrowUpRight size={14} />
                        </Link>
                      )}

                      {product.actionType === 'github' && (
                        <a
                          href={product.actionTarget}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-pink-600/20 hover:bg-pink-600 text-pink-300 hover:text-white border border-pink-500/35 text-xs font-extrabold transition-all"
                        >
                          {product.actionLabel} <ArrowUpRight size={14} />
                        </a>
                      )}

                      {product.actionType === 'sen-chat' && (
                        <button
                          type="button"
                          onClick={onOpenSenChat}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600/20 hover:bg-emerald-600 text-emerald-300 hover:text-white border border-emerald-500/35 text-xs font-extrabold transition-all cursor-pointer"
                        >
                          <MessageSquare size={14} /> {product.actionLabel}
                        </button>
                      )}

                      {product.actionType === 'contact' && (
                        <button
                          type="button"
                          onClick={onScrollContact}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white border border-blue-500/35 text-xs font-extrabold transition-all cursor-pointer"
                        >
                          {product.actionLabel} <ArrowUpRight size={14} />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
};
