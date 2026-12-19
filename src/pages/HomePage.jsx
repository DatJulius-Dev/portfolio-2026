import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { 
  Database, Server, Cloud, Code, FileCode, Terminal, 
  Coffee, Globe, Smartphone, Zap, Box, Layers, Share2, 
  ArrowRight, Eye, LogIn, LogOut, X 
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { auth } from '../firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { signOut } from 'firebase/auth';
import { incrementViewCount, getViewCount } from '../services/authService';

import { Hero } from '../widgets/Hero';
import { Experience } from '../widgets/Experience';
import { Research } from '../widgets/Research';
import { TechStack } from '../widgets/TechStack';
import { Academic } from '../widgets/Academic';
import { Footer } from '../widgets/Footer';
import { FeatureMap } from '../widgets/FeatureMap';
import { Ecosystem } from '../widgets/Ecosystem';
import { Contact } from '../widgets/Contact';

const HomePage = () => {
  const [user] = useAuthState(auth);
  const [displayCount, setDisplayCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [displayedHeroText, setDisplayedHeroText] = useState("");
  const [isHeroDone, setIsHeroDone] = useState(false);
  const [showVersion, setShowVersion] = useState(false);
  const [versionText, setVersionText] = useState("");

  const systemSpecs = `
  > CORE_SYSTEM_INFO
  --------------------------
  AUTHOR      : HHTD.2004
  VERSION     : 2.0.26-STABLE
  BUILD_FE    : React 18.2 + TailwindCSS
  BUILD_BE    : FastAPI + Python 3.11
  DATABASE    : Firebase Cloud Firestore
  DEPLOYMENT  : Vercel Edge Network
  STATUS      : ALL SYSTEMS OPERATIONAL
  --------------------------
  (c) 2026 HHTD. All rights reserved.
  `;

  const refs = {
    ecosystem: useRef(null),
    features: useRef(null),
    experience: useRef(null),
    research: useRef(null),
    stack: useRef(null),
    contact: useRef(null),
  };

  const fullHeroText = "Từ thiết kế thuật toán nghiên cứu tại trường đến triển khai kiến trúc Microservices FastAPI. Tôi xây dựng các giải pháp kỹ thuật dựa trên tư duy quản trị chuyên nghiệp.";

  useEffect(() => {
    if (showVersion) {
      let i = 0;
      setVersionText("");
      const timer = setInterval(() => {
        if (i < systemSpecs.length) {
          setVersionText(systemSpecs.slice(0, i + 1));
          i++;
        } else {
          clearInterval(timer);
        }
      }, 10);
      return () => clearInterval(timer);
    }
  }, [showVersion]);

  useEffect(() => {
    const initStats = async () => {
      await incrementViewCount();
      const count = await getViewCount();
      let start = 0;
      const duration = 2500;
      const step = count / (duration / 16);
      const timer = setInterval(() => {
        start += step;
        if (start >= count) {
          setDisplayCount(count);
          clearInterval(timer);
        } else {
          setDisplayCount(Math.floor(start));
        }
      }, 16);
    };
    initStats();

    const handleMouseMove = (e) => setMousePos({ x: e.clientX, y: e.clientY });
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('scroll', handleScroll);
    
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => { 
        if (entry.isIntersecting) entry.target.classList.add('opacity-100', 'translate-y-0'); 
      });
    }, { threshold: 0.1 });
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    let i = 0;
    const interval = setInterval(() => {
      if (i < fullHeroText.length) { 
        setDisplayedHeroText(fullHeroText.slice(0, i + 1)); 
        i++; 
      } else { 
        clearInterval(interval); 
        setIsHeroDone(true); 
      }
    }, 40);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
      clearInterval(interval);
    };
  }, []);

  const scrollTo = (ref) => ref.current?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  const handleLogout = () => signOut(auth);

  const experiences = [
    { id: "isofh-tu-du", company: "ISOFH", role: "Business Analyst", period: "2026 - Present", location: "Tu Du Hospital", desc: "UX/UI Designer, Communication with Customers, Communication with Dev, Focus on Document", techs: ["Draw.io", "Figma", "Jira", "Confluence"] },
    { id: "isofh-cho-ray", company: "ISOFH", role: "Business Analyst", period: "2025 - 2026", location: "Cho Ray Hospital", desc: "UX/UI Designer, Communication with Customers, Communication with Dev, Focus on Document", techs: ["C#", "Figma", "Jira", "Confluence"] },
    { id: "tdtu-dev", company: "Information Technology Project", role: "Lead Full-stack Developer", period: "2025 - Present", location: "Ton Duc Thang University", desc: "Lead technical architecture and Model Recommendation.", techs: ["Flutter", "FastAPI", "Python"] }
  ];

  const techCategories = [
    { category: "Frontend & Mobile", items: [{ name: "HTML5", icon: <FileCode size={18} className="text-orange-500" /> }, { name: "ReactJS", icon: <Globe size={18} className="text-cyan-400" /> }, { name: "Flutter", icon: <Smartphone size={18} className="text-blue-400" /> }, { name: "JavaScript", icon: <Code size={18} className="text-yellow-400" /> }] },
    { category: "Backend & Languages", items: [{ name: "Java", icon: <Coffee size={18} className="text-red-400" /> }, { name: "NodeJS", icon: <Server size={18} className="text-emerald-400" /> }, { name: "Python", icon: <Terminal size={18} className="text-blue-400" /> }, { name: "FastAPI", icon: <Zap size={18} className="text-teal-400" /> }] },
    { category: "Infrastructure & Cloud", items: [{ name: "Docker", icon: <Box size={18} className="text-blue-400" /> }, { name: "Firebase", icon: <Cloud size={18} className="text-orange-400" /> }] }
  ];

  const researchPapers = [
    { id: "deep-hybrid-ncf", title: "DEEP HYBRID NCF", tags: ["AI", "NCF"], desc: "Hệ thống gợi ý lai kết hợp Neural Collaborative Filtering và Sequential Analysis.", abstract: "Nghiên cứu này đề xuất mô hình Deep Hybrid NCF...", pdfUrl: "/assets/pdfs/deep_hybrid_ncf.pdf", publishedDate: "Dec 2025" },
    { id: "mining-massive-data", title: "MINING MASSIVE DATA", tags: ["BIG DATA", "SCALABILITY"], desc: "Thuật toán xử lý dữ liệu quy mô Petabyte và tối ưu hóa MapReduce.", abstract: "Bài báo tập trung vào việc cải tiến hiệu năng...", pdfUrl: "/assets/pdfs/massive_data.pdf", publishedDate: "Nov 2025" },
    { id: "top-k-high-utility", title: "TOP-K HIGH-UTILITY", tags: ["ALGORITHMS"], desc: "Khai phá lợi nhuận tối ưu từ dữ liệu biến động cho Business Intelligence.", abstract: "Đề xuất thuật toán khai phá...", pdfUrl: "/assets/pdfs/top_k_utility.pdf", publishedDate: "Jan 2026" }
  ];

  return (
    <div className="bg-[#020617] text-slate-300 min-h-screen font-sans relative">

      <AnimatePresence>
        {showVersion && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[#020617]/90 backdrop-blur-md"
            onClick={() => setShowVersion(false)}
          >
            <motion.div 
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              className="w-full max-w-lg bg-[#03081c] border border-blue-500/30 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
              <button 
                onClick={() => setShowVersion(false)}
                className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors"
              >
                <X size={20} />
              </button>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center border border-blue-500/30">
                  <Terminal size={24} className="text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-black uppercase tracking-tighter">System Metadata</h3>
                  <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">Access Level: Administrator</p>
                </div>
              </div>

              <pre className="text-blue-400/90 font-mono text-xs leading-relaxed whitespace-pre-wrap bg-black/40 p-6 rounded-2xl border border-white/5 shadow-inner">
                {versionText}
                <motion.span 
                  animate={{ opacity: [0, 1, 0] }}
                  transition={{ duration: 0.8, repeat: Infinity }}
                  className="inline-block w-2 h-4 bg-blue-400 ml-1 translate-y-0.5"
                />
              </pre>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      
      <div className="fixed bottom-10 left-10 z-[100] group pointer-events-auto">
        <div className="relative p-6 bg-blue-600/5 backdrop-blur-2xl border border-blue-500/20 rounded-[2rem] shadow-2xl transition-all duration-500 hover:border-blue-500/50 hover:bg-blue-600/10 hover:-translate-y-2">
          <div className="absolute -top-10 -right-10 w-32 h-32 bg-blue-500/10 blur-[50px] rounded-full animate-pulse" />
          <div className="relative flex items-center gap-6">
            <div className="relative w-16 h-16 bg-blue-600/20 border border-blue-500/30 rounded-2xl flex items-center justify-center">
              <Eye size={32} className="text-blue-400 animate-pulse" />
            </div>
            <div className="flex flex-col">
              <span className="text-5xl font-black text-white leading-none font-mono tracking-tighter italic">
                {displayCount.toLocaleString()}
              </span>
              <div className="flex items-center gap-2 mt-2">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping" />
                <span className="text-[10px] font-black text-blue-400 uppercase tracking-[0.3em]">Live Traffic</span>
              </div>
            </div>
          </div>
          <div className="w-full h-px bg-gradient-to-r from-transparent via-blue-500/30 to-transparent mt-4" />
          <div className="text-[8px] font-mono text-slate-500 uppercase tracking-widest mt-2 flex justify-between">
             <span>System.Logs</span>
             <span>v2.0.26</span>
          </div>
        </div>
      </div>

      <nav className={`fixed top-0 left-0 w-full z-[100] transition-all duration-500 border-b ${isScrolled ? 'bg-[#020617]/80 backdrop-blur-xl border-white/10 py-4' : 'bg-transparent border-transparent py-8'}`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div 
              onDoubleClick={() => setShowVersion(true)}
              className="w-10 h-10 bg-blue-600 rounded-lg flex items-center justify-center shadow-lg shadow-blue-600/20 cursor-help group active:scale-90 transition-transform"
            >
              <Terminal size={20} className="text-white group-hover:rotate-12 transition-transform" />
            </div>
            <span className="font-black text-white text-xl uppercase tracking-tighter select-none">HHTD.2004</span>
          </div>

          <div className="hidden md:flex gap-8 items-center">
            {Object.entries(refs).map(([key, ref]) => (
              <button key={key} onClick={() => scrollTo(ref)} className="text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 hover:text-blue-400 transition-colors">
                {key}
              </button>
            ))}
            {user ? (
              <button onClick={handleLogout} className="flex items-center gap-2 px-4 py-2 bg-red-500/10 border border-red-500/50 text-red-400 text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-red-500 hover:text-white transition-all cursor-pointer">
                <LogOut size={14} /> Logout
              </button>
            ) : (
              <Link to="/login" className="flex items-center gap-2 px-4 py-2 bg-emerald-500/10 border border-emerald-500/50 text-emerald-400 text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-emerald-500 hover:text-white transition-all">
                <LogIn size={14} /> Login
              </Link>
            )}
            <Link to="/experience" className="px-4 py-2 bg-blue-600/20 border border-blue-500/50 text-blue-400 text-[10px] font-black uppercase tracking-widest rounded-lg hover:bg-blue-600 hover:text-white transition-all">
              Full Journey
            </Link>
          </div>
        </div>
      </nav>

      <main className="relative z-10">
        <Hero text={displayedHeroText} isDone={isHeroDone} onScrollDown={() => scrollTo(refs.ecosystem)} mousePos={mousePos} />
        <div ref={refs.ecosystem} className="reveal opacity-0 translate-y-10 transition-all duration-1000"><Ecosystem /></div>
        <div ref={refs.features} className="reveal opacity-0 translate-y-10 transition-all duration-1000"><FeatureMap /></div>
        <div ref={refs.experience} className="reveal opacity-0 translate-y-10 transition-all duration-1000">
          <Experience data={experiences} />
          <div className="flex justify-center pb-24 bg-[#020617]">
             <Link to="/experience" className="group flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-2xl hover:border-blue-500 transition-all">
                <span className="text-sm font-black uppercase tracking-widest text-white">Xem toàn bộ kinh nghiệm (7+)</span>
                <ArrowRight size={18} className="group-hover:translate-x-2 transition-transform text-blue-400" />
             </Link>
          </div>
        </div>
        <div ref={refs.research} className="reveal opacity-0 translate-y-10 transition-all duration-1000">
          <Research data={researchPapers} />
        </div>
        <div ref={refs.stack} className="reveal opacity-0 translate-y-10 transition-all duration-1000">
          <TechStack categories={techCategories} />
        </div>
        <div ref={refs.contact} className="reveal opacity-0 translate-y-10 transition-all duration-1000">
          <Contact />
        </div>
        <Academic sectionRef={useRef(null)} />
        <Footer />
      </main>
    </div>
  );
};

export default HomePage;