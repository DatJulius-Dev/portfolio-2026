import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Server,
  Cloud,
  Code,
  FileCode,
  Terminal,
  Coffee,
  Globe,
  Smartphone,
  Zap,
  Box,
  ArrowRight,
  Eye,
  LogIn,
  LogOut,
  X,
  Menu,
  Palette,
  Database,
  Clock,
  Activity,
  GitBranch,
  FileText,
  FileSpreadsheet,
  Presentation,
  Monitor,
  ShieldCheck,
  Network,
  Building2,
  Layers,
  Cpu,
  Command,
  ChevronDown,
} from 'lucide-react';
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion';
import { auth } from '../firebase';
import { useAuthState } from 'react-firebase-hooks/auth';
import { signOut } from 'firebase/auth';
import { incrementViewCount, getViewCount } from '../services/authService';
import {
  FEATURED_EXPERIENCES,
  FEATURED_PRODUCTS,
  RESEARCH_PAPERS,
} from '../data/portfolioData';

import { BrandLogo } from '../components/BrandLogo';
import { CommandPalette } from '../components/CommandPalette';
import { AmbientBackground, THEME_PRESETS } from '../widgets/AmbientBackground';
import { Hero } from '../widgets/Hero';
import { Services } from '../widgets/Services';
import { Experience } from '../widgets/Experience';
import { Products } from '../widgets/Products';
import { Research } from '../widgets/Research';
import { TechStack } from '../widgets/TechStack';
import { Academic } from '../widgets/Academic';
import { Footer } from '../widgets/Footer';
import { FeatureMap } from '../widgets/FeatureMap';
import { Ecosystem } from '../widgets/Ecosystem';
import { Contact } from '../widgets/Contact';

const SYSTEM_SPECS = `
> CORE_SYSTEM_INFO
--------------------------
AUTHOR      : Huỳnh Hoàng Tiến Đạt (HHTD.2004)
VERSION     : 5.0.26-TURBO
ROLE        : BA • Data Analyst • Full-Stack AI • IT Admin
BUILD_FE    : React 18 + Tailwind CSS + GPU-Smooth Motion
BUILD_AI    : Python FastAPI + Sen AI Bot + Bayesian ML
AUTOMATION  : VBA Macro Excel + HFE Order Tracker
CLOUD_OPS   : Firebase Hosting + Render + Cron-job + UptimeRobot
DATABASE    : Firebase Cloud Firestore
STATUS      : ALL SYSTEMS OPERATIONAL (60FPS)
--------------------------
(c) 2026 HHTD. All rights reserved.
`;

const NAV_LABELS = {
  ecosystem: 'Hệ sinh thái',
  products: 'Sản phẩm',
  experience: 'Kinh nghiệm',
  research: 'Nghiên cứu',
  stack: 'Kỹ năng',
  contact: 'Liên hệ',
};

const THEME_KEYS = ['auto', 'spring', 'summer', 'autumn', 'winter'];

const HomePage = () => {
  const navigate = useNavigate();
  const [user] = useAuthState(auth);
  const [displayCount, setDisplayCount] = useState(0);
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [themeMenuOpen, setThemeMenuOpen] = useState(false);
  const [commandOpen, setCommandOpen] = useState(false);
  const [showVersion, setShowVersion] = useState(false);
  const [versionText, setVersionText] = useState('');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem('hhtd_theme') || 'auto';
    } catch {
      return 'auto';
    }
  });

  const handleThemeChange = (nextTheme) => {
    setTheme(nextTheme);
    setThemeMenuOpen(false);
    try {
      localStorage.setItem('hhtd_theme', nextTheme);
    } catch {
      // ignore storage errors
    }
  };

  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 120,
    damping: 26,
    restDelta: 0.001,
  });

  const ecosystemRef = useRef(null);
  const productsRef = useRef(null);
  const experienceRef = useRef(null);
  const researchRef = useRef(null);
  const stackRef = useRef(null);
  const contactRef = useRef(null);
  const academicRef = useRef(null);

  const refs = {
    ecosystem: ecosystemRef,
    products: productsRef,
    experience: experienceRef,
    research: researchRef,
    stack: stackRef,
    contact: contactRef,
  };

  // Global Ctrl+K / Cmd+K shortcut for Command Palette
  useEffect(() => {
    const onKeyDown = (e) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setCommandOpen((prev) => !prev);
      } else if (e.key === 'Escape') {
        setCommandOpen(false);
        setThemeMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  useEffect(() => {
    if (!showVersion) return;
    let i = 0;
    setVersionText('');
    const timer = setInterval(() => {
      if (i < SYSTEM_SPECS.length) {
        setVersionText(SYSTEM_SPECS.slice(0, i + 1));
        i++;
      } else {
        clearInterval(timer);
      }
    }, 10);
    return () => clearInterval(timer);
  }, [showVersion]);

  useEffect(() => {
    let countTimer = null;
    const initStats = async () => {
      await incrementViewCount();
      const count = await getViewCount();
      if (!count) return;
      let start = 0;
      const duration = 1200;
      const step = Math.max(count / (duration / 32), 1);
      countTimer = setInterval(() => {
        start += step;
        if (start >= count) {
          setDisplayCount(count);
          clearInterval(countTimer);
        } else {
          setDisplayCount(Math.floor(start));
        }
      }, 32);
    };
    initStats();

    const handleScroll = () => {
      const next = window.scrollY > 40;
      setIsScrolled((prev) => (prev === next ? prev : next));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.remove('opacity-0', 'translate-y-8');
            entry.target.classList.add('opacity-100', 'translate-y-0');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.05 }
    );
    document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));

    return () => {
      if (countTimer) clearInterval(countTimer);
      window.removeEventListener('scroll', handleScroll);
      observer.disconnect();
    };
  }, []);

  const scrollTo = (ref) => {
    setMobileMenuOpen(false);
    ref?.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleLogout = () => {
    setMobileMenuOpen(false);
    signOut(auth);
  };

  const handleOpenSenChat = () => {
    window.dispatchEvent(new Event('open-sen-chat'));
  };

  const techCategories = [
    {
      category: 'Frontend & Mobile',
      subtitle: 'Giao diện mượt mà, đa nền tảng & tối ưu trải nghiệm',
      items: [
        { name: 'HTML5', icon: <FileCode size={17} className="text-orange-400" /> },
        { name: 'React', icon: <Globe size={17} className="text-cyan-400" /> },
        { name: 'Tailwind CSS', icon: <Layers size={17} className="text-sky-400" /> },
        { name: 'Flutter', icon: <Smartphone size={17} className="text-blue-400" /> },
        { name: 'JavaScript', icon: <Code size={17} className="text-yellow-400" /> },
        { name: 'Figma UI/UX', icon: <Palette size={17} className="text-pink-400" /> },
      ],
    },
    {
      category: 'Backend, Data & AI',
      subtitle: 'API hiệu năng cao, phân tích dữ liệu & học máy ứng dụng',
      items: [
        { name: 'Python', icon: <Terminal size={17} className="text-blue-400" /> },
        { name: 'FastAPI', icon: <Zap size={17} className="text-teal-400" /> },
        { name: 'Node.js', icon: <Server size={17} className="text-emerald-400" /> },
        { name: 'Java', icon: <Coffee size={17} className="text-red-400" /> },
        { name: 'SQL & Firestore', icon: <Database size={17} className="text-amber-400" /> },
        { name: 'Pandas & ML', icon: <Cpu size={17} className="text-violet-400" /> },
        { name: 'Apps Script', icon: <FileCode size={17} className="text-emerald-300" /> },
      ],
    },
    {
      category: 'Cloud, DevOps & Automation',
      subtitle: 'Triển khai tự động, duy trì uptime 24/7 & giám sát hệ thống',
      items: [
        { name: 'Docker', icon: <Box size={17} className="text-blue-400" /> },
        { name: 'Firebase', icon: <Cloud size={17} className="text-orange-400" /> },
        { name: 'Render', icon: <Server size={17} className="text-indigo-400" /> },
        { name: 'Cron-job', icon: <Clock size={17} className="text-cyan-400" /> },
        { name: 'UptimeRobot', icon: <Activity size={17} className="text-emerald-400" /> },
        { name: 'Git & GitHub', icon: <GitBranch size={17} className="text-slate-300" /> },
        { name: 'CI/CD Pipeline', icon: <Zap size={17} className="text-sky-400" /> },
      ],
    },
    {
      category: 'Văn phòng, Hành chính & IT Admin',
      subtitle: 'Nghiệp vụ cơ quan nhà nước, tự động hóa Excel & hỗ trợ IT thực chiến',
      items: [
        { name: 'Word (Nghị định 30)', icon: <FileText size={17} className="text-blue-400" /> },
        { name: 'Excel (Pivot / Báo cáo)', icon: <FileSpreadsheet size={17} className="text-emerald-400" /> },
        { name: 'VBA Macro Excel', icon: <Code size={17} className="text-teal-400" /> },
        { name: 'PowerPoint', icon: <Presentation size={17} className="text-orange-400" /> },
        { name: 'Quản trị hệ thống / Admin', icon: <ShieldCheck size={17} className="text-violet-400" /> },
        { name: 'Cài đặt & Bảo trì máy tính', icon: <Monitor size={17} className="text-cyan-400" /> },
        { name: 'Mạng nội bộ & Máy in', icon: <Network size={17} className="text-sky-400" /> },
        { name: 'Chuyển đổi số cơ sở', icon: <Building2 size={17} className="text-amber-400" /> },
      ],
    },
  ];

  const activePreset = THEME_PRESETS[theme] || THEME_PRESETS.auto;

  return (
    <div className="bg-transparent text-slate-300 min-h-screen font-sans relative">
      {/* Ultra-Smooth GPU Dynamic Background */}
      <AmbientBackground theme={theme} />

      {/* Ctrl+K Quick Command Palette */}
      <CommandPalette
        isOpen={commandOpen}
        onClose={() => setCommandOpen(false)}
        onNavigateSection={(key) => scrollTo(refs[key])}
        onChangeTheme={handleThemeChange}
        currentTheme={theme}
        onOpenSenChat={handleOpenSenChat}
        onGoExperience={() => navigate('/experience')}
      />

      {/* Top Scroll Progress Bar */}
      <motion.div
        style={{ scaleX }}
        className="fixed top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-blue-500 via-cyan-400 to-emerald-400 origin-left z-[150]"
      />

      {/* System Metadata Modal */}
      <AnimatePresence>
        {showVersion && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-[#020617]/90 backdrop-blur-sm"
            onClick={() => setShowVersion(false)}
          >
            <motion.div
              initial={{ scale: 0.94, y: 16 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.94, y: 16 }}
              className="w-full max-w-lg bg-[#03081c] border border-blue-500/30 rounded-3xl p-8 shadow-2xl relative overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent" />
              <button
                type="button"
                aria-label="Đóng cửa sổ thông tin hệ thống"
                onClick={() => setShowVersion(false)}
                className="absolute top-6 right-6 text-slate-500 hover:text-white transition-colors cursor-pointer"
              >
                <X size={20} />
              </button>

              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-blue-600/20 rounded-xl flex items-center justify-center border border-blue-500/30">
                  <Terminal size={24} className="text-blue-400" />
                </div>
                <div>
                  <h3 className="text-white font-black uppercase tracking-tight">
                    System Metadata
                  </h3>
                  <p className="text-[10px] text-blue-400 font-bold uppercase tracking-widest">
                    Access Level: Administrator
                  </p>
                </div>
              </div>

              <pre className="text-blue-300/90 font-mono text-xs leading-relaxed whitespace-pre-wrap bg-black/40 p-6 rounded-2xl border border-white/5 shadow-inner">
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

      {/* Compact Live Traffic Floating Badge (Bottom Left) */}
      <div className="fixed bottom-4 left-4 md:bottom-6 md:left-6 z-[90] pointer-events-auto hidden sm:block">
        <div className="relative px-4 py-3 bg-[#03081c]/90 border border-blue-500/25 rounded-2xl shadow-2xl transition-transform duration-200 hover:border-blue-500/50 hover:-translate-y-0.5">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 bg-blue-600/20 border border-blue-500/30 rounded-xl flex items-center justify-center shrink-0">
              <Eye size={17} className="text-blue-400" />
            </div>
            <div className="flex flex-col">
              <span className="text-xl font-black text-white leading-none font-mono tracking-tight">
                {displayCount.toLocaleString()}
              </span>
              <div className="flex items-center gap-1.5 mt-1">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-ping" />
                <span className="text-[9px] font-extrabold text-blue-400 uppercase tracking-[0.2em]">
                  Lượt truy cập
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Single-Line Razor-Sharp Navbar (zero wrapping!) */}
      <nav
        className={`fixed top-0 left-0 w-full z-[100] transition-colors duration-300 border-b ${
          isScrolled || mobileMenuOpen
            ? 'bg-[#030816]/90 backdrop-blur-md border-white/10 py-3'
            : 'bg-transparent border-transparent py-4 md:py-5'
        }`}
      >
        <div className="max-w-7xl mx-auto px-5 md:px-6 flex justify-between items-center gap-4">
          <BrandLogo onDoubleClick={() => setShowVersion(true)} />

          {/* Desktop Navigation — strictly single line */}
          <div className="hidden lg:flex items-center gap-5">
            <div className="flex items-center gap-4 xl:gap-5">
              {Object.entries(refs).map(([key, ref]) => (
                <button
                  key={key}
                  type="button"
                  onClick={() => scrollTo(ref)}
                  className="text-[11px] font-bold uppercase tracking-[0.12em] text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {NAV_LABELS[key]}
                </button>
              ))}
            </div>

            <div className="h-4 w-px bg-white/10 shrink-0" />

            {/* Compact Theme Popover Pill */}
            <div className="relative shrink-0">
              <button
                type="button"
                onClick={() => setThemeMenuOpen((prev) => !prev)}
                aria-label="Đổi tông màu nền"
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-white/[0.06] border border-white/10 hover:border-cyan-400/40 text-[11px] font-bold text-slate-200 transition-colors cursor-pointer whitespace-nowrap"
              >
                <span
                  className="w-2.5 h-2.5 rounded-full shrink-0"
                  style={{ background: activePreset.dot }}
                />
                <span>{activePreset.shortLabel}</span>
                <ChevronDown size={13} className="text-slate-400" />
              </button>

              <AnimatePresence>
                {themeMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.96 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.96 }}
                    transition={{ duration: 0.14 }}
                    className="absolute right-0 mt-2 w-40 p-1.5 rounded-2xl bg-[#070f24] border border-white/15 shadow-2xl z-50"
                  >
                    {THEME_KEYS.map((key) => {
                      const preset = THEME_PRESETS[key];
                      const isActive = theme === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleThemeChange(key)}
                          className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-colors cursor-pointer ${
                            isActive
                              ? 'bg-white/15 text-white'
                              : 'text-slate-300 hover:bg-white/5 hover:text-white'
                          }`}
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className="w-2.5 h-2.5 rounded-full"
                              style={{ background: preset.dot }}
                            />
                            {preset.label}
                          </span>
                          {isActive && (
                            <span className="w-1.5 h-1.5 rounded-full bg-cyan-400" />
                          )}
                        </button>
                      );
                    })}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Quick Command Trigger */}
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              title="Mở bảng lệnh nhanh (Ctrl + K)"
              className="hidden xl:flex items-center gap-1 px-2.5 py-1.5 rounded-xl bg-white/[0.05] border border-white/10 hover:border-cyan-400/40 text-slate-300 hover:text-white text-[11px] font-mono transition-colors cursor-pointer whitespace-nowrap"
            >
              <Command size={12} className="text-cyan-400" />K
            </button>

            {user ? (
              <button
                type="button"
                onClick={handleLogout}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-red-500/10 border border-red-500/40 text-red-400 text-[10px] font-extrabold uppercase tracking-wider rounded-xl hover:bg-red-500 hover:text-white transition-all cursor-pointer whitespace-nowrap shrink-0"
              >
                <LogOut size={13} /> Đăng xuất
              </button>
            ) : (
              <Link
                to="/login"
                className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 text-[10px] font-extrabold uppercase tracking-wider rounded-xl hover:bg-emerald-500 hover:text-white transition-all whitespace-nowrap shrink-0"
              >
                <LogIn size={13} /> Đăng nhập
              </Link>
            )}

            <Link
              to="/experience"
              className="px-3.5 py-1.5 bg-blue-600/20 border border-blue-500/50 text-blue-300 text-[10px] font-extrabold uppercase tracking-wider rounded-xl hover:bg-blue-600 hover:text-white transition-all whitespace-nowrap shrink-0"
            >
              Hành trình
            </Link>
          </div>

          {/* Mobile / Tablet Menu Button */}
          <div className="flex lg:hidden items-center gap-2">
            <button
              type="button"
              onClick={() => setCommandOpen(true)}
              aria-label="Tìm nhanh"
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-cyan-300 hover:bg-white/10 transition-colors cursor-pointer"
            >
              <Command size={18} />
            </button>
            <button
              type="button"
              aria-label="Mở menu điều hướng"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              className="p-2.5 rounded-xl bg-white/5 border border-white/10 text-slate-200 hover:bg-white/10 transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </div>

        {/* Mobile / Tablet Drawer */}
        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              className="lg:hidden border-t border-white/10 bg-[#030816]/95 overflow-hidden"
            >
              <div className="px-6 py-5 flex flex-col gap-3">
                <div className="pb-3 mb-1 border-b border-white/10">
                  <div className="flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-widest text-slate-400 mb-2.5">
                    <Palette size={12} className="text-cyan-400" /> Tông màu nền động
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {THEME_KEYS.map((key) => {
                      const preset = THEME_PRESETS[key];
                      const isActive = theme === key;
                      return (
                        <button
                          key={key}
                          type="button"
                          onClick={() => handleThemeChange(key)}
                          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-bold border transition-all cursor-pointer ${
                            isActive
                              ? 'bg-white/15 border-cyan-400/50 text-white'
                              : 'bg-white/5 border-white/10 text-slate-400'
                          }`}
                        >
                          <span
                            className="w-2.5 h-2.5 rounded-full"
                            style={{ background: preset.dot }}
                          />
                          {preset.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {Object.entries(refs).map(([key, ref]) => (
                  <button
                    key={key}
                    type="button"
                    onClick={() => scrollTo(ref)}
                    className="text-left py-2 text-sm font-bold text-slate-300 hover:text-cyan-300 transition-colors cursor-pointer"
                  >
                    {NAV_LABELS[key]}
                  </button>
                ))}
                <div className="pt-3 mt-2 border-t border-white/10 flex flex-wrap gap-3">
                  {user ? (
                    <button
                      type="button"
                      onClick={handleLogout}
                      className="flex items-center gap-2 px-4 py-2.5 bg-red-500/10 border border-red-500/40 text-red-400 text-xs font-bold rounded-xl"
                    >
                      <LogOut size={14} /> Đăng xuất
                    </button>
                  ) : (
                    <Link
                      to="/login"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center gap-2 px-4 py-2.5 bg-emerald-500/10 border border-emerald-500/40 text-emerald-400 text-xs font-bold rounded-xl"
                    >
                      <LogIn size={14} /> Đăng nhập
                    </Link>
                  )}
                  <Link
                    to="/experience"
                    onClick={() => setMobileMenuOpen(false)}
                    className="px-4 py-2.5 bg-blue-600/20 border border-blue-500/50 text-blue-300 text-xs font-bold rounded-xl"
                  >
                    Toàn bộ hành trình
                  </Link>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </nav>

      <main className="relative z-10">
        <Hero
          onScrollDown={() => scrollTo(refs.ecosystem)}
          onScrollProducts={() => scrollTo(refs.products)}
          onScrollResearch={() => scrollTo(refs.research)}
          onOpenCommand={() => setCommandOpen(true)}
        />

        <div className="reveal opacity-0 translate-y-8 transition-all duration-700">
          <Services />
        </div>

        <div
          id="ecosystem"
          ref={refs.ecosystem}
          className="reveal opacity-0 translate-y-8 transition-all duration-700"
        >
          <Ecosystem />
        </div>

        <div className="reveal opacity-0 translate-y-8 transition-all duration-700">
          <FeatureMap onExplore={() => scrollTo(refs.products)} />
        </div>

        <div
          id="products"
          ref={refs.products}
          className="reveal opacity-0 translate-y-8 transition-all duration-700"
        >
          <Products
            data={FEATURED_PRODUCTS}
            onOpenSenChat={handleOpenSenChat}
            onScrollContact={() => scrollTo(refs.contact)}
          />
        </div>

        <div
          id="experience"
          ref={refs.experience}
          className="reveal opacity-0 translate-y-8 transition-all duration-700"
        >
          <Experience data={FEATURED_EXPERIENCES} />
          <div className="flex justify-center pb-24 bg-transparent">
            <Link
              to="/experience"
              className="group flex items-center gap-3 px-8 py-4 bg-white/5 border border-white/10 rounded-2xl hover:border-blue-500/60 hover:bg-blue-500/10 transition-all"
            >
              <span className="text-sm font-extrabold uppercase tracking-wider text-white">
                Xem toàn bộ kinh nghiệm (11+ cột mốc)
              </span>
              <ArrowRight
                size={18}
                className="group-hover:translate-x-2 transition-transform text-blue-400"
              />
            </Link>
          </div>
        </div>

        <div
          id="research"
          ref={refs.research}
          className="reveal opacity-0 translate-y-8 transition-all duration-700"
        >
          <Research data={RESEARCH_PAPERS} />
        </div>

        <div
          id="techstack"
          ref={refs.stack}
          className="reveal opacity-0 translate-y-8 transition-all duration-700"
        >
          <TechStack categories={techCategories} />
        </div>

        <div
          ref={refs.contact}
          className="reveal opacity-0 translate-y-8 transition-all duration-700"
        >
          <Contact />
        </div>

        <Academic sectionRef={academicRef} />
        <Footer />
      </main>
    </div>
  );
};

export default HomePage;