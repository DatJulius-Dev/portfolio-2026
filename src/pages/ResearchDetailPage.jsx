import React from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowLeft, FileText, Download, Target, 
  Award, BookOpen, Quote, Calendar, User 
} from 'lucide-react';

const ResearchDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();

  // NÊN CÓ DỮ LIỆU DỰ PHÒNG HOẶC IMPORT TỪ FILE DATA
  const researchPapers = [
    { 
      id: "deep-hybrid-ncf",
      title: "DEEP HYBRID NCF", 
      tags: ["AI", "DEEP LEARNING", "NCF"], 
      author: "HHTD",
      date: "Dec 2025",
      desc: "Hệ thống gợi ý lai kết hợp Neural Collaborative Filtering và Sequential Analysis.",
      abstract: "Nghiên cứu này đề xuất kiến trúc Deep Hybrid NCF, một đột phá trong việc tối ưu hóa hệ thống gợi ý bằng cách kết hợp khả năng học biểu diễn phi tuyến tính của Neural Collaborative Filtering với phân tích dữ liệu chuỗi thời gian (Sequential Analysis). Giải pháp này giải quyết triệt để vấn đề 'Cold Start' và xử lý hiệu quả các hành vi người dùng biến động trong thời gian thực.",
      methodology: "Triển khai kiến trúc Multi-layer Perceptron (MLP) tích hợp Matrix Factorization. Sử dụng cơ chế Attention để trọng số hóa các tương tác gần nhất của người dùng.",
      results: "Đạt mức cải thiện 12% chỉ số NDCG@10 và 15% chỉ số Hit Rate so với các mô hình state-of-the-art hiện nay trên tập dữ liệu benchmark MovieLens 1M.",
      pdfUrl: "/assets/pdfs/deep_hybrid_ncf.pdf",
      citation: 'HHTD. (2025). "Deep Hybrid NCF: A Neural Approach to Sequential Recommendation Systems." Journal of AI Research.'
    },
    { 
      id: "mining-massive-data",
      title: "MINING MASSIVE DATA", 
      tags: ["BIG DATA", "DISTRIBUTED COMPUTING"], 
      author: "HHTD",
      date: "Nov 2025",
      desc: "Thuật toán xử lý dữ liệu quy mô Petabyte và tối ưu hóa MapReduce.",
      abstract: "Tập trung vào việc giải quyết nút thắt cổ chai về băng thông trong các hệ thống tính toán phân tán quy mô Petabyte. Nghiên cứu giới thiệu cơ chế 'Smart-Shuffle' nhằm tối ưu hóa giai đoạn truyền tải dữ liệu giữa các Map và Reduce tasks, giúp giảm thiểu độ trễ mạng và tối đa hóa hiệu suất sử dụng tài nguyên phần cứng.",
      methodology: "Áp dụng kỹ thuật Approximate Computing (Tính toán gần đúng) kết hợp với thuật toán băm phân tán (Distributed Hashing) để giảm lượng dữ liệu trung gian.",
      results: "Giảm 25% tổng thời gian thực thi tác vụ (Job Completion Time) và tiết kiệm 40% băng thông truyền tải trong môi trường thử nghiệm cụm 100 nodes.",
      pdfUrl: "/assets/pdfs/massive_data.pdf",
      citation: 'HHTD. (2025). "Scalable MapReduce Optimization for Massive Data Mining Operations." IEEE Big Data Proceedings.'
    },
    { 
      id: "top-k-high-utility",
      title: "TOP-K HIGH-UTILITY", 
      tags: ["ALGORITHMS", "DATA MINING"], 
      author: "HHTD",
      date: "Jan 2026",
      desc: "Khai phá lợi nhuận tối ưu từ dữ liệu biến động cho Business Intelligence.",
      abstract: "Đề xuất thuật toán khai phá tập mục lợi ích cao (High-Utility Itemsets) dựa trên cấu trúc Top-K, cho phép doanh nghiệp xác định chính xác danh mục sản phẩm mang lại giá trị thặng dư lớn nhất mà không cần thiết lập ngưỡng lợi ích tối thiểu (threshold) một cách thủ công. Giải pháp hướng tới việc hỗ trợ ra quyết định tự động trong Business Intelligence.",
      methodology: "Xây dựng cấu trúc cây Utility-Link cải tiến để duyệt dữ liệu một lần duy nhất (Single-pass mining) và áp dụng chiến lược cắt tỉa không gian tìm kiếm dựa trên giới hạn trên của lợi ích.",
      results: "Tối ưu hóa bộ nhớ sử dụng lên đến 30% và tốc độ xử lý nhanh hơn 2 lần so với các thuật toán khai phá tập mục truyền thống trên các tập dữ liệu giao dịch thực tế.",
      pdfUrl: "/assets/pdfs/top_k_utility.pdf",
      citation: 'HHTD. (2026). "Efficient Top-K High-Utility Itemset Mining for Dynamic Business Environments."'
    }
];

  const paper = researchPapers.find(p => p.id === id);

  if (!paper) return (
    <div className="bg-[#020617] min-h-screen flex items-center justify-center text-white font-black italic uppercase tracking-widest">
      404 | Research Module Not Found
    </div>
  );

  return (
    <div className="bg-[#020617] min-h-screen text-slate-300 font-sans pb-20 relative">
      {/* Glow Effects */}
      <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-blue-600/5 rounded-full blur-[150px] pointer-events-none" />

      {/* Navbar */}
      <nav className="p-8 max-w-7xl mx-auto flex justify-between items-center relative z-10">
        <button 
          onClick={() => navigate(-1)}
          className="group flex items-center gap-2 text-[10px] font-black uppercase tracking-[0.3em] text-slate-500 hover:text-white transition-all cursor-pointer"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to Terminal
        </button>
        
        <a 
          href={paper.pdfUrl} 
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-2 px-6 py-3 bg-blue-600/10 border border-blue-500/30 text-blue-400 text-[10px] font-black uppercase tracking-widest rounded-xl hover:bg-blue-600 hover:text-white transition-all shadow-lg shadow-blue-900/10"
        >
          <Download size={14} /> View LaTeX PDF
        </a>
      </nav>

      <main className="max-w-7xl mx-auto px-6 mt-12 grid grid-cols-1 lg:grid-cols-12 gap-12 relative z-10">
        
        {/* CỘT TRÁI: ACADEMIC INFO */}
        <div className="lg:col-span-5 space-y-10">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
            <div className="flex gap-2 mb-6">
              {paper.tags.map(tag => (
                <span key={tag} className="text-[9px] font-black text-blue-400 uppercase tracking-widest bg-blue-500/5 border border-blue-500/20 px-3 py-1 rounded-md">
                  {tag}
                </span>
              ))}
            </div>
            <h1 className="text-5xl md:text-7xl font-black text-white uppercase italic leading-[0.9] tracking-tighter mb-8">
              {paper.title}
            </h1>
            
            <div className="flex gap-8 items-center text-[10px] font-bold text-slate-500 uppercase tracking-widest border-y border-white/5 py-6">
               <div className="flex items-center gap-2"><User size={14} className="text-blue-500"/> {paper.author}</div>
               <div className="flex items-center gap-2"><Calendar size={14} className="text-blue-500"/> {paper.date}</div>
            </div>
          </motion.div>

          {/* Abstract */}
          <section className="relative p-8 rounded-[2rem] bg-white/[0.02] border border-white/5 backdrop-blur-3xl overflow-hidden group">
            <div className="absolute top-0 right-0 p-6 opacity-5 group-hover:opacity-10 transition-opacity">
              <BookOpen size={100} />
            </div>
            <h3 className="text-sm font-black text-white uppercase tracking-[0.2em] mb-6 flex items-center gap-2">
              <span className="w-8 h-px bg-blue-500"></span> Abstract
            </h3>
            <p className="text-lg leading-relaxed text-slate-400 italic font-medium">
              "{paper.abstract}"
            </p>
          </section>

          {/* Methodology & Results */}
          <div className="grid grid-cols-1 gap-6">
            <div className="flex gap-6 items-start p-8 bg-blue-600/5 border border-blue-500/10 rounded-3xl hover:border-blue-500/30 transition-all">
              <Target className="text-blue-500 shrink-0 mt-1" size={24} />
              <div>
                <h4 className="text-[10px] font-black text-white uppercase tracking-widest mb-3">Methodology</h4>
                <p className="text-sm leading-relaxed text-slate-400">{paper.methodology}</p>
              </div>
            </div>
            <div className="flex gap-6 items-start p-8 bg-emerald-600/5 border border-emerald-500/10 rounded-3xl hover:border-emerald-500/30 transition-all">
              <Award className="text-emerald-500 shrink-0 mt-1" size={24} />
              <div>
                <h4 className="text-[10px] font-black text-white uppercase tracking-widest mb-3">Key Results</h4>
                <p className="text-sm leading-relaxed text-slate-400">{paper.results}</p>
              </div>
            </div>
          </div>

          {/* Citation Section (Mới - Tăng tính học thuật) */}
          <section className="p-6 bg-slate-900/50 border border-white/5 rounded-2xl border-dashed">
            <h4 className="text-[9px] font-black text-slate-500 uppercase tracking-widest mb-3 flex items-center gap-2">
              <Quote size={12} /> How to cite
            </h4>
            <p className="text-[11px] font-mono text-slate-500 leading-relaxed">
              {paper.citation}
            </p>
          </section>
        </div>

        {/* CỘT PHẢI: PDF VIEWER */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.98 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.2 }}
          className="lg:col-span-7 h-[600px] lg:h-[900px] rounded-[3rem] overflow-hidden border border-white/10 shadow-2xl bg-[#010413] relative group"
        >
          <iframe
            src={`${paper.pdfUrl}#view=FitH&toolbar=0&navpanes=0&scrollbar=0`}
            title={paper.title}
            width="100%"
            height="100%"
            className="border-none grayscale-[0.2] hover:grayscale-0 transition-all duration-700"
          />
          
          <div className="absolute top-6 right-6 flex gap-3">
            <div className="bg-black/80 backdrop-blur-xl px-4 py-2 rounded-xl border border-white/10 flex items-center gap-2 shadow-2xl">
              <div className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              <span className="text-[9px] font-black text-white uppercase tracking-widest">Live Preview</span>
            </div>
            <div className="bg-blue-600/90 backdrop-blur-xl px-4 py-2 rounded-xl border border-white/10 flex items-center gap-2 shadow-2xl">
              <FileText size={12} className="text-white" />
              <span className="text-[9px] font-black text-white uppercase tracking-widest">LaTeX PDF</span>
            </div>
          </div>
        </motion.div>
      </main>
    </div>
  );
};

export default ResearchDetailPage;