import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Briefcase, GraduationCap, ArrowLeft, 
  ExternalLink, CheckCircle2, Star, Target, Code2, Rocket, Layout, Globe, Smartphone 
} from 'lucide-react';
import { Link } from 'react-router-dom';

const fullData = [
  {
    id: 1,
    type: 'work',
    role: "Business Analyst",
    company: "ISOFH",
    location: "Hà Nội, Việt Nam",
    period: "2023 - Present",
    desc: "Chịu trách nhiệm phân tích luồng nghiệp vụ cho các giải pháp y tế số (HIS, EMR). Tối ưu hóa trải nghiệm người dùng và quy trình quản trị bệnh viện.",
    achievements: [
      "Khảo sát và viết tài liệu SRS/BRD cho dự án quản lý bệnh viện thông minh.",
      "Thiết kế Prototype/Wireframe cho các module quản lý xét nghiệm và chẩn đoán hình ảnh.",
      "Phối hợp với đội ngũ Dev và QA để đảm bảo sản phẩm đúng yêu cầu khách hàng.",
      "Quản lý backlog và ưu tiên tính năng dựa trên giá trị kinh doanh."
    ],
    techs: ["BPMN 2.0", "Jira", "Figma", "SQL Server", "UML"],
    color: "#6366f1"
  },
  {
    id: 2,
    type: 'project',
    role: "BA & Back-End Developer",
    company: "Beauty Service Platform (Microservices)",
    period: "01/2025 - 05/2025",
    desc: "Xây dựng hệ thống quản lý dịch vụ làm đẹp dựa trên kiến trúc Microservices hiện đại.",
    achievements: [
      "Xây dựng Auth-Service và Account-Service bằng FastAPI.",
      "Triển khai bảo mật JWT và hệ thống quản lý tài khoản qua RESTful APIs.",
      "Thiết kế kiến trúc hệ thống đảm bảo tính mở rộng cao (Scalability)."
    ],
    techs: ["FastAPI", "Docker", "Microservices", "JWT"],
    color: "#ec4899"
  },
  {
    id: 3,
    type: 'project',
    role: "Front-End & Back-End Developer",
    company: "Electronics E-commerce (Flutter)",
    period: "01/2025 - 05/2025",
    desc: "Phát triển ứng dụng thương mại điện tử đa nền tảng cho thiết bị điện tử.",
    achievements: [
      "Phát triển ứng dụng mobile bán Laptop bằng Flutter.",
      "Xử lý UI/UX, tích hợp API và logic Backend.",
      "Deploy và kiểm thử thực tế trên thiết bị Realme."
    ],
    techs: ["Flutter", "Dart", "Firebase", "Mobile Deployment"],
    color: "#3b82f6"
  },
  {
    id: 4,
    type: 'project',
    role: "Team Leader & Lead Developer",
    company: "Google Maps-Like Android App",
    period: "09/2024 - 10/2024",
    desc: "Ứng dụng bản đồ với tính năng định vị và dẫn đường thông minh.",
    achievements: [
      "Dẫn dắt team triển khai các tính năng dựa trên vị trí (Location-based).",
      "Tối ưu hóa hiệu suất xử lý bản đồ trên Android.",
      "Thiết kế hệ thống tìm kiếm địa điểm hiệu quả."
    ],
    techs: ["Android SDK", "Google Maps API", "Java/Kotlin"],
    color: "#10b981"
  },
  {
    id: 5,
    type: 'project',
    role: "Team Leader",
    company: "Algorithm Design: Top-K High-Utility",
    period: "08/2024 - 12/2024",
    desc: "Nghiên cứu và triển khai thuật toán khai phá dữ liệu từ Uncertain Databases.",
    achievements: [
      "Dẫn dắt nhóm nghiên cứu thuật toán tương tác (Interactive Algorithm).",
      "Phát triển phương pháp tìm kiếm tập mục hữu dụng cao (High-utility itemsets).",
      "Tối ưu hóa tốc độ xử lý dữ liệu quy mô lớn."
    ],
    techs: ["Data Mining", "Algorithms", "Python", "Research"],
    color: "#f59e0b"
  },
  {
    id: 6,
    type: 'project',
    role: "PM & Team Leader",
    company: "Movie Ticket Booking System",
    period: "02/2024 - 05/2024",
    desc: "Hệ thống đặt vé xem phim trực tuyến hiện đại.",
    achievements: [
      "Quản lý tiến độ dự án, phân chia Task và đảm bảo vận hành mượt mà.",
      "Giám sát thiết kế UI/UX và cải thiện tính năng đặt vé.",
      "Xây dựng luồng thanh toán và quản lý ghế ngồi thời gian thực."
    ],
    techs: ["Project Management", "UI/UX", "Web Development"],
    color: "#ef4444"
  },
  {
    id: 7,
    type: 'project',
    role: "Business Analyst (BA)",
    company: "Dental Clinic Management (RHM)",
    period: "02/2024 - 05/2024",
    desc: "Phần mềm quản lý phòng khám nha khoa chuyên nghiệp.",
    achievements: [
      "Là cầu nối giữa team Dev và Stakeholders.",
      "Thu thập, phân tích yêu cầu để khớp với nhu cầu kinh doanh.",
      "Thiết kế Workflow tối ưu hóa trải nghiệm bệnh nhân."
    ],
    techs: ["Requirement Analysis", "Workflow Design", "Documentation"],
    color: "#06b6d4"
  },
  {
    id: 8,
    type: 'edu',
    role: "Software Engineering student",
    company: "TDTU (Ton Duc Thang University)",
    location: "Quận 7, TP. HCM",
    period: "2023 - Present",
    desc: "Chương trình Kỹ thuật Phần mềm với định hướng chuyên sâu về quy trình và kiến trúc.",
    achievements: [
      "Top 100 Finalist - Web3 Hackfest 2025 (MetaHeritage Project).",
      "Thành thạo quy trình Agile/Scrum trong phát triển dự án nhóm.",
      "Nền tảng vững chắc về cấu trúc dữ liệu và giải thuật."
    ],
    techs: ["Software Architecture", "Agile", "System Thinking"],
    color: "#dc2626"
  }
];

const ExperiencePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getIcon = (type) => {
    switch(type) {
      case 'work': return <Briefcase size={28} />;
      case 'edu': return <GraduationCap size={28} />;
      case 'project': return <Rocket size={28} />;
      default: return <Layout size={28} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#020617] text-slate-200 font-sans selection:bg-indigo-500/30">
      {/* Background Decor */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-blue-600/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-indigo-600/10 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-20">
        
        {/* Header Navigation */}
        <nav className="mb-20">
          <Link to="/" className="group inline-flex items-center gap-2 text-slate-400 hover:text-white transition-all">
            <div className="p-2 rounded-full bg-white/5 border border-white/10 group-hover:border-blue-500/50 transition-colors">
              <ArrowLeft size={20} className="group-hover:-translate-x-1 transition-transform" />
            </div>
            <span className="font-black uppercase tracking-[0.2em] text-[10px]">Back to Ecosystem</span>
          </Link>
        </nav>

        {/* Page Title */}
        <header className="mb-40">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-4 mb-4">
              <span className="w-12 h-[2px] bg-blue-600"></span>
              <span className="text-blue-500 font-black text-xs uppercase tracking-[0.4em]">Portfolio Chronology</span>
            </div>
            <h1 className="text-7xl md:text-9xl font-black tracking-tighter text-white italic leading-[0.8]">
              MASTER <br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-purple-400">
                HISTORY
              </span>
            </h1>
            <p className="max-w-2xl text-slate-400 text-lg leading-relaxed mt-10 font-medium border-l-4 border-blue-600 pl-8">
              Tổng hợp các cột mốc nghề nghiệp, đồ án kỹ thuật và hành trình nghiên cứu thuật toán từ 2023 đến nay. Bản quyền thuộc về <span className="text-white font-bold">Huỳnh Hoàng Tiến Đạt</span>.
            </p>
          </motion.div>
        </header>

        {/* Timeline Content */}
        <div className="space-y-48">
          {fullData.map((item, index) => (
            <motion.section 
              key={item.id}
              initial={{ opacity: 0, y: 100 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, ease: "easeOut" }}
              className="grid md:grid-cols-2 gap-16 items-start relative"
            >
              {/* Index Number Background */}
              <div className="absolute -left-20 top-0 text-[12rem] font-black text-white/[0.02] pointer-events-none hidden lg:block">
                0{index + 1}
              </div>

              {/* Left Column: Context */}
              <div className="sticky top-32 z-10">
                <div className="flex items-center gap-5 mb-8">
                  <motion.div 
                    whileHover={{ rotate: 15, scale: 1.1 }}
                    className="w-16 h-16 rounded-2xl flex items-center justify-center text-white shadow-2xl" 
                    style={{ backgroundColor: item.color }}>
                    {getIcon(item.type)}
                  </motion.div>
                  <div>
                    <span className="text-slate-500 font-black uppercase tracking-[0.2em] text-[10px]">
                      {item.period}
                    </span>
                    <h2 className="text-4xl font-black text-white uppercase tracking-tighter leading-none mt-1">
                      {item.company}
                    </h2>
                  </div>
                </div>
                
                <p className="text-xl text-slate-300 font-semibold leading-relaxed mb-8 italic">
                  "{item.desc}"
                </p>

                <div className="flex flex-wrap gap-2">
                  {item.techs.map(tech => (
                    <span key={tech} className="px-4 py-2 bg-white/5 border border-white/10 rounded-xl text-[10px] font-black text-slate-400 uppercase tracking-widest hover:border-blue-500/50 hover:text-blue-400 transition-all cursor-default">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column: Achievements Card */}
              <div className="relative group">
                {/* Glow Effect */}
                <div className="absolute -inset-4 bg-gradient-to-br from-blue-600/10 to-transparent rounded-[3rem] blur-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                
                <div className="relative bg-slate-900/40 border border-white/10 p-10 md:p-14 rounded-[3rem] backdrop-blur-xl shadow-2xl group-hover:border-blue-500/30 transition-all duration-500">
                  <div className="flex items-center justify-between mb-12">
                    <div className="flex items-center gap-3 text-blue-400 font-black uppercase tracking-[0.3em] text-[10px]">
                      <Target size={18} />
                      <span>Deliverables & Roles</span>
                    </div>
                    <Star size={20} className="text-yellow-500/50 group-hover:text-yellow-500 transition-colors" />
                  </div>

                  <ul className="space-y-8">
                    {item.achievements.map((ach, i) => (
                      <li key={i} className="flex gap-6 group/item">
                        <div className="mt-1 shrink-0 w-6 h-6 rounded-full bg-blue-600/10 border border-blue-600/20 flex items-center justify-center group-hover/item:scale-110 transition-transform">
                          <CheckCircle2 size={14} className="text-blue-500" />
                        </div>
                        <span className="text-slate-300 leading-relaxed font-medium group-hover/item:text-white transition-colors">
                          {ach}
                        </span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-16 pt-10 border-t border-white/5 flex justify-between items-center">
                    <div className="px-4 py-2 bg-white/5 rounded-full border border-white/10">
                      <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest italic">{item.role}</span>
                    </div>
                    <motion.button 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      className="p-4 bg-white/5 rounded-2xl hover:bg-blue-600 transition-all text-white border border-white/10"
                    >
                      <ExternalLink size={20} />
                    </motion.button>
                  </div>
                </div>
              </div>
            </motion.section>
          ))}
        </div>
        
        {/* Final Footer Label */}
        <div className="mt-40 text-center">
           <p className="text-slate-600 font-mono text-xs uppercase tracking-[0.5em]">
             End of History — © 2026 Huynh Hoang Tien Dat
           </p>
        </div>
      </div>
    </div>
  );
};

export default ExperiencePage;