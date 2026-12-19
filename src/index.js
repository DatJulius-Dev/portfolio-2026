import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// --- PHẦN FIX THANH SCROLL ---
// Đoạn code này giúp ẩn thanh cuộn để Portfolio của một Full-stack Specialist 
// trông chuyên nghiệp và mượt mà hơn trên mọi trình duyệt.
const style = document.createElement('style');
style.textContent = `
  /* Ẩn thanh cuộn cho Chrome, Safari và Opera */
  ::-webkit-scrollbar {
    display: none;
  }
  /* Ẩn thanh cuộn cho IE, Edge và Firefox */
  html {
    -ms-overflow-style: none;  
    scrollbar-width: none;  
    scroll-behavior: smooth;
  }
`;
document.head.append(style);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);