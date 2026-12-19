# My Portfolio CV — Huỳnh Hoàng Tiến Đạt (v5.0 Turbo)

Phiên bản **v5.0 Turbo** tối ưu hiệu năng 60fps, thiết kế logo monogram mới, sửa triệt để lỗi xoay chồng thẻ ở Tech Ecosystem, bổ sung bảng lệnh nhanh `Ctrl+K` và cập nhật chi tiết toàn bộ hành trình công tác.

## Những nâng cấp mới trong bản v5.0

1. **Tối ưu hiệu năng mượt mà 60fps**:
   - Loại bỏ hoàn toàn việc re-render toàn trang khi di chuyển chuột (`mousePos`) và khi gõ chữ (`HeroTypewriter` được cô lập riêng).
   - Thay thế các lớp `blur-[140px]` gây nặng GPU bằng `radial-gradient` thuần CSS và spotlight qua biến CSS (`--sx`, `--sy`).
   - Thanh điều hướng (Navbar) tối ưu gọn **1 dòng duy nhất** (`whitespace-nowrap`), không bị xuống dòng chữ.
2. **Logo SVG mới + Click quay về Trang chủ (`BrandLogo.jsx`)**:
   - Thiết kế mới logo monogram hình học **HD / HHTD.dev** sắc nét bằng SVG; nhấn vào tự động cuộn mượt lên đầu trang hoặc quay về Trang chủ từ mọi trang con.
3. **Sửa lỗi chồng thẻ kỹ năng ở Tech Ecosystem (`Ecosystem.jsx`)**:
   - Chuyển quỹ đạo sang hoạt ảnh CSS thuần GPU (`orbit-spin`), tự động tạm dừng mượt khi di chuột/chạm vào biểu tượng.
   - Hiển thị tên công nghệ và các thẻ kỹ năng con gọn gàng tại **Trung tâm Quỹ đạo (Central Core HUD)** — đảm bảo không bao giờ bị chồng chữ ở bất kỳ góc xoay nào.
4. **Cập nhật đầy đủ Kinh nghiệm thực tế**:
   - **UBND xã Tân Trụ** (Hiện tại).
   - **Avery Dennison — Xưởng HFE** (3 tháng — Data Analyst & Automation): viết code & tool **VBA Macro Excel**, xây dựng **Web tự động đánh báo cáo & kiểm tra trạng thái đơn hàng** cho xưởng HFE.
   - **ISOFH — 12 tháng Business Analyst (`25/07/2025 – 25/07/2026`)** chia rõ 4 bệnh viện:
     - **Bệnh viện Chợ Rẫy** (`25/07/2025 – 25/01/2026` — 6 tháng)
     - **Bệnh viện Từ Dũ** (`25/01/2026 – 25/04/2026` — 3 tháng)
     - **Bệnh viện Quốc tế Mắt Việt Nga** (`25/04/2026 – 25/06/2026` — 2 tháng)
     - **Bệnh viện 30/4 — Bộ Công An** (`25/06/2026 – 25/07/2026` — 1 tháng)
5. **Tiện ích chuyên nghiệp vượt trội**:
   - Bảng lệnh nhanh **`Ctrl + K`** (`CommandPalette.jsx`) tìm nhanh mục, đổi màu nền (`Auto | Xuân | Hạ | Thu | Đông`), mở Sen AI, sao chép Email/Zalo trong 1 chạm.
   - Thanh trạng thái trực tiếp trên Hero với đồng hồ Việt Nam (`GMT+7`) và nút sao chép Email nhanh.

## Chạy & Deploy lên Firebase Hosting

```bash
npm install
npm start
```

Deploy lên bản thật:

```bash
npm run build
firebase deploy --only hosting
```
