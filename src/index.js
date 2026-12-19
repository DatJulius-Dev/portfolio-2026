import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';

// Tối ưu kiểu chữ tiếng Việt, smooth scroll và thanh cuộn tối giản
const style = document.createElement('style');
style.textContent = `
  html {
    scroll-behavior: smooth;
    font-family: 'Be Vietnam Pro', system-ui, -apple-system, sans-serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
    text-rendering: optimizeLegibility;
  }

  ::-webkit-scrollbar {
    width: 6px;
    height: 6px;
  }

  ::-webkit-scrollbar-track {
    background: #020617;
  }

  ::-webkit-scrollbar-thumb {
    background: rgba(59, 130, 246, 0.35);
    border-radius: 9999px;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: rgba(59, 130, 246, 0.65);
  }
`;
document.head.append(style);

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);