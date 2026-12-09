# Atelier Français — Ứng dụng học tiếng Pháp (VI / EN / FR)

Ứng dụng web tĩnh (HTML / CSS / JavaScript thuần), chạy hoàn toàn trên trình duyệt mà không cần cài đặt thư viện hay backend.

## Cách chạy trên máy tính cá nhân

### Cách 1: Mở trực tiếp (Nhanh nhất)
1. Giải nén file `atelier-francais.zip`.
2. Nhấp đúp vào file `index.html` để mở bằng Chrome, Edge, Firefox hoặc Safari.
3. Toàn bộ dữ liệu từ điển A1–C2, phân tích ngữ pháp, Flashcard và mini-game chạy ngay cả khi **không có mạng**.
   *(Nếu có mạng, bạn có thể bật tùy chọn **"Hỗ trợ dịch trực tuyến cho câu tự do"** trong tab Dịch để dịch thêm các câu tự do dài.)*

### Cách 2: Chạy bằng server cục bộ (Khuyên dùng nếu muốn trải nghiệm mượt nhất)
Mở Terminal / PowerShell trong thư mục `atelier-francais` và chạy một trong hai lệnh sau:
- Với Python 3: `python3 -m http.server 8000` (Windows có thể dùng `py -m http.server 8000`)
- Hoặc với Node.js: `npx serve .`

Sau đó mở trình duyệt tại `http://localhost:8000`.

## Cấu trúc thư mục
- `index.html` — Giao diện chính
- `styles.css` — Hệ thống giao diện (hỗ trợ Sáng / Tối)
- `data.js` — Bộ ngôn ngữ VI/EN, 72 từ vựng CEFR A1–C2, câu mẫu bài học, tình huống đối đáp và dữ liệu trò chơi
- `translator.js` — Bộ dịch Việt/Anh ↔ Pháp, phân tích ngữ cảnh từ & nhận diện cấu trúc ngữ pháp tiếng Pháp
- `app.js` — Xử lý tương tác, phát âm tiếng Pháp, lưu tiến độ (`localStorage`) và các trò chơi

## Đưa lên mạng (tùy chọn, miễn phí)
Vì là web tĩnh 100%, bạn có thể kéo-thả thư mục `atelier-francais` lên **Netlify Drop** hoặc đẩy lên **GitHub Pages** để mở học từ cả điện thoại và máy tính.
