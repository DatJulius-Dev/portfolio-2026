import React from 'react';
import { Navigate } from 'react-router-dom';
import { Loader2 } from 'lucide-react';
import { auth } from '../firebase';
import { useAuthState } from 'react-firebase-hooks/auth';

const ProtectedRoute = ({ children }) => {
  const [user, loading] = useAuthState(auth);

  if (loading) {
    return (
      <div className="min-h-screen bg-[#020617] text-slate-300 flex flex-col items-center justify-center gap-4 font-sans">
        <Loader2 size={28} className="text-blue-500 animate-spin" />
        <p className="text-xs font-bold uppercase tracking-[0.25em] text-slate-400">
          Đang kiểm tra quyền truy cập...
        </p>
      </div>
    );
  }

  if (!user) return <Navigate to="/login" replace />;

  return children;
};

export default ProtectedRoute;