import React, { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  FileText,
  Download,
  Target,
  Award,
  BookOpen,
  Quote,
  Calendar,
  User,
  Copy,
  Check,
} from 'lucide-react';
import { RESEARCH_PAPERS } from '../data/portfolioData';

const ResearchDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [copiedCitation, setCopiedCitation] = useState(false);

  const paper = RESEARCH_PAPERS.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const handleCopyCitation = () => {
    if (!paper) return;
    navigator.clipboard.writeText(paper.citation);
    setCopiedCitation(true);
    setTimeout(() => setCopiedCitation(false), 2000);
  };

  if (!paper) {
    return (
      <div className="bg-[#020617] min-h-screen flex flex-col items-center justify-center gap-6 text-white font-sans">
        <p className="font-black italic uppercase tracking-widest text-lg">
          404 | Không tìm thấy bài nghiên cứu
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

  return (
    <div className="bg-[#020617] min-h-screen text-slate-300 font-sans pb-20 relative">
      {/* Glow Effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Navbar */}
      <nav className="p-6 md:p-8 max-w-7xl mx-auto flex flex-wrap justify-between items-center gap-4 relative z-10">
        <button
          type="button"
          onClick={() => navigate(-1)}
          className="group flex items-center gap-2 text-xs font-extrabold uppercase tracking-[0.2em] text-slate-400 hover:text-white transition-all cursor-pointer"
        >
          <ArrowLeft
            size={16}
            className="group-hover:-translate-x-1 transition-transform"
          />
          Quay lại
        </button>

        <a
          href={paper.pdfUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-5 py-3 bg-blue-600/15 border border-blue-500/35 text-blue-300 text-xs font-extrabold uppercase tracking-wider rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-lg shadow-blue-900/10"
        >
          <Download size={14} /> Mở bản PDF (LaTeX)
        </a>
      </nav>

      <main className="max-w-7xl mx-auto px-6 mt-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 relative z-10">
        {/* CỘT TRÁI: THÔNG TIN NGHIÊN CỨU */}
        <div className="lg:col-span-5 space-y-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex flex-wrap gap-2 mb-5">
              {paper.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-[10px] font-bold text-blue-300 uppercase tracking-wider bg-blue-500/10 border border-blue-500/20 px-3 py-1 rounded-md"
                >
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-4xl md:text-6xl font-black text-white uppercase italic leading-[1.02] tracking-tight mb-6 pr-3">
              {paper.title}
            </h1>

            <div className="flex flex-wrap gap-6 items-center text-xs font-bold text-slate-400 border-y border-white/10 py-5">
              <div className="flex items-center gap-2">
                <User size={14} className="text-blue-400" /> {paper.author}
              </div>
              <div className="flex items-center gap-2">
                <Calendar size={14} className="text-blue-400" /> {paper.date}
              </div>
            </div>
          </motion.div>

          {/* Abstract */}
          <section className="relative p-7 md:p-8 rounded-[2rem] bg-white/[0.02] border border-white/10 backdrop-blur-3xl overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity pointer-events-none">
              <BookOpen size={90} />
            </div>
            <h2 className="text-xs font-extrabold text-white uppercase tracking-[0.2em] mb-4 flex items-center gap-2.5">
              <span className="w-7 h-px bg-blue-500" /> Tóm tắt (Abstract)
            </h2>
            <p className="text-base leading-relaxed text-slate-300 italic font-medium">
              "{paper.abstract}"
            </p>
          </section>

          {/* Methodology & Results */}
          <div className="grid grid-cols-1 gap-5">
            <div className="flex gap-5 items-start p-7 bg-blue-600/5 border border-blue-500/15 rounded-3xl hover:border-blue-500/35 transition-all">
              <Target className="text-blue-400 shrink-0 mt-1" size={22} />
              <div>
                <h3 className="text-xs font-extrabold text-white uppercase tracking-wider mb-2">
                  Phương pháp (Methodology)
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {paper.methodology}
                </p>
              </div>
            </div>
            <div className="flex gap-5 items-start p-7 bg-emerald-600/5 border border-emerald-500/15 rounded-3xl hover:border-emerald-500/35 transition-all">
              <Award className="text-emerald-400 shrink-0 mt-1" size={22} />
              <div>
                <h3 className="text-xs font-extrabold text-white uppercase tracking-wider mb-2">
                  Kết quả nổi bật (Key Results)
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">{paper.results}</p>
              </div>
            </div>
          </div>

          {/* Citation Section */}
          <section className="p-6 bg-slate-900/60 border border-white/10 rounded-2xl border-dashed">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-[10px] font-extrabold text-slate-400 uppercase tracking-widest flex items-center gap-2">
                <Quote size={12} /> Trích dẫn (Citation)
              </h3>
              <button
                type="button"
                onClick={handleCopyCitation}
                className="flex items-center gap-1.5 text-[10px] font-bold text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
              >
                {copiedCitation ? (
                  <>
                    <Check size={12} className="text-emerald-400" /> Đã sao chép
                  </>
                ) : (
                  <>
                    <Copy size={12} /> Sao chép
                  </>
                )}
              </button>
            </div>
            <p className="text-xs font-mono text-slate-400 leading-relaxed">
              {paper.citation}
            </p>
          </section>
        </div>

        {/* CỘT PHẢI: PDF VIEWER */}
        <motion.div
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-7 h-[560px] lg:h-[880px] rounded-[2.5rem] overflow-hidden border border-white/10 shadow-2xl bg-[#010413] relative group"
        >
          <iframe
            src={`${paper.pdfUrl}#view=FitH&toolbar=0&navpanes=0&scrollbar=0`}
            title={paper.title}
            width="100%"
            height="100%"
            className="border-none grayscale-[0.15] hover:grayscale-0 transition-all duration-700"
          />

          <div className="absolute top-5 right-5 flex gap-2.5">
            <div className="bg-black/80 backdrop-blur-xl px-3.5 py-2 rounded-xl border border-white/10 flex items-center gap-2 shadow-2xl">
              <div className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                Xem trực tiếp
              </span>
            </div>
            <div className="bg-blue-600/90 backdrop-blur-xl px-3.5 py-2 rounded-xl border border-white/10 flex items-center gap-2 shadow-2xl">
              <FileText size={12} className="text-white" />
              <span className="text-[10px] font-bold text-white uppercase tracking-wider">
                LaTeX PDF
              </span>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default ResearchDetailPage;