import React, { useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import emailjs from '@emailjs/browser';
import { 
  Send, Phone, Mail, MessageCircle, 
  Share2, SendHorizontal, Smartphone, Loader2, CheckCircle2, XCircle
} from 'lucide-react';

export const Contact = () => {
  const formRef = useRef();
  const [isSending, setIsSending] = useState(false);
  const [status, setStatus] = useState(null); // 'success' | 'error'

  const sendEmail = (e) => {
    e.preventDefault();
    setIsSending(true);

    // THAY THẾ CÁC THÔNG SỐ NÀY TỪ EMAILJS DASHBOARD CỦA BẠN
    const SERVICE_ID = "service_cg1dlar";
    const TEMPLATE_ID = "template_hexchrk";
    const PUBLIC_KEY = "jlSLGvB_WkhiStTDA";

    emailjs.sendForm(SERVICE_ID, TEMPLATE_ID, formRef.current, PUBLIC_KEY)
      .then(() => {
        setStatus('success');
        setIsSending(false);
        formRef.current.reset();
        setTimeout(() => setStatus(null), 5000);
      })
      .catch((err) => {
        console.error("EmailJS Error:", err);
        setStatus('error');
        setIsSending(false);
        setTimeout(() => setStatus(null), 5000);
      });
  };

  return (
    <section id="contact" className="relative z-10 py-32 bg-[#020617] overflow-hidden">
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-600/10 blur-[120px] rounded-full pointer-events-none" />

      <div className="max-w-6xl mx-auto px-6">
        <div className="relative flex flex-col lg:flex-row bg-[#0b1120] rounded-[3rem] border border-white/5 overflow-hidden shadow-2xl">
          
          {/* LEFT: FORM SIDE */}
          <div className="flex-1 p-10 md:p-16">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              className="space-y-8"
            >
              <div>
                <span className="text-blue-500 font-black text-[10px] uppercase tracking-[0.4em] mb-4 block">Get in touch</span>
                <h2 className="text-5xl font-black text-white italic tracking-tighter text-transparent bg-clip-text bg-gradient-to-r from-white to-slate-500">Connect with me</h2>
                <p className="text-slate-400 mt-6 leading-relaxed max-w-md font-medium">
                  I will get back to you as soon as possible. Feel free to ask about Web or Mobile development.
                </p>
              </div>

              <form ref={formRef} className="space-y-4" onSubmit={sendEmail}>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <input 
                    name="from_name" // Khớp với {{from_name}} trong Template
                    type="text" 
                    placeholder="Full Name" 
                    required
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white outline-none focus:border-blue-500 transition-all placeholder:text-slate-600"
                  />
                  <input 
                    name="phone" // Khớp với {{phone}} trong Template (nếu có)
                    type="text" 
                    placeholder="Phone Number" 
                    className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white outline-none focus:border-blue-500 transition-all placeholder:text-slate-600"
                  />
                </div>
                <input 
                  name="email" // Khớp với {{email}} trong Template
                  type="email" 
                  placeholder="Email Address" 
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white outline-none focus:border-blue-500 transition-all placeholder:text-slate-600"
                />
                <textarea 
                  name="message" // Khớp với {{message}} trong Template
                  placeholder="What are you interested in?" 
                  rows="4"
                  required
                  className="w-full bg-white/5 border border-white/10 rounded-2xl px-6 py-4 text-sm text-white outline-none focus:border-blue-500 transition-all resize-none placeholder:text-slate-600"
                ></textarea>
                
                <motion.button 
                  disabled={isSending}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  className={`w-full font-black py-5 rounded-2xl flex items-center justify-center gap-3 transition-all shadow-lg 
                    ${status === 'success' ? 'bg-emerald-600' : status === 'error' ? 'bg-red-600' : 'bg-blue-600 hover:bg-blue-500'} 
                    ${isSending ? 'opacity-70 cursor-not-allowed' : ''}`}
                >
                  {isSending ? (
                    <>Sending... <Loader2 className="animate-spin" size={18} /></>
                  ) : status === 'success' ? (
                    <>Message Sent! <CheckCircle2 size={18} /></>
                  ) : status === 'error' ? (
                    <>Failed to Send <XCircle size={18} /></>
                  ) : (
                    <>Send Information Now <SendHorizontal size={18} /></>
                  )}
                </motion.button>
              </form>
            </motion.div>
          </div>

          {/* RIGHT: INFO SIDE */}
          <div className="lg:w-[400px] bg-blue-600 p-12 relative overflow-hidden flex flex-col justify-between">
            <div className="absolute inset-0 opacity-10 pointer-events-none" 
                 style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, white 1px, transparent 0)', backgroundSize: '24px 24px' }} />

            <div className="relative z-10 space-y-12 text-white">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center backdrop-blur-md border border-white/10">
                  <MessageCircle className="text-white" size={28} />
                </div>
                <div>
                  <h4 className="font-black text-xl tracking-tight">Chat with me</h4>
                  <p className="text-blue-100 text-sm mt-1 opacity-80 uppercase font-bold tracking-widest text-[10px]">Quick support via Zalo:</p>
                  <p className="font-black text-2xl mt-1">0376303548</p>
                </div>
              </div>

              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-white/20 rounded-xl"><Share2 size={20} className="text-white" /></div>
                  <h4 className="text-white font-black uppercase tracking-widest text-sm">Channels</h4>
                </div>
                
                <div className="flex gap-4">
                  {[
                    { icon: <Phone size={20} />, link: "tel:0376303548" },
                    { icon: <Mail size={20} />, link: "mailto:datjulius.dev@gmail.com" },
                    { icon: <Send size={20} />, link: "https://t.me/yourusername" }
                  ].map((item, idx) => (
                    <motion.a 
                      key={idx}
                      href={item.link}
                      whileHover={{ y: -5, backgroundColor: 'rgba(255,255,255,0.3)' }}
                      className="w-12 h-12 bg-white/10 border border-white/20 rounded-full flex items-center justify-center text-white transition-colors shadow-lg"
                    >
                      {item.icon}
                    </motion.a>
                  ))}
                </div>
              </div>
            </div>

            <motion.div 
              initial={{ y: 50, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              className="relative z-10 mt-12 flex justify-center lg:justify-end"
            >
              <div className="relative group">
                <div className="absolute -inset-4 bg-white/20 blur-2xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                <div className="w-48 h-48 bg-gradient-to-t from-blue-800 to-transparent rounded-full flex items-end justify-center overflow-hidden border border-white/10 shadow-2xl">
                   <Smartphone size={100} className="text-white/10 absolute -bottom-4 -left-4 rotate-12" />
                   <img 
                    src="https://api.dicebear.com/7.x/avataaars/svg?seed=Felix&backgroundColor=transparent" 
                    alt="Avatar" 
                    className="w-40 relative z-10 grayscale hover:grayscale-0 transition-all duration-500"
                  />
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};