import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import { SenChatWidget } from './widgets/SenChatWidget';

// Import Pages
import HomePage from './pages/HomePage';
import ExperiencePage from './pages/ExperiencePage';
import LoginPage from './pages/LoginPage';
import ProjectDetailPage from './pages/ProjectDetailPage';
import ResearchDetailPage from './pages/ResearchDetailPage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/project/:id" element={<ProjectDetailPage />} />
        <Route path="/research/:id" element={<ResearchDetailPage />} />
        <Route
          path="/experience"
          element={
            <ProtectedRoute>
              <ExperiencePage />
            </ProtectedRoute>
          }
        />
        <Route path="*" element={<HomePage />} />
      </Routes>

      {/* Chatbot nổi Sen AI ở góc phải dưới mọi trang */}
      <SenChatWidget />
    </Router>
  );
}

export default App;