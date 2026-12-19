import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import {
  Bot,
  X,
  Send,
  Sparkles,
  ExternalLink,
  MessageCircle,
  RotateCcw,
} from 'lucide-react';

const QUICK_PROMPTS = [
  'Kinh nghiệm làm việc của Đạt?',
  'Các sản phẩm AI & Web nổi bật?',
  '2 bài báo nghiên cứu mới nhất?',
  'Cách liên hệ nhanh qua Zalo?',
];

const INITIAL_MESSAGE = {
  id: 'welcome',
  sender: 'sen',
  text: 'Xin chào! Mình là Sen AI — trợ lý ảo của Huỳnh Hoàng Tiến Đạt. Bạn muốn xem nhanh kinh nghiệm làm việc, các sản phẩm AI/Web hay 2 bài báo nghiên cứu mới nhất?',
  links: [],
};

const getLocalSenReply = (rawInput) => {
  const q = rawInput.toLowerCase();

  if (
    q.includes('zalo') ||
    q.includes('liên hệ') ||
    q.includes('sđt') ||
    q.includes('điện thoại') ||
    q.includes('email') ||
    q.includes('contact')
  ) {
    return {
      text: 'Bạn có thể nhắn trực tiếp cho Đạt qua Zalo 0376 303 548 hoặc gửi email tới datjulius.dev@gmail.com. Đạt thường phản hồi rất nhanh về các dự án BA, Data Analysis, Web và AI!',
      links: [
        { label: 'Nhắn Zalo ngay', href: 'https://zalo.me/0376303548', external: true },
        { label: 'Gửi Email', href: 'mailto:datjulius.dev@gmail.com', external: true },
      ],
    };
  }

  if (
    q.includes('kinh nghiệm') ||
    q.includes('làm việc') ||
    q.includes('avery') ||
    q.includes('tân trụ') ||
    q.includes('ubnd') ||
    q.includes('isofh') ||
    q.includes('cv')
  ) {
    return {
      text: 'Hành trình công việc nổi bật của Đạt gồm:\n• Hiện tại: Nhân viên tại UBND xã Tân Trụ (hỗ trợ hành chính công & chuyển đổi số cơ sở).\n• 3 tháng làm Data Analyst tại Avery Dennison (xử lý dữ liệu & báo cáo KPI).\n• Business Analyst tại ISOFH triển khai HIS/EMR & BI cho Bệnh viện Từ Dũ và Bệnh viện Chợ Rẫy.\n• Lead Full-Stack Developer cho dự án AI tại Đại học Tôn Đức Thắng.',
      links: [
        { label: 'Xem chi tiết UBND xã Tân Trụ', to: '/project/ubnd-tan-tru' },
        { label: 'Xem chi tiết Avery Dennison', to: '/project/avery-dennison-da' },
      ],
    };
  }

  if (
    q.includes('bài báo') ||
    q.includes('nghiên cứu') ||
    q.includes('paper') ||
    q.includes('pdf') ||
    q.includes('bayes') ||
    q.includes('telehealth') ||
    q.includes('chatdoctor')
  ) {
    return {
      text: 'Đạt vừa hoàn thành 2 bài báo mới trong chương trình Cao học KHMT (TDTU, đồng tác giả Lâm Quốc Huy, GVHD: TS. Hồ Thị Linh):\n1. Bayes-MedGraph: AI chẩn đoán hội thoại hiệu chuẩn Bayes + đồ thị tri thức UMLS/SNOMED-CT (89.31% Top-3, giảm 70.8% ECE).\n2. Telehealth Triage Strategy (5.000 ca ChatDoctor): phân tích hàng đợi, hồi quy hài lòng (R² = 0.8502) và quyết định đầu tư Hybrid AI.\nBạn có thể đọc trực tiếp bản PDF ngay trên web!',
      links: [
        { label: 'Đọc PDF Bayes-MedGraph', to: '/research/bayes-medgraph' },
        { label: 'Đọc PDF Telehealth Triage', to: '/research/telehealth-triage-chatdoctor' },
      ],
    };
  }

  if (
    q.includes('sản phẩm') ||
    q.includes('dự án') ||
    q.includes('eduexam') ||
    q.includes('sen') ||
    q.includes('chatbot') ||
    q.includes('web') ||
    q.includes('bác sĩ')
  ) {
    return {
      text: '4 sản phẩm tiêu biểu Đạt đã xây dựng:\n• EduExam Pro: Web thi trực tuyến & chấm điểm tự động (chống gian lận, nhập đề Word/Excel/CSV).\n• Sen AI Bot (chính là mình!): Chatbot AI trên Zalo & Telegram kết nối FastAPI + Gemini/Groq.\n• Bayes-MedGraph Studio: AI hỗ trợ bác sĩ chẩn đoán hội thoại.\n• CarePlus Telehealth Studio: Phân tích 5.000 ca ChatDoctor & hỗ trợ quyết định y tế từ xa.',
      links: [
        { label: 'Mở mục Sản phẩm', hash: '#products' },
        { label: 'Nhắn trực tiếp qua Zalo', href: 'https://zalo.me/0376303548', external: true },
      ],
    };
  }

  return {
    text: 'Mình là Sen AI hỗ trợ nhanh thông tin về Huỳnh Hoàng Tiến Đạt (BA, Data Analyst & Full-Stack/AI Engineer). Bạn có thể hỏi về kinh nghiệm (UBND xã Tân Trụ, Avery Dennison, ISOFH), sản phẩm (EduExam Pro, Sen AI Bot, AI Y tế), 6 bài báo nghiên cứu hoặc bấm nút bên dưới để nhắn thẳng Zalo cho Đạt nhé!',
    links: [
      { label: 'Nhắn Zalo cho Đạt', href: 'https://zalo.me/0376303548', external: true },
    ],
  };
};

export const SenChatWidget = () => {
  const navigate = useNavigate();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([INITIAL_MESSAGE]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    const handleExternalOpen = () => setIsOpen(true);
    window.addEventListener('open-sen-chat', handleExternalOpen);
    return () => window.removeEventListener('open-sen-chat', handleExternalOpen);
  }, []);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping, isOpen]);

  const sendMessage = async (textToSend) => {
    const trimmed = (textToSend ?? input).trim();
    if (!trimmed || isTyping) return;

    const userMsg = {
      id: `user-${Date.now()}`,
      sender: 'user',
      text: trimmed,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setIsTyping(true);

    // Nếu người dùng cấu hình endpoint công khai (CORS-enabled) cho Sen Brain qua .env
    const publicEndpoint = process.env.REACT_APP_SEN_PUBLIC_CHAT_URL;
    if (publicEndpoint) {
      try {
        const res = await fetch(publicEndpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: trimmed, source: 'portfolio_web' }),
        });
        if (res.ok) {
          const data = await res.json();
          const replyText = data.reply || data.answer || data.message;
          if (replyText) {
            setMessages((prev) => [
              ...prev,
              { id: `sen-${Date.now()}`, sender: 'sen', text: replyText, links: [] },
            ]);
            setIsTyping(false);
            return;
          }
        }
      } catch (err) {
        console.warn('Sen public API fallback sang chế độ cục bộ:', err);
      }
    }

    // Chế độ trả lời thông minh tức thì không cần lộ API key
    setTimeout(() => {
      const reply = getLocalSenReply(trimmed);
      setMessages((prev) => [
        ...prev,
        {
          id: `sen-${Date.now()}`,
          sender: 'sen',
          text: reply.text,
          links: reply.links || [],
        },
      ]);
      setIsTyping(false);
    }, 450);
  };

  const handleLinkClick = (link) => {
    if (link.to) {
      navigate(link.to);
      setIsOpen(false);
    } else if (link.hash) {
      setIsOpen(false);
      const target = document.querySelector(link.hash);
      if (target) {
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        navigate('/');
      }
    }
  };

  return (
    <div className="fixed bottom-4 right-4 md:bottom-6 md:right-6 z-[120] font-sans">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.94 }}
            transition={{ duration: 0.25 }}
            className="mb-4 w-[calc(100vw-2rem)] sm:w-[385px] max-h-[78vh] flex flex-col rounded-[1.75rem] bg-[#040a1e]/95 backdrop-blur-2xl border border-emerald-500/30 shadow-[0_25px_70px_rgba(0,0,0,0.7)] overflow-hidden"
          >
            {/* Header */}
            <div className="px-5 py-4 bg-gradient-to-r from-emerald-600/20 via-blue-600/20 to-indigo-600/20 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="relative w-10 h-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-600/25">
                  <Bot size={20} className="text-white" />
                  <span className="absolute -bottom-0.5 -right-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#040a1e]" />
                </div>
                <div>
                  <div className="flex items-center gap-1.5">
                    <h4 className="text-sm font-black text-white tracking-tight">
                      Sen AI Assistant
                    </h4>
                    <Sparkles size={13} className="text-emerald-400" />
                  </div>
                  <p className="text-[11px] text-emerald-300/90 font-medium">
                    Trợ lý trực tuyến của Tiến Đạt
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                <button
                  type="button"
                  title="Làm mới hội thoại"
                  aria-label="Làm mới hội thoại"
                  onClick={() => setMessages([INITIAL_MESSAGE])}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <RotateCcw size={15} />
                </button>
                <button
                  type="button"
                  title="Đóng hộp chat"
                  aria-label="Đóng hộp chat"
                  onClick={() => setIsOpen(false)}
                  className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
                >
                  <X size={17} />
                </button>
              </div>
            </div>

            {/* Direct Zalo Handoff Bar */}
            <div className="px-4 py-2.5 bg-blue-600/10 border-b border-white/5 flex items-center justify-between gap-2">
              <span className="text-[11px] text-slate-300 font-medium">
                Cần trao đổi trực tiếp qua Zalo?
              </span>
              <a
                href="https://zalo.me/0376303548"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-bold transition-colors shrink-0"
              >
                <MessageCircle size={12} /> Mở Zalo
              </a>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 min-h-[260px] max-h-[360px]">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[88%] px-4 py-3 rounded-2xl text-xs md:text-[13px] leading-relaxed whitespace-pre-line ${
                      msg.sender === 'user'
                        ? 'bg-blue-600 text-white rounded-br-sm font-medium'
                        : 'bg-white/[0.06] text-slate-200 border border-white/10 rounded-bl-sm'
                    }`}
                  >
                    {msg.text}
                  </div>

                  {msg.links && msg.links.length > 0 && (
                    <div className="mt-2 flex flex-wrap gap-2 max-w-[90%]">
                      {msg.links.map((link, idx) =>
                        link.external ? (
                          <a
                            key={idx}
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-emerald-500/15 hover:bg-emerald-500 text-emerald-300 hover:text-white border border-emerald-500/30 text-[11px] font-bold transition-all"
                          >
                            {link.label} <ExternalLink size={11} />
                          </a>
                        ) : (
                          <button
                            key={idx}
                            type="button"
                            onClick={() => handleLinkClick(link)}
                            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-500/15 hover:bg-blue-500 text-blue-300 hover:text-white border border-blue-500/30 text-[11px] font-bold transition-all cursor-pointer"
                          >
                            {link.label} <ExternalLink size={11} />
                          </button>
                        )
                      )}
                    </div>
                  )}
                </div>
              ))}

              {isTyping && (
                <div className="flex items-start">
                  <div className="px-4 py-3 rounded-2xl rounded-bl-sm bg-white/[0.06] border border-white/10 flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce" />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce"
                      style={{ animationDelay: '0.15s' }}
                    />
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-bounce"
                      style={{ animationDelay: '0.3s' }}
                    />
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick Prompts */}
            <div className="px-4 pb-2 flex flex-wrap gap-1.5">
              {QUICK_PROMPTS.map((prompt) => (
                <button
                  key={prompt}
                  type="button"
                  onClick={() => sendMessage(prompt)}
                  className="px-2.5 py-1 rounded-lg bg-white/5 hover:bg-emerald-500/15 border border-white/10 hover:border-emerald-500/40 text-[11px] text-slate-300 hover:text-emerald-300 transition-all cursor-pointer"
                >
                  {prompt}
                </button>
              ))}
            </div>

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage();
              }}
              className="p-3 border-t border-white/10 bg-[#020617]/70 flex items-center gap-2"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Hỏi Sen về Đạt, dự án, bài báo..."
                aria-label="Nhập câu hỏi cho Sen AI"
                className="flex-1 bg-white/5 border border-white/10 rounded-xl px-3.5 py-2.5 text-xs text-white outline-none focus:border-emerald-500 transition-colors placeholder:text-slate-500"
              />
              <button
                type="submit"
                aria-label="Gửi tin nhắn"
                className="p-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white transition-colors cursor-pointer shrink-0 shadow-lg shadow-emerald-600/20"
              >
                <Send size={15} />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Floating Launcher Button */}
      <div className="flex justify-end">
        <motion.button
          type="button"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Mở trợ lý Sen AI"
          className="group relative flex items-center gap-3 px-4 py-3 rounded-2xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white shadow-[0_12px_35px_rgba(16,185,129,0.35)] border border-emerald-400/30 cursor-pointer"
        >
          <span className="relative flex items-center justify-center">
            <Bot size={20} />
            {!isOpen && (
              <span className="absolute -top-1 -right-1 w-2.5 h-2.5 rounded-full bg-white animate-ping opacity-75" />
            )}
          </span>
          <span className="text-xs font-extrabold tracking-wide pr-1">
            {isOpen ? 'Thu gọn Sen' : 'Hỏi Sen AI'}
          </span>
        </motion.button>
      </div>
    </div>
  );
};
