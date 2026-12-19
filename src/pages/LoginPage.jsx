import React, { useState } from 'react';
import { auth } from '../firebase';
import { 
  GoogleAuthProvider, 
  signInWithPopup, 
  createUserWithEmailAndPassword, 
  signInWithEmailAndPassword 
} from 'firebase/auth';
import { useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Chrome, Lock, Mail, Key, ArrowRight, UserPlus, Terminal } from 'lucide-react';

import { systemLog, syncUserToDb } from '../services/authService';

const LoginPage = () => {
  const navigate = useNavigate();
  const [isRegistering, setIsRegistering] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleGoogleLogin = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      await syncUserToDb(result.user);
      await systemLog(result.user.uid, "GOOGLE_AUTH", "Truy cập qua Google Gateway");
      navigate('/');
    } catch (err) {
      setError("Không thể kết nối Google Gateway.");
      await systemLog(null, "GOOGLE_AUTH_ERROR", err.message);
    }
  };

  const handleEmailAuth = async (e) => {
    e.preventDefault();
    setError('');
    
    // Kiểm tra độ dài mật khẩu phía Client trước khi gửi lên Firebase
    if (isRegistering && password.length < 6) {
      setError("Mật khẩu phải có ít nhất 6 ký tự.");
      return;
    }

    try {
      let result;
      if (isRegistering) {
        result = await createUserWithEmailAndPassword(auth, email, password);
        await syncUserToDb(result.user);
        await systemLog(result.user.uid, "REGISTER_SUCCESS", "Tạo tài khoản mới");
      } else {
        result = await signInWithEmailAndPassword(auth, email, password);
        await syncUserToDb(result.user);
        await systemLog(result.user.uid, "LOGIN_SUCCESS", "Xác thực Email thành công");
      }
      navigate('/');
    } catch (err) {
      // Phân loại lỗi chi tiết từ Firebase
      let msg = "Sai thông tin truy cập.";
      
      if (isRegistering) {
        if (err.code === 'auth/email-already-in-use') msg = "Email này đã được đăng ký.";
        if (err.code === 'auth/weak-password') msg = "Mật khẩu quá yếu.";
      } else {
        if (err.code === 'auth/user-not-found') msg = "Tài khoản không tồn tại.";
        if (err.code === 'auth/wrong-password') msg = "Mật khẩu không chính xác.";
      }
      
      if (err.code === 'auth/invalid-email') msg = "Định dạng Email không hợp lệ.";
      
      setError(msg);
      await systemLog(null, "AUTH_ERROR", `Thất bại: ${email} - ${err.code}`);
    }
  };

  return (
    <div className="bg-[#020617] min-h-screen flex items-center justify-center relative overflow-hidden font-sans cursor-default">
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-blue-600/10 rounded-full blur-[120px]" />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-emerald-600/10 rounded-full blur-[120px]" />

      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative z-10 w-full max-w-md px-6"
      >
        <div className="bg-white/5 backdrop-blur-3xl border border-white/10 rounded-[32px] p-8 shadow-2xl relative overflow-hidden group">
          <div className="flex justify-center mb-6">
            <motion.div 
              animate={{ rotateY: isRegistering ? 180 : 0 }}
              className="w-14 h-14 bg-blue-600 rounded-2xl flex items-center justify-center shadow-lg shadow-blue-500/20"
            >
              {isRegistering ? <UserPlus className="text-white" /> : <Lock className="text-white" />}
            </motion.div>
          </div>

          <div className="text-center mb-8">
            <h1 className="text-2xl font-black text-white uppercase tracking-tighter">
              {isRegistering ? "Khởi tạo Identity" : "Xác thực Access"}
            </h1>
            <p className="text-slate-500 text-[10px] font-bold uppercase tracking-[0.3em] mt-2">
              System v2.0.26 - Secure Terminal
            </p>
          </div>

          <form onSubmit={handleEmailAuth} className="space-y-4">
            <div className="relative">
              <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
              <input 
                type="email" 
                placeholder="EMAIL ADDRESS"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:border-blue-500 outline-none transition-all placeholder:text-slate-600"
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>

            <div className="relative">
              <Key className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={16} />
              <input 
                type="password" 
                placeholder="PASSWORD"
                required
                className="w-full bg-white/5 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-sm text-white focus:border-blue-500 outline-none transition-all placeholder:text-slate-600"
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>

            {error && (
              <motion.p 
                initial={{ opacity: 0 }} 
                animate={{ opacity: 1 }} 
                className="text-red-400 text-[10px] font-bold uppercase text-center bg-red-400/10 py-2 rounded-lg border border-red-400/20"
              >
                {error}
              </motion.p>
            )}

            <motion.button 
              whileHover={{ scale: 1.01 }}
              whileTap={{ scale: 0.99 }}
              type="submit"
              className="w-full py-3 bg-blue-600 text-white rounded-xl font-black text-[10px] uppercase tracking-widest hover:bg-blue-500 transition-all flex items-center justify-center gap-2 shadow-lg shadow-blue-600/20 cursor-pointer"
            >
              {isRegistering ? "Tạo tài khoản" : "Đăng nhập hệ thống"}
              <ArrowRight size={14} />
            </motion.button>
          </form>

          <div className="relative my-8">
            <div className="absolute inset-0 flex items-center"><div className="w-full border-t border-white/5"></div></div>
            <div className="relative flex justify-center text-[10px] font-bold uppercase"><span className="bg-[#0b1120] px-4 text-slate-500 tracking-widest">Hoặc</span></div>
          </div>

          <motion.button 
            whileHover={{ scale: 1.01, backgroundColor: "rgba(255,255,255,0.1)" }}
            type="button"
            onClick={handleGoogleLogin}
            className="w-full py-3 border border-white/10 text-white rounded-xl font-black text-[10px] uppercase tracking-widest transition-all flex items-center justify-center gap-3 cursor-pointer"
          >
            <Chrome size={16} /> Google Auth
          </motion.button>

          <div className="mt-8 flex justify-between items-center text-[9px] font-black uppercase tracking-widest">
            <button 
              type="button"
              onClick={() => { setIsRegistering(!isRegistering); setError(''); }}
              className="text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
            >
              {isRegistering ? "Đã có ID? Login" : "Chưa có ID? Đăng ký"}
            </button>
            <button 
              type="button"
              onClick={() => navigate('/')}
              className="text-slate-500 hover:text-white transition-colors flex items-center gap-1 cursor-pointer"
            >
              <Terminal size={12} /> Quay lại
            </button>
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default LoginPage;