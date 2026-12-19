import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, Clock, MapPin, Layers, Zap, ExternalLink, Image as ImageIcon } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const ProjectDetailPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const experiences = [
    { 
      id: "isofh-tu-du", 
      company: "ISOFH", 
      role: "Business Analyst", 
      period: "2026 - Present", 
      location: "Bệnh viện Từ Dũ", 
      // NÂNG CẤP DESCRIPTION
      longDesc: "Đảm nhiệm vai trò then chốt trong việc tái cấu trúc và tối ưu hóa hệ thống Quản lý Bệnh viện (HIS) tại Bệnh viện Từ Dũ. Tôi tập trung vào việc chuẩn hóa quy trình tiếp nhận bệnh nhân và quản lý bệnh án điện tử (EMR) theo thông tư Bộ Y tế. Bằng cách áp dụng tư duy thiết kế lấy người dùng làm trung tâm (User-Centered Design), tôi đã trực tiếp khảo sát và giải quyết các điểm nghẽn trong vận hành tại khoa phòng, từ đó thiết kế các giao diện nghiệp vụ trực quan giúp y bác sĩ giảm 30% thời gian nhập liệu thủ công và tăng tính chính xác trong công tác quản lý dữ liệu lâm sàng.", 
      techs: ["Figma", "Jira", "Confluence", "BPMN 2.0"],
      images: [
        "https://tudu.com.vn/data/image/2025/11-2025/KHU%20H-B-A-%20hoang%20hon-01.jpg",
        "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?q=80&w=2000",
        "https://images.unsplash.com/photo-1504813184591-01572f98c85f?q=80&w=2000",
        "https://images.unsplash.com/photo-1516549655169-df83a0774514?q=80&w=2000",
        "https://images.unsplash.com/photo-1551076805-e1869033e561?q=80&w=2000"
      ]
    },
    { 
      id: "isofh-cho-ray", 
      company: "ISOFH", 
      role: "Business Analyst", 
      period: "2025 - 2026", 
      location: "Bệnh viện Chợ Rẫy", 
      // NÂNG CẤP DESCRIPTION
      longDesc: "Phụ trách triển khai hệ thống báo cáo quản trị thông minh (BI) và giải pháp liên thông dữ liệu liên khoa tại Bệnh viện Chợ Rẫy – một trong những bệnh viện tuyến đầu có lưu lượng dữ liệu khổng lồ. Tôi đã chủ trì việc xây dựng các tài liệu đặc tả yêu cầu hệ thống (SRS) phức tạp, đảm bảo tính tích hợp mượt mà giữa các chuẩn dữ liệu y tế HL7 và DICOM. Giải pháp này không chỉ giúp Ban Giám đốc có cái nhìn tổng quan thời gian thực về hiệu suất hoạt động mà còn hỗ trợ việc ra quyết định điều phối nguồn lực y tế một cách khoa học và chính xác hơn dựa trên nền tảng Big Data.", 
      techs: ["SQL Server", "C#", "Figma", "Data Modeling"],
      images: [
        "https://benhandientu.moh.gov.vn/storage/uploads/2025/09/choray-1757919187.png",
        "https://www.bowtie.com.vn/blog/wp-content/uploads/2023/01/benh-vien-cho-ray.png",
        "https://cly.1cdn.vn/2023/02/24/cdn-congly-vn_vi-sao-benh-vien-cho-ray-phai-chuyen-benh-nhan-den-co-so-khac-hinh-anh0857794976.jpg",
        "https://images.unsplash.com/photo-1579684385127-1ef15d508118?q=80&w=2000",
        "https://images.unsplash.com/photo-1512678080530-7760d81faba6?q=80&w=2000"
      ]
    },
    { 
      id: "tdtu-dev", 
      company: "TDTU Project", 
      role: "Lead Full-stack Developer", 
      period: "2025 - Present", 
      location: "Đại học Tôn Đức Thắng", 
      // NÂNG CẤP DESCRIPTION
      longDesc: "Dẫn dắt đội ngũ kỹ thuật phát triển hệ sinh thái AI dành cho nghiên cứu học thuật, trọng tâm là hệ thống gợi ý lai (Hybrid Recommendation System). Tôi chịu trách nhiệm thiết kế toàn bộ kiến trúc hệ thống dựa trên Microservices, sử dụng FastAPI để tối ưu hóa tốc độ xử lý backend và Flutter cho trải nghiệm mobile đồng nhất. Dự án áp dụng các mô hình Neural Collaborative Filtering (NCF) tiên tiến để xử lý hành vi người dùng, đồng thời triển khai quy trình CI/CD chuyên nghiệp trên Docker, giúp hệ thống luôn sẵn sàng vận hành với tính ổn định cao và khả năng mở rộng linh hoạt cho quy mô hàng ngàn người dùng.", 
      techs: ["FastAPI", "Flutter", "Python", "Docker", "CI/CD"],
      images: [
        "https://tdtu.edu.vn/sites/www/files/articles/2020/Apr/%C4%90CSVN-TOP200/06.jpg",
        "https://www.tdtu.edu.vn/sites/www/files/Home/layout/about-us/right-gioithieu.jpg",
        "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?q=80&w=2000",
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?q=80&w=2000",
        "https://images.unsplash.com/photo-1552664730-d307ca884978?q=80&w=2000"
      ]
    }
  ];

  const project = experiences.find(p => p.id === id);

  useEffect(() => {
    if (!project) return;
    const timer = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % project.images.length);
    }, 4500); 
    return () => clearInterval(timer);
  }, [project]);

  if (!project) return <div className="text-white p-20 font-black text-center">404 - ACCESS DENIED</div>;

  return (
    <div className="bg-[#020617] min-h-screen text-slate-300 pb-20 relative overflow-hidden font-sans">
      {/* Background Decor */}
      <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-emerald-600/5 rounded-full blur-[120px] pointer-events-none" />

      <nav className="p-8 relative z-10">
        <motion.button whileHover={{ x: -5 }} onClick={() => navigate(-1)} className="text-blue-400 flex items-center gap-2 font-black uppercase text-[10px] tracking-[0.4em] cursor-pointer hover:text-white transition-all">
          <ArrowLeft size={16}/> Back to journey
        </motion.button>
      </nav>

      <main className="max-w-6xl mx-auto px-6 relative z-10">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-12">
          <h1 className="text-5xl md:text-8xl font-black text-white uppercase italic tracking-tighter leading-none mb-6">
            {project.role}
          </h1>
          <div className="flex flex-wrap gap-8 items-center text-[11px] font-black text-slate-500 uppercase tracking-[0.2em]">
             <span className="flex items-center gap-2 text-blue-500 bg-blue-500/5 px-4 py-2 rounded-full border border-blue-500/20 shadow-[0_0_15px_rgba(59,130,246,0.2)]">
               <Clock size={14}/> {project.period}
             </span>
             <span className="flex items-center gap-2">
               <MapPin size={14}/> {project.location}
             </span>
             <span className="text-indigo-400 italic"># {project.company}</span>
          </div>
        </motion.div>

        {/* IMAGE CAROUSEL (FLASHCARD) */}
        <div className="relative h-[450px] md:h-[600px] w-full mb-16 rounded-[2.5rem] overflow-hidden border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] group">
          <AnimatePresence mode='wait'>
            <motion.img
              key={currentImageIndex}
              src={project.images[currentImageIndex]}
              initial={{ opacity: 0, scale: 1.1 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              transition={{ duration: 1.2, ease: [0.4, 0, 0.2, 1] }}
              className="absolute inset-0 w-full h-full object-cover"
            />
          </AnimatePresence>
          <div className="absolute inset-0 bg-gradient-to-t from-[#020617] via-transparent to-transparent z-10 opacity-70" />

          {/* Indicators */}
          <div className="absolute bottom-10 right-10 z-20 flex gap-3">
            {project.images.map((_, idx) => (
              <div key={idx} className={`h-1 transition-all duration-700 rounded-full ${idx === currentImageIndex ? 'w-10 bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]' : 'w-2 bg-white/20'}`} />
            ))}
          </div>

          <div className="absolute bottom-10 left-10 z-20">
            <div className="flex items-center gap-3 bg-white/5 backdrop-blur-xl px-5 py-3 rounded-2xl border border-white/10 shadow-2xl">
              <ImageIcon size={18} className="text-blue-400" />
              <span className="text-[10px] font-black uppercase tracking-[0.2em] text-white">Visual Showcase {currentImageIndex + 1} / 5</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-16">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.4, duration: 0.8 }} className="lg:col-span-2 space-y-12">
            <div className="p-12 bg-white/[0.02] border border-white/5 rounded-[3rem] backdrop-blur-3xl relative overflow-hidden group">
               <div className="absolute -top-10 -right-10 p-8 opacity-5 group-hover:opacity-10 transition-opacity"><Zap size={200} /></div>
               <h3 className="text-2xl font-black text-white uppercase mb-8 flex items-center gap-4">
                 <span className="w-12 h-px bg-blue-500"></span>
                 <Layers className="text-blue-500"/> Đặc tả giải pháp chuyên sâu
               </h3>
               <p className="text-xl leading-relaxed text-slate-400 font-medium italic border-l-4 border-blue-500/20 pl-8 py-2">
                 {project.longDesc}
               </p>
               
               <div className="mt-16 pt-10 border-t border-white/5 grid grid-cols-2 md:grid-cols-3 gap-10">
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-blue-500 tracking-[0.2em] mb-3">Phân loại</h4>
                    <p className="text-white font-black uppercase text-sm tracking-tight">Enterprise Solution</p>
                  </div>
                  <div>
                    <h4 className="text-[10px] font-black uppercase text-blue-500 tracking-[0.2em] mb-3">Vai trò</h4>
                    <p className="text-white font-black uppercase text-sm tracking-tight">Key Strategist</p>
                  </div>
                  <div className="hidden md:block">
                    <h4 className="text-[10px] font-black uppercase text-blue-500 tracking-[0.2em] mb-3">Tiêu chuẩn</h4>
                    <p className="text-white font-black uppercase text-sm tracking-tight">International HIS/HL7</p>
                  </div>
               </div>
            </div>
          </motion.div>

          <motion.aside initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.6, duration: 0.8 }} className="space-y-8">
            <div className="p-10 bg-gradient-to-br from-white/5 to-transparent border border-white/10 rounded-[3rem] backdrop-blur-xl">
              <h3 className="text-[10px] font-black uppercase text-white tracking-[0.3em] mb-10 flex items-center justify-between">Technical Stack <Zap size={14} className="text-yellow-500" /></h3>
              <div className="grid grid-cols-1 gap-4">
                {project.techs.map((t, i) => (
                  <motion.div key={t} whileHover={{ scale: 1.05, x: 10 }} className="flex items-center justify-between px-6 py-4 bg-white/5 border border-white/5 rounded-2xl hover:border-blue-500/50 transition-all group">
                    <span className="text-xs font-black text-slate-400 group-hover:text-white transition-colors uppercase tracking-widest">{t}</span>
                    <div className="w-2 h-2 rounded-full bg-blue-500 shadow-[0_0_15px_rgba(59,130,246,0.6)]" />
                  </motion.div>
                ))}
              </div>
            </div>
            
            <motion.button whileHover={{ scale: 1.03, shadow: "0 0 30px rgba(37, 99, 235, 0.3)" }} whileTap={{ scale: 0.98 }} className="w-full py-6 bg-blue-600 hover:bg-blue-500 text-white rounded-[2rem] font-black uppercase text-[11px] tracking-[0.4em] transition-all flex items-center justify-center gap-4 cursor-pointer">
              Full Documentation <ExternalLink size={16} />
            </motion.button>
          </motion.aside>
        </div>
      </main>
    </div>
  );
};

export default ProjectDetailPage;