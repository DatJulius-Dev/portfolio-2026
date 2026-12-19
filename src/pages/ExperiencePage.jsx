import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Briefcase,
  GraduationCap,
  ArrowLeft,
  ArrowUpRight,
  CheckCircle2,
  Star,
  Target,
  Rocket,
  Layout,
  Building2,
  BarChart3,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import { BrandLogo } from '../components/BrandLogo';

const fullData = [
  {
    id: 1,
    projectId: 'ubnd-tan-tru',
    type: 'gov',
    role: 'Nhân viên Cơ quan Nhà nước',
    company: 'UBND xã Tân Trụ',
    location: 'Tân Trụ, Tây Ninh',
    period: 'Hiện tại',
    desc: 'Công tác tại Ủy ban nhân dân xã Tân Trụ; phụ trách hỗ trợ hành chính công, tổng hợp báo cáo văn bản (Word/Excel), hỗ trợ kỹ thuật IT và chuyển đổi số cấp cơ sở.',
    achievements: [
      'Hỗ trợ nghiệp vụ hành chính công và tổng hợp báo cáo chuyên đề chuẩn thể thức Nghị định 30.',
      'Cài đặt, bảo trì máy tính, mạng nội bộ, máy in và hỗ trợ vận hành phần mềm cho cán bộ cơ sở.',
      'Thúc đẩy ứng dụng CNTT và chuyển đổi số phục vụ người dân tại địa phương.',
    ],
    techs: ['Hành chính công', 'Chuyển đổi số', 'Word / Excel', 'IT Admin & Support'],
    color: '#0ea5e9',
  },
  {
    id: 2,
    projectId: 'avery-dennison-da',
    type: 'data',
    role: 'Data Analyst & Automation',
    company: 'Avery Dennison — Xưởng HFE',
    location: 'Nhà máy (Xưởng HFE)',
    period: '3 tháng',
    desc: 'Phân tích dữ liệu sản xuất tại xưởng HFE, thiết lập viết code & tool tự động hóa VBA Macro Excel và phát triển web tự động đánh báo cáo, kiểm tra trạng thái đơn hàng.',
    achievements: [
      'Thiết lập, viết code và xây dựng bộ tool tự động hóa VBA Macro Excel để làm sạch, chuẩn hóa và tổng hợp dữ liệu sản xuất hàng loạt.',
      'Phát triển ứng dụng Web tự động đánh báo cáo và kiểm tra trạng thái đơn hàng phục vụ vận hành trực tiếp tại xưởng HFE của nhà máy.',
      'Xây dựng báo cáo KPI trực quan giúp ban quản lý xưởng theo dõi tiến độ đơn hàng và cải tiến quy trình nhanh chóng.',
    ],
    techs: ['VBA Macro Excel', 'Web Auto-Report', 'Order Tracking', 'Python / SQL', 'KPI Reporting'],
    color: '#10b981',
  },
  {
    id: 3,
    projectId: 'isofh-bv-30-4',
    type: 'work',
    role: 'Business Analyst (1 tháng)',
    company: 'ISOFH — Bệnh viện 30/4 (Bộ Công An)',
    location: 'TP.HCM',
    period: '25/06/2026 – 25/07/2026',
    desc: 'Phân tích nghiệp vụ, chuẩn hóa quy trình tiếp đón – khám chữa bệnh và hỗ trợ triển khai hệ thống HIS/EMR tại Bệnh viện 30/4 (Bộ Công An).',
    achievements: [
      'Khảo sát nhanh luồng vận hành thực tế tại các khoa phòng và chuẩn hóa biểu mẫu nghiệp vụ đặc thù.',
      'Phối hợp đội ngũ Dev & QA xử lý các điểm nghẽn phát sinh, hỗ trợ kiểm thử nghiệm thu (UAT) và bàn giao.',
    ],
    techs: ['HIS / EMR', 'BPMN 2.0', 'SRS / BRD', 'Jira', 'UAT'],
    color: '#6366f1',
  },
  {
    id: 4,
    projectId: 'isofh-mat-viet-nga',
    type: 'work',
    role: 'Business Analyst (2 tháng)',
    company: 'ISOFH — Bệnh viện Quốc tế Mắt Việt Nga',
    location: 'TP.HCM',
    period: '25/04/2026 – 25/06/2026',
    desc: 'Phân tích nghiệp vụ chuyên khoa Nhãn khoa, thiết kế luồng khám – cận lâm sàng – phẫu thuật mắt và chuẩn hóa tài liệu đặc tả phần mềm.',
    achievements: [
      'Khảo sát và mô hình hóa quy trình chuyên sâu ngành Nhãn khoa (đo khúc xạ, chụp chiếu, chỉ định phẫu thuật và tái khám).',
      'Thiết kế Wireframe/Prototype trên Figma tối ưu thao tác cho bác sĩ và điều dưỡng chuyên khoa.',
    ],
    techs: ['Ophthalmology HIS', 'Figma', 'Draw.io', 'Jira', 'Confluence'],
    color: '#8b5cf6',
  },
  {
    id: 5,
    projectId: 'isofh-tu-du',
    type: 'work',
    role: 'Business Analyst (3 tháng)',
    company: 'ISOFH — Bệnh viện Từ Dũ',
    location: 'TP.HCM',
    period: '25/01/2026 – 25/04/2026',
    desc: 'Phân tích nghiệp vụ, thiết kế UX/UI và chuẩn hóa tài liệu hệ thống Quản lý Bệnh viện (HIS) & Bệnh án điện tử (EMR) Sản phụ khoa.',
    achievements: [
      'Chuẩn hóa quy trình tiếp nhận bệnh nhân và quản lý bệnh án điện tử (EMR) theo thông tư của Bộ Y tế.',
      'Áp dụng User-Centered Design giúp y bác sĩ giảm 30% thời gian nhập liệu thủ công tại khoa phòng.',
    ],
    techs: ['Figma', 'Draw.io', 'Jira', 'Confluence', 'BPMN 2.0'],
    color: '#3b82f6',
  },
  {
    id: 6,
    projectId: 'isofh-cho-ray',
    type: 'work',
    role: 'Business Analyst (6 tháng)',
    company: 'ISOFH — Bệnh viện Chợ Rẫy',
    location: 'TP.HCM',
    period: '25/07/2025 – 25/01/2026',
    desc: 'Đặc tả SRS, xây dựng giải pháp báo cáo quản trị thông minh (BI) và liên thông dữ liệu y tế chuẩn HL7/DICOM tại bệnh viện tuyến đầu.',
    achievements: [
      'Chủ trì xây dựng tài liệu đặc tả yêu cầu hệ thống (SRS) cho hệ thống báo cáo quản trị BI và liên thông dữ liệu liên khoa.',
      'Đảm bảo tích hợp mượt mà giữa các chuẩn dữ liệu y tế HL7 và DICOM phục vụ điều phối nguồn lực thời gian thực.',
    ],
    techs: ['SQL Server', 'C#', 'Figma', 'Jira', 'HL7 / DICOM'],
    color: '#06b6d4',
  },
  {
    id: 7,
    type: 'project',
    role: 'Co-Author & AI Researcher',
    company: 'Bayes-MedGraph & CarePlus Telehealth Studio',
    period: '2026 (Cao học KHMT — TDTU)',
    desc: 'Hai đồ án & bài báo nghiên cứu môn Phân tích Dữ liệu (GVHD: TS. Hồ Thị Linh) về AI chẩn đoán hội thoại hiệu chuẩn Bayes và phân tích 5.000 ca ChatDoctor.',
    achievements: [
      'Bayes-MedGraph đạt 73.58% Top-1, 89.31% Top-3 trên 159 ca OSCE, giảm 70.8% ECE và giảm 37.7% số lượt hỏi bệnh.',
      'CarePlus Telehealth Studio phân tích 5.000 ca ChatDoctor (OLS R² = 0.8502) và ma trận quyết định EMV/CARA đề xuất Hybrid Triage.',
      'Xây dựng ứng dụng demo tương tác trực quan bằng Python & Streamlit.',
    ],
    techs: ['Python', 'Dynamic Bayesian', 'Knowledge Graph', 'Streamlit', 'Decision Analysis'],
    color: '#a855f7',
  },
  {
    id: 8,
    type: 'project',
    role: 'Creator & Full-Stack AI Engineer',
    company: 'Sen AI Bot (Zalo & Telegram) & EduExam Pro',
    period: '2025 – 2026',
    desc: 'Phát triển hệ thống trợ lý AI đa nền tảng Sen AI Bot và nền tảng web kiểm tra chấm điểm tự động chống gian lận EduExam Pro.',
    achievements: [
      'Sen AI Bot: Kiến trúc Node.js Zalo Bridge + Python FastAPI Brain, định tuyến Gemini/Groq/GitHub Models, vận hành 24/7 trên Render + Cron-job + UptimeRobot.',
      'EduExam Pro: Web thi trực tuyến cho khối THPT (10–12), nhập đề từ Word/Excel/CSV, chấm điểm tự động và cảnh báo chống gian lận thời gian thực.',
    ],
    techs: ['FastAPI', 'Node.js', 'Render', 'UptimeRobot', 'Google Apps Script'],
    color: '#14b8a6',
  },
  {
    id: 9,
    type: 'project',
    role: 'BA & Backend Developer',
    company: 'RecoMart, BigData FakeJob & SOA Suite',
    period: '2025',
    desc: 'Hệ thống gợi ý lai Deep Hybrid NCF, phát hiện tin tuyển dụng giả mạo (Big Data) và kiến trúc hướng dịch vụ (SOA).',
    achievements: [
      'Xây dựng hệ gợi ý lai RecoMart (FastAPI + Flutter + Docker) kết hợp Neural Collaborative Filtering.',
      'Triển khai pipeline phát hiện tin tuyển dụng giả mạo (BigData_FakeJob) và hệ thống API chuẩn SOA bằng Python.',
    ],
    techs: ['FastAPI', 'Docker', 'Big Data / ML', 'SOA', 'Flutter'],
    color: '#ec4899',
  },
  {
    id: 10,
    type: 'project',
    role: 'Team Leader & PM / BA',
    company: 'Google Maps Android App & Dental Clinic (RHM)',
    period: '2024',
    desc: 'Ứng dụng bản đồ định vị dẫn đường Android và quản lý dự án hệ thống đặt vé xem phim / quản lý phòng khám Răng Hàm Mặt.',
    achievements: [
      'Dẫn dắt nhóm phát triển ứng dụng bản đồ Android (Google Maps API) và chuẩn hóa luồng nghiệp vụ phòng khám RHM (TSQL).',
    ],
    techs: ['Android SDK', 'Google Maps API', 'TSQL', 'Project Management'],
    color: '#f59e0b',
  },
  {
    id: 11,
    type: 'edu',
    role: 'Software Engineering & Master CS',
    company: 'Đại học Tôn Đức Thắng (TDTU)',
    location: 'Quận 7, TP.HCM',
    period: '2023 – Hiện tại',
    desc: 'Đào tạo Kỹ thuật Phần mềm và nghiên cứu chuyên sâu chương trình Cao học Khoa học Máy tính.',
    achievements: [
      'Top 100 Finalist — Web3 Hackfest 2025 (Dự án MetaHeritage).',
      'Sinh viên 5 Tốt các năm học 2023, 2024; Nghiên cứu khoa học cấp Khoa về Chatbot Tư vấn Thuế.',
      'Hoàn thành 6 bài báo/đồ án nghiên cứu (PGM Bayes Nhân quả, Bayes-MedGraph, ChatDoctor, WaferMap Data Mining, Computer Vision) về AI Y tế, Hệ gợi ý lai và Khai phá dữ liệu lớn.',
    ],
    techs: ['Software Architecture', 'Data Analysis', 'AI Research', 'Agile/Scrum'],
    color: '#dc2626',
  },
];

const ExperiencePage = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const getIcon = (type) => {
    switch (type) {
      case 'gov':
        return <Building2 size={24} />;
      case 'data':
        return <BarChart3 size={24} />;
      case 'work':
        return <Briefcase size={24} />;
      case 'edu':
        return <GraduationCap size={24} />;
      case 'project':
        return <Rocket size={24} />;
      default:
        return <Layout size={24} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#030816] text-slate-200 font-sans selection:bg-indigo-500/30 relative">
      {/* Lightweight Radial Gradient Decor */}
      <div
        className="fixed inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(640px circle at 15% 15%, rgba(59,130,246,0.14), transparent 70%), radial-gradient(640px circle at 85% 80%, rgba(99,102,241,0.12), transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6 py-12 md:py-16">
        {/* Header Navigation with Clickable BrandLogo */}
        <nav className="mb-14 flex items-center justify-between gap-4">
          <BrandLogo />
          <Link
            to="/"
            className="group inline-flex items-center gap-2.5 px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:border-blue-500/50 transition-all"
          >
            <ArrowLeft
              size={16}
              className="group-hover:-translate-x-1 transition-transform"
            />
            <span className="font-extrabold uppercase tracking-[0.16em] text-[11px]">
              Trang chủ
            </span>
          </Link>
        </nav>

        {/* Page Title */}
        <header className="mb-24 md:mb-28">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="flex flex-col gap-4"
          >
            <div className="flex items-center gap-4 mb-2">
              <span className="w-12 h-[2px] bg-blue-600" />
              <span className="text-blue-400 font-extrabold text-xs uppercase tracking-[0.35em]">
                Portfolio Chronology
              </span>
            </div>
            <h1 className="text-5xl md:text-8xl font-black tracking-tight text-white italic leading-[0.95]">
              MASTER <br />
              <span className="inline-block pr-4 text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-indigo-400 to-cyan-400">
                HISTORY
              </span>
            </h1>
            <p className="max-w-2xl text-slate-400 text-base md:text-lg leading-relaxed mt-6 font-medium border-l-4 border-blue-600 pl-6">
              Toàn bộ hành trình công tác của{' '}
              <span className="text-white font-bold">Huỳnh Hoàng Tiến Đạt</span>{' '}
              — từ UBND xã Tân Trụ, Data Analyst &amp; VBA/Web Automation tại xưởng HFE Avery Dennison đến 12 tháng Business Analyst (25/07/2025 – 25/07/2026) qua 4 bệnh viện lớn cùng ISOFH.
            </p>
          </motion.div>
        </header>

        {/* Timeline Content */}
        <div className="space-y-20 md:space-y-24">
          {fullData.map((item, index) => (
            <motion.section
              key={item.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.45, ease: 'easeOut' }}
              className="grid md:grid-cols-2 gap-10 md:gap-14 items-start relative"
            >
              <div className="absolute -left-20 top-0 text-[8rem] font-black text-white/[0.02] pointer-events-none hidden lg:block font-mono">
                {String(index + 1).padStart(2, '0')}
              </div>

              {/* Left Column */}
              <div className="md:sticky md:top-24 z-10">
                <div className="flex items-center gap-4 mb-5">
                  <div
                    className="w-13 h-13 p-3.5 shrink-0 rounded-2xl flex items-center justify-center text-white shadow-xl"
                    style={{ backgroundColor: item.color }}
                  >
                    {getIcon(item.type)}
                  </div>
                  <div>
                    <span className="text-cyan-300 font-mono font-bold uppercase tracking-[0.14em] text-[11px]">
                      {item.period}
                    </span>
                    <h2 className="text-2xl md:text-3xl font-black text-white tracking-tight leading-snug mt-0.5">
                      {item.company}
                    </h2>
                  </div>
                </div>

                <p className="text-base text-slate-300 font-medium leading-relaxed mb-5 italic">
                  "{item.desc}"
                </p>

                <div className="flex flex-wrap gap-2">
                  {item.techs.map((tech) => (
                    <span
                      key={tech}
                      className="px-3 py-1.5 bg-white/5 border border-white/10 rounded-xl text-[11px] font-bold text-slate-300 tracking-wide"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {/* Right Column */}
              <div className="relative bg-slate-900/60 border border-white/10 p-7 md:p-10 rounded-[2rem] shadow-2xl hover:border-blue-500/30 transition-colors">
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center gap-2.5 text-blue-400 font-extrabold uppercase tracking-[0.22em] text-[10px]">
                    <Target size={15} />
                    <span>Kết quả &amp; Vai trò</span>
                  </div>
                  <Star size={17} className="text-yellow-500/60" />
                </div>

                <ul className="space-y-4">
                  {item.achievements.map((ach, i) => (
                    <li key={i} className="flex gap-3.5">
                      <div className="mt-1 shrink-0 w-5 h-5 rounded-full bg-blue-600/15 border border-blue-500/25 flex items-center justify-center">
                        <CheckCircle2 size={13} className="text-blue-400" />
                      </div>
                      <span className="text-slate-300 text-sm md:text-base leading-relaxed font-medium">
                        {ach}
                      </span>
                    </li>
                  ))}
                </ul>

                <div className="mt-8 pt-5 border-t border-white/10 flex flex-wrap justify-between items-center gap-4">
                  <div className="px-3.5 py-1.5 bg-white/5 rounded-full border border-white/10">
                    <span className="text-[11px] font-extrabold text-blue-300 uppercase tracking-wider">
                      {item.role}
                    </span>
                  </div>
                  {item.projectId && (
                    <Link
                      to={`/project/${item.projectId}`}
                      className="inline-flex items-center gap-2 px-4 py-2 bg-blue-600/20 hover:bg-blue-600 text-blue-300 hover:text-white text-xs font-bold rounded-xl border border-blue-500/30 transition-all"
                    >
                      Xem chi tiết <ArrowUpRight size={15} />
                    </Link>
                  )}
                </div>
              </div>
            </motion.section>
          ))}
        </div>

        {/* Footer Label */}
        <div className="mt-28 text-center">
          <p className="text-slate-500 font-mono text-xs uppercase tracking-[0.35em]">
            End of History — © 2026 Huỳnh Hoàng Tiến Đạt
          </p>
        </div>
      </div>
    </div>
  );
};

export default ExperiencePage;