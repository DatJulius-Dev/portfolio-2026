# My Portfolio CV (Recovered Source Code)

Toàn bộ mã nguồn React gốc (20 tệp trong `src/`) và 3 tệp PDF nghiên cứu (`public/assets/pdfs/`) được trích xuất nguyên bản từ bản deploy `https://my-portfolio-cv-fd415.web.app/`.

## Hướng dẫn chạy local

```bash
npm install
npm start
```

## Build & Deploy lại lên Firebase Hosting

```bash
npm run build
firebase deploy --only hosting
```

## Lưu ý nhanh khi nâng cấp
1. **Lỗi thiếu import trong `src/services/authService.js`**: `systemLog` và `syncUserToDb` đang gọi `addDoc`, `collection`, `serverTimestamp` nhưng chưa import từ `firebase/firestore` — bạn nên bổ sung vào dòng import.
2. **Tắt Source Map khi deploy production**: Script `build` trong `package.json` đã thêm sẵn `GENERATE_SOURCEMAP=false` để tránh lộ toàn bộ mã nguồn gốc trên bản public.
3. **Tailwind CSS**: Hiện đang dùng Play CDN (`cdn.tailwindcss.com`) trong `public/index.html`; khi nâng cấp bạn có thể cài Tailwind qua PostCSS/Vite để tải nhanh và tối ưu bundle hơn.
