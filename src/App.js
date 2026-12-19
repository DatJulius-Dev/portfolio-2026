import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';

// Import Pages
import HomePage from './pages/HomePage';
import ExperiencePage from './pages/ExperiencePage';
import LoginPage from './pages/LoginPage'; 
import ProjectDetailPage from './pages/ProjectDetailPage';
import ResearchDetailPage from './pages/ResearchDetailPage'; // <--- Thêm dòng này

function App() {
  return (
    <Router>
      <Routes>
        {/* 1. Trang chủ công khai */}
        <Route path="/" element={<HomePage />} />
        
        {/* 2. Trang Login */}
        <Route path="/login" element={<LoginPage />} />

        {/* 3. Trang chi tiết dự án (Kinh nghiệm làm việc) */}
        <Route path="/project/:id" element={<ProjectDetailPage />} />

        {/* 4. TRANG CHI TIẾT BÀI BÁO (Nghiên cứu khoa học) - MỚI BỔ SUNG */}
        <Route path="/research/:id" element={<ResearchDetailPage />} />

        {/* 5. Trang cần bảo mật (Lộ trình đầy đủ) */}
        <Route path="/experience" element={
          <ProtectedRoute>
            <ExperiencePage />
          </ProtectedRoute>
        } />

        {/* 6. Route dự phòng: Quay về Home nếu gõ sai đường dẫn */}
        <Route path="*" element={<HomePage />} />
      </Routes>
    </Router>
  );
}

export default App;