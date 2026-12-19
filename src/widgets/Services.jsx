import React from 'react';
import { motion } from 'framer-motion';
import {
  FileSpreadsheet,
  BrainCircuit,
  Bot,
  ServerCog,
  Sparkles,
} from 'lucide-react';

const SERVICES = [
  {
    title: 'Business Analysis & Chuyển đổi số',
    desc: 'Phân tích quy trình nghiệp vụ (BPMN 2.0, SRS/BRD), thiết kế UI/UX trên Figma cho hệ thống HIS/EMR và chuyển đổi số hành chính công cấp cơ sở.',
    icon: <FileSpreadsheet size={24} />,
    accent: '#3b82f6',
    tags: ['HIS / EMR', 'SRS & BPMN', 'Hành chính công'],
  },
  {
    title: 'Data Analysis & AI Nghiên cứu',
    desc: 'Xử lý dữ liệu lớn, kiểm định thống kê, mô hình hồi quy/quyết định (EMV/CARA) và phát triển hệ thống AI y tế hiệu chuẩn Bayes + Knowledge Graph.',
    icon: <BrainCircuit size={24} />,
    accent: '#8b5cf6',
    tags: ['Python / SQL', 'Bayesian AI', 'KPI Dashboard'],
  },
  {
    title: 'Web, Mobile & Trợ lý AI Tự động',
    desc: 'Xây dựng nền tảng web thi trực tuyến chống gian lận (EduExam Pro), ứng dụng Flutter/React và chatbot AI đa nền tảng trên Zalo & Telegram (Sen AI).',
    icon: <Bot size={24} />,
    accent: '#10b981',
    tags: ['React / Flutter', 'FastAPI', 'Zalo & Telegram'],
  },
  {
    title: 'Quản trị IT, Văn phòng & Vận hành Cloud',
    desc: 'Thành thạo Word chuẩn Nghị định 30, Excel báo cáo, quản trị hệ thống, cài đặt/bảo trì máy tính cơ quan và vận hành dịch vụ 24/7 trên Render, Cron-job, UptimeRobot.',
    icon: <ServerCog size={24} />,
    accent: '#f59e0b',
    tags: ['Render & Cron-job', 'UptimeRobot', 'IT Support & Admin'],
  },
];

export const Services = ({ sectionRef }) => (
  <section
    ref={sectionRef}
    className="relative z-10 py-28 px-6 max-w-7xl mx-auto"
  >
    <div className="mb-14">
      <div className="flex items-center gap-3 text-cyan-400 font-extrabold uppercase tracking-[0.35em] text-[10px] mb-4">
        <div className="h-px w-10 bg-gradient-to-r from-cyan-400 to-transparent" />
        <Sparkles size={14} />
        <span>Core Capabilities</span>
      </div>
      <h2 className="text-4xl md:text-6xl font-black text-white italic tracking-tight uppercase leading-tight">
        Tôi có thể{' '}
        <span className="inline-block pr-3 text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-blue-400 to-emerald-400">
          làm gì?
        </span>
      </h2>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
      {SERVICES.map((item, idx) => (
        <motion.div
          key={item.title}
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: idx * 0.08 }}
          whileHover={{ y: -6 }}
          className="group relative rounded-[2rem] p-[1px] bg-gradient-to-b from-white/15 via-white/5 to-transparent"
        >
          <div className="h-full rounded-[1.95rem] bg-[#040a1d]/80 backdrop-blur-xl p-7 flex flex-col justify-between relative overflow-hidden">
            <div
              className="absolute -top-16 -right-16 w-40 h-40 rounded-full blur-[70px] opacity-15 group-hover:opacity-30 transition-opacity pointer-events-none"
              style={{ backgroundColor: item.accent }}
            />
            <div>
              <div
                className="w-12 h-12 rounded-2xl flex items-center justify-center mb-6"
                style={{
                  backgroundColor: `${item.accent}20`,
                  border: `1px solid ${item.accent}50`,
                  color: item.accent,
                }}
              >
                {item.icon}
              </div>
              <h3 className="text-lg font-extrabold text-white leading-snug mb-3">
                {item.title}
              </h3>
              <p className="text-slate-400 text-xs md:text-sm leading-relaxed mb-6">
                {item.desc}
              </p>
            </div>

            <div className="flex flex-wrap gap-1.5 pt-4 border-t border-white/10">
              {item.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-2.5 py-1 rounded-lg bg-white/5 border border-white/10 text-[10px] font-bold text-slate-300"
                >
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      ))}
    </div>
  </section>
);
