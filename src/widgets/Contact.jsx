import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';
import emailjs from '@emailjs/browser';
import {
  Phone,
  Mail,
  MessageCircle,
  Share2,
  SendHorizontal,
  Loader2,
  CheckCircle2,
  XCircle,
  Github,
  Sparkles,
} from 'lucide-react';

export const Contact = () => {
  const formRef = useRef();
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error'

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    const SERVICE_ID = 'service_cg1dlar';
    const TEMPLATE_ID = 'template_hexchrk';
    const PUBLIC_KEY = 'jlSLGvB_WkhiStTDA';

    emailjs
      .sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setStatus('success');
        setIsSending(false);
        formRef.current.reset();
        setTimeout(() => setStatus(null), 5000);
      })
      .catch((err) => {
        console.error('EmailJS Error:', err);
        setStatus('error');
        setIsSending(false);
        setTimeout(() => setStatus(null), 5000);
      });
  };

  return (
    <section id="contact" className="relative z-10 py-32 bg-transparent overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-3xl opacity-50 rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="relative flex flex-col lg:flex-row bg-[#0b1120]/80 backdrop-blur-sm rounded-[2.5rem] border border-white/10 overflow-hidden shadow-2xl">
          {/* LEFT: FORM SIDE */}
          <div className="flex-1 p-8 md:p-14">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="space-y-8"
            >
              <div>
                <span className="text-blue-400 font-extrabold text-[10px] uppercase tracking-[0.35em] mb-3 block">
                  Liên hệ hợp tác
                </span>
                <h2 className="text-4xl md:text-5xl font-black italic tracking-tight pr-3 text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-400">
                  Kết nối với tôi
                </h2>
                <p className="text-slate-400 mt-4 leading-relaxed max-w-md font-medium text-sm md:text-base">
                  Tôi sẽ phản hồi sớm nhất có thể. Đừng ngần ngại trao đổi về phân tích nghiệp vụ (BA), phân tích dữ liệu, AI, phát triển Web hoặc chuyển đổi số.
                </p>
              </div>

              <form ref={formRef} className="space-y-4" onSubmit={sendEmail}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input
                    name="from_name"
                    type="text"
                    placeholder="Họ và tên"
                    aria-label="Họ và tên"
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-blue-500 transition-all placeholder:text-slate-500"
                  />
                  <input
                    name="phone"
                    type="tel"
                    placeholder="Số điện thoại"
                    aria-label="Số điện thoại"
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-blue-500 transition-all placeholder:text-slate-500"
                  />
                </div>
                <input
                  name="email"
                  type="email"
                  placeholder="Địa chỉ Email"
                  aria-label="Địa chỉ Email"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-blue-500 transition-all placeholder:text-slate-500"
                />
                <textarea
                  name="message"
                  placeholder="Nội dung bạn muốn trao đổi..."
                  aria-label="Nội dung liên hệ"
                  rows="4"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-5 py-4 text-sm text-white outline-none focus:border-blue-500 transition-all resize-none placeholder:text-slate-500"
                />

                <motion.button
                  type="submit"
                  disabled={isSending}
                  whileHover={{ scale: 1.01 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full text-white font-extrabold py-4 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg cursor-pointer ${
                    status === 'success'
                      ? 'bg-emerald-600'
                      : status === 'error'
                        ? 'bg-red-600'
                        : 'bg-blue-600 hover:bg-blue-500'
                  } ${isSending ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {isSending ? (
                    <>
                      Đang gửi... <Loader2 className="animate-spin" size={18} />
                    </>
                  ) : status === 'success' ? (
                    <>
                      Đã gửi thông tin thành công! <CheckCircle2 size={18} />
                    </>
                  ) : status === 'error' ? (
                    <>
                      Gửi thất bại, vui lòng thử lại <XCircle size={18} />
                    </>
                  ) : (
                    <>
                      Gửi thông tin ngay <SendHorizontal size={18} />
                    </>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>

          {/* RIGHT: INFO SIDE */}
          <div className="lg:w-[410px] bg-gradient-to-br from-blue-600/95 via-indigo-700/95 to-slate-900 p-10 md:p-12 relative overflow-hidden flex flex-col justify-between">
            <div
              className="absolute inset-0 opacity-10 pointer-events-none"
              style={{
                backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)',
                backgroundSize: '24px 24px',
              }}
            />

            <div className="relative z-10 space-y-8 text-white">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 shrink-0 bg-white/15 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/20">
                  <MessageCircle className="text-white" size={28} />
                </div>
                <div>
                  <h4 className="font-black text-xl tracking-tight">Trao đổi trực tiếp</h4>
                  <p className="text-blue-100 mt-1 opacity-85 uppercase font-bold tracking-widest text-[10px]">
                    Hỗ trợ nhanh qua Zalo:
                  </p>
                  <a
                    href="https://zalo.me/0376303548"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-block font-black text-2xl mt-1 hover:underline underline-offset-4"
                  >
                    0376 303 548
                  </a>
                </div>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-4">
                  <div className="p-2.5 bg-white/15 rounded-xl border border-white/15">
                    <Share2 size={18} className="text-white" />
                  </div>
                  <h4 className="text-white font-black uppercase tracking-widest text-xs">
                    Kênh kết nối
                  </h4>
                </div>

                <div className="flex gap-3.5">
                  {[
                    { icon: <Phone size={19} />, link: 'tel:0376303548', label: 'Gọi điện thoại', external: false },
                    { icon: <Mail size={19} />, link: 'mailto:datjulius.dev@gmail.com', label: 'Gửi Email', external: false },
                    { icon: <Github size={19} />, link: 'https://github.com/DatJulius-Dev', label: 'GitHub cá nhân', external: true },
                  ].map((item, idx) => (
                    <motion.a
                      key={idx}
                      href={item.link}
                      aria-label={item.label}
                      title={item.label}
                      target={item.external ? '_blank' : undefined}
                      rel={item.external ? 'noopener noreferrer' : undefined}
                      whileHover={{ y: -4, backgroundColor: 'rgba(255,255,255,0.28)' }}
                      className="w-12 h-12 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white transition-colors shadow-lg"
                    >
                      {item.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            {/* Upgraded 3D AI Workstation Visual */}
            <motion.div
              initial={{ y: 30, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              viewport={{ once: true }}
              className="relative z-10 mt-10"
            >
              <div className="relative group rounded-3xl overflow-hidden border border-white/20 bg-slate-950/60 shadow-2xl">
                <div className="absolute -inset-2 bg-gradient-to-tr from-cyan-400/30 via-blue-500/20 to-indigo-500/30 blur-xl opacity-60 group-hover:opacity-100 transition-opacity pointer-events-none" />
                <div className="relative aspect-[16/11] w-full overflow-hidden">
                  <img
                    src="/assets/images/contact-ai-workstation.png"
                    alt="Không gian làm việc AI & Phân tích dữ liệu của Tiến Đạt"
                    loading="lazy"
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/85 via-slate-950/15 to-transparent" />
                  <div className="absolute bottom-3.5 left-4 right-4 flex items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                      <span className="text-[11px] font-bold text-white/95 tracking-wide">
                        Sẵn sàng nhận dự án & hợp tác
                      </span>
                    </div>
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-white/15 backdrop-blur-md text-[10px] font-extrabold text-cyan-200 border border-white/15">
                      <Sparkles size={11} /> AI • BA • Data
                    </span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};