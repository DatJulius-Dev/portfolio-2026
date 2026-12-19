import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import {
  ArrowLeft,
  Clock,
  MapPin,
  Layers,
  Zap,
  ExternalLink,
  Image as ImageIcon,
  ChevronLeft,
  ChevronRight,
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FEATURED_EXPERIENCES } from '../data/portfolioData';

const ProjectDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const project = FEATURED_EXPERIENCES.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
    setCurrentImageIndex(0);
  }, [id]);

  useEffect(() => {
    if (!project) return;
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [project]);

  if (!project) {
    return (
      <div className="bg-[#020617] min-h-screen text-white flex flex-col items-center justify-center gap-6 p-8 font-sans">
        <p className="text-xl font-black uppercase tracking-widest">
          404 — Không tìm thấy dự án
        </p>
        <Link
          to="/"
          className="px-6 py-3 bg-blue-600 rounded-xl text-xs font-bold uppercase tracking-wider hover:bg-blue-500 transition-colors"
        >
          Quay lại trang chủ
        </Link>
      </div>
    );
  }

  const handlePrev = () => {
    setCurrentImageIndex(
      (prev) => (prev - 1 + project.images.length) % project.images.length
    );
  };

  const handleNext = () => {
    setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
  };

  return (
    <div className="bg-[#020617] min-h-screen text-slate-300 pb-24 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-600/5 rounded-full blur-[120px] pointer-events-none" />

      <nav className="max-w-6xl mx-auto px-6 py-8 relative z-10">
        <motion.button
          type="button"
          whileHover={{ x: -4 }}
          onClick={() => navigate(-1)}
          className="text-blue-400 flex items-center gap-2 font-extrabold uppercase text-xs tracking-[0.25em] cursor-pointer hover:text-white transition-all"
        >
          <ArrowLeft size={16} /> Quay lại hành trình
        </motion.button>
      </nav>

      <main className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mb-12"
        >
          <h1 className="text-4xl md:text-7xl font-black text-white uppercase italic tracking-tight leading-tight mb-6 pr-3">
            {project.role}
          </h1>
          <div className="flex flex-wrap gap-6 items-center text-xs font-bold text-slate-400 uppercase tracking-wider">
            <span className="flex items-center gap-2 text-blue-400 bg-blue-500/10 px-4 py-2 rounded-full border border-blue-500/25">
              <Clock size={14} /> {project.period}
            </span>
            <span className="flex items-center gap-2">
              <MapPin size={14} className="text-slate-500" /> {project.location}
            </span>
            <span className="text-indigo-400 italic"># {project.company}</span>
          </div>
        </motion.div>

        {/* IMAGE CAROUSEL */}
        <div className="relative h-[340px] sm:h-[460px] md:h-[560px] w-full mb-14 rounded-[2.25rem] overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group">
          <AnimatePresence mode="wait">
            <motion.img
              key={currentImageIndex}
              src={project.images[currentImageIndex]}
              alt={`${project.company} - Ảnh ${currentImageIndex + 1}`}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent z-10 opacity-75" />

          {/* Prev / Next buttons */}
          <button
            type="button"
            aria-label="Ảnh trước"
            onClick={handlePrev}
            className="absolute left-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/50 hover:bg-blue-600/80 text-white border border-white/15 backdrop-blur-md transition-all cursor-pointer"
          >
            <ChevronLeft size={20} />
          </button>
          <button
            type="button"
            aria-label="Ảnh tiếp theo"
            onClick={handleNext}
            className="absolute right-4 top-1/2 -translate-y-1/2 z-20 p-3 rounded-full bg-black/50 hover:bg-blue-600/80 text-white border border-white/15 backdrop-blur-md transition-all cursor-pointer"
          >
            <ChevronRight size={20} />
          </button>

          {/* Clickable Indicators */}
          <div className="absolute bottom-8 right-8 z-20 flex gap-2.5">
            {project.images.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Xem ảnh ${idx + 1}`}
                onClick={() => setCurrentImageIndex(idx)}
                className={`h-1.5 transition-all duration-500 rounded-full cursor-pointer ${
                  idx === currentImageIndex
                    ? 'w-10 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]'
                    : 'w-2.5 bg-white/30 hover:bg-white/60'
                }`}
              />
            ))}
          </div>

          <div className="absolute bottom-6 left-6 z-20">
            <div className="flex items-center gap-3 bg-black/50 backdrop-blur-xl px-4 py-2.5 rounded-2xl border border-white/15 shadow-2xl">
              <ImageIcon size={16} className="text-blue-400" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-white">
                Hình ảnh {currentImageIndex + 1} / {project.images.length}
              </span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2, duration: 0.7 }}
            className="lg:col-span-2"
          >
            <div className="p-8 md:p-12 bg-white/[0.02] border border-white/10 rounded-[2.5rem] backdrop-blur-3xl relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 p-8 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
                <Zap size={180} />
              </div>
              <h2 className="text-xl md:text-2xl font-black text-white uppercase mb-8 flex items-center gap-4">
                <span className="w-10 h-px bg-blue-500" />
                <Layers className="text-blue-400" size={22} /> Đặc tả giải pháp chuyên sâu
              </h2>
              <p className="text-base md:text-lg leading-relaxed text-slate-300 font-medium border-l-4 border-blue-500/30 pl-6 py-1">
                {project.longDesc}
              </p>

              <div className="mt-12 pt-8 border-t border-white/10 grid grid-cols-1 sm:grid-cols-3 gap-8">
                <div>
                  <h3 className="text-[10px] font-extrabold uppercase text-blue-400 tracking-[0.2em] mb-2">
                    Phân loại
                  </h3>
                  <p className="text-white font-bold text-sm">{project.category}</p>
                </div>
                <div>
                  <h3 className="text-[10px] font-extrabold uppercase text-blue-400 tracking-[0.2em] mb-2">
                    Vai trò
                  </h3>
                  <p className="text-white font-bold text-sm">{project.impactRole}</p>
                </div>
                <div>
                  <h3 className="text-[10px] font-extrabold uppercase text-blue-400 tracking-[0.2em] mb-2">
                    Tiêu chuẩn
                  </h3>
                  <p className="text-white font-bold text-sm">{project.standard}</p>
                </div>
              </div>
            </div>
          </motion.div>

          <motion.aside
            initial={{ opacity: 0, x: 24 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.35, duration: 0.7 }}
            className="space-y-6"
          >
            <div className="p-8 md:p-10 bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-[2.5rem] backdrop-blur-xl">
              <h3 className="text-xs font-extrabold uppercase text-white tracking-[0.25em] mb-8 flex items-center justify-between">
                Công nghệ sử dụng <Zap size={15} className="text-yellow-400" />
              </h3>
              <div className="grid grid-cols-1 gap-3.5">
                {project.techs.map((t) => (
                  <motion.div
                    key={t}
                    whileHover={{ scale: 1.03, x: 6 }}
                    className="flex items-center justify-between px-5 py-3.5 bg-white/5 border border-white/10 rounded-2xl hover:border-blue-500/50 transition-all group"
                  >
                    <span className="text-xs font-bold text-slate-300 group-hover:text-white transition-colors uppercase tracking-wider">
                      {t}
                    </span>
                    <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_12px_rgba(59,130,246,0.7)]" />
                  </motion.div>
                ))}
              </div>
            </div>

            <Link
              to="/experience"
              className="w-full py-5 bg-blue-600 hover:bg-blue-500 text-white rounded-[1.75rem] font-extrabold uppercase text-xs tracking-[0.25em] transition-all flex items-center justify-center gap-3 shadow-lg shadow-blue-900/25"
            >
              Xem toàn bộ hành trình <ExternalLink size={16} />
            </Link>
          </motion.aside>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetailPage;