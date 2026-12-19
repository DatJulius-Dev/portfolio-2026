import React, { useEffect, useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Search,
  X,
  ArrowRight,
  Palette,
  Bot,
  Copy,
  Check,
  Github,
  FileText,
  Briefcase,
  Layers,
  Mail,
} from 'lucide-react';
import { THEME_PRESETS } from '../widgets/AmbientBackground';

export const CommandPalette = ({
  isOpen,
  onClose,
  onNavigateSection,
  onChangeTheme,
  currentTheme,
  onOpenSenChat,
  onGoExperience,
}) => {
  const [query, setQuery] = useState('');
  const [copiedId, setCopiedId] = useState(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [isOpen]);

  const copyText = (id, value) => {
    navigator.clipboard?.writeText(value).catch(() => {});
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  const actions = [
    {
      id: 'sec-products',
      group: 'Điều hướng nhanh',
      label: 'Xem Sản phẩm & Đồ án nổi bật',
      keywords: 'san pham product eduexam sen ai bayes careplus hfe dms van tay lan duong wafermap',
      icon: <Layers size={15} className="text-blue-400" />,
      run: () => {
        onNavigateSection('products');
        onClose();
      },
    },
    {
      id: 'sec-experience',
      group: 'Điều hướng nhanh',
      label: 'Xem Kinh nghiệm (UBND Tân Trụ, Avery Dennison, ISOFH)',
      keywords: 'kinh nghiem experience cho ray tu du mat viet nga 30/4 avery',
      icon: <Briefcase size={15} className="text-indigo-400" />,
      run: () => {
        onNavigateSection('experience');
        onClose();
      },
    },
    {
      id: 'sec-research',
      group: 'Điều hướng nhanh',
      label: 'Đọc 6 Bài báo Nghiên cứu & PDF',
      keywords: 'nghien cuu paper pdf bayes nhan qua uci chatdoctor ncf',
      icon: <FileText size={15} className="text-emerald-400" />,
      run: () => {
        onNavigateSection('research');
        onClose();
      },
    },
    {
      id: 'sec-all-exp',
      group: 'Điều hướng nhanh',
      label: 'Mở trang Toàn bộ hành trình (12+ cột mốc)',
      keywords: 'hanh trinh timeline history',
      icon: <ArrowRight size={15} className="text-cyan-400" />,
      run: () => {
        onGoExperience();
        onClose();
      },
    },
    {
      id: 'sen-ai',
      group: 'Tiện ích & Kết nối',
      label: 'Hỏi trợ lý Sen AI ngay',
      keywords: 'sen ai chatbot hoi dap',
      icon: <Bot size={15} className="text-emerald-400" />,
      run: () => {
        onClose();
        onOpenSenChat();
      },
    },
    {
      id: 'copy-email',
      group: 'Tiện ích & Kết nối',
      label: copiedId === 'copy-email' ? 'Đã sao chép: datjulius.dev@gmail.com' : 'Sao chép Email (datjulius.dev@gmail.com)',
      keywords: 'email mail lien he copy',
      icon: copiedId === 'copy-email' ? <Check size={15} className="text-emerald-400" /> : <Mail size={15} className="text-sky-400" />,
      run: () => copyText('copy-email', 'datjulius.dev@gmail.com'),
    },
    {
      id: 'copy-zalo',
      group: 'Tiện ích & Kết nối',
      label: copiedId === 'copy-zalo' ? 'Đã sao chép SĐT/Zalo: 0376303548' : 'Sao chép Zalo / SĐT (0376 303 548)',
      keywords: 'zalo phone sdt lien he copy',
      icon: copiedId === 'copy-zalo' ? <Check size={15} className="text-emerald-400" /> : <Copy size={15} className="text-blue-400" />,
      run: () => copyText('copy-zalo', '0376303548'),
    },
    {
      id: 'open-github',
      group: 'Tiện ích & Kết nối',
      label: 'Mở GitHub cá nhân (DatJulius-Dev)',
      keywords: 'github code repo source',
      icon: <Github size={15} className="text-white" />,
      run: () => {
        window.open('https://github.com/DatJulius-Dev', '_blank', 'noopener,noreferrer');
        onClose();
      },
    },
    ...['auto', 'spring', 'summer', 'autumn', 'winter'].map((key) => ({
      id: `theme-${key}`,
      group: 'Đổi tông màu nền',
      label: `Chủ đề: ${THEME_PRESETS[key].label}${currentTheme === key ? ' (Đang chọn)' : ''}`,
      keywords: `theme mau nen ${THEME_PRESETS[key].label} ${key}`,
      icon: (
        <span
          className="w-3.5 h-3.5 rounded-full inline-block"
          style={{ background: THEME_PRESETS[key].dot }}
        />
      ),
      run: () => {
        onChangeTheme(key);
        onClose();
      },
    })),
  ];

  const q = query.trim().toLowerCase();
  const filtered = q
    ? actions.filter(
        (a) =>
          a.label.toLowerCase().includes(q) ||
          a.keywords.toLowerCase().includes(q) ||
          a.group.toLowerCase().includes(q)
      )
    : actions;

  const groups = Array.from(new Set(filtered.map((a) => a.group)));

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
          className="fixed inset-0 z-[220] bg-slate-950/75 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: -12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -12 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-xl bg-[#070d1f] border border-white/15 rounded-3xl shadow-2xl overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-5 py-4 border-b border-white/10">
              <Search size={18} className="text-cyan-400 shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm nhanh mục, dự án, đổi màu nền hoặc sao chép liên hệ..."
                className="w-full bg-transparent text-sm text-white placeholder:text-slate-500 outline-none"
              />
              <button
                type="button"
                onClick={onClose}
                aria-label="Đóng bảng lệnh"
                className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              >
                <X size={16} />
              </button>
            </div>

            {/* Action List */}
            <div className="max-h-[58vh] overflow-y-auto p-3 space-y-4">
              {groups.length === 0 ? (
                <div className="py-10 text-center text-sm text-slate-500">
                  Không tìm thấy lệnh phù hợp với "{query}".
                </div>
              ) : (
                groups.map((groupName) => (
                  <div key={groupName}>
                    <div className="px-3 mb-1.5 flex items-center gap-2 text-[10px] font-extrabold uppercase tracking-[0.2em] text-slate-500">
                      {groupName === 'Đổi tông màu nền' && <Palette size={11} />}
                      {groupName}
                    </div>
                    <div className="space-y-1">
                      {filtered
                        .filter((a) => a.group === groupName)
                        .map((item) => (
                          <button
                            key={item.id}
                            type="button"
                            onClick={item.run}
                            className="w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-left text-sm font-medium text-slate-200 hover:bg-white/[0.08] hover:text-white transition-colors cursor-pointer group"
                          >
                            <span className="flex items-center gap-3">
                              <span className="w-7 h-7 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0">
                                {item.icon}
                              </span>
                              <span>{item.label}</span>
                            </span>
                            <ArrowRight
                              size={14}
                              className="text-slate-600 group-hover:text-cyan-400 group-hover:translate-x-0.5 transition-all shrink-0"
                            />
                          </button>
                        ))}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer Hint */}
            <div className="px-5 py-3 border-t border-white/10 bg-white/[0.02] flex items-center justify-between text-[11px] text-slate-500">
              <span>Nhấn ESC để đóng</span>
              <span className="font-mono text-cyan-400/80">Ctrl + K • HHTD Quick Palette</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};
