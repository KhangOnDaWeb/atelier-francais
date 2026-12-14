# Atelier Français — Ứng dụng học tiếng Pháp (VI / EN / FR)

Ứng dụng web tĩnh (HTML / CSS / JavaScript thuần), chạy trực tiếp trên trình duyệt mà không cần cài đặt thư viện hay backend.

🌐 **Trang web trực tuyến (GitHub Pages):** https://khangondaweb.github.io/atelier-francais/
🪟 **Tải bản ứng dụng Windows (Tauri ~5–10 MB, chạy offline 100%):** https://github.com/KhangOnDaWeb/atelier-francais/releases/latest

## Tính năng chính
- **Dịch & Phân tích câu (VI / EN ↔ FR):** Dịch trực tiếp trên màn hình, nhấp vào từng từ tiếng Pháp để xem từ gốc, từ loại, hình thái chia và ngữ cảnh sử dụng; nhận diện cấu trúc ngữ pháp tiếng Pháp kèm gợi ý cách đáp lời.
- **Từ điển chuẩn quốc tế CEFR A1–C2 (500 từ + tra cứu trực tuyến Wiktionary):**
  - **72 mục từ Tuyển chọn** (12 từ/cấp độ A1–C2) có sẵn bảng so sánh 3 sắc thái (*Familier · Courant · Soutenu*) và cách đối đáp với người Pháp.
  - **428 mục từ mở rộng** tải theo từng cấp độ từ `data/dict-A1.json` – `data/dict-C2.json`, tổng hợp từ **FLELex / Beacco (UCLouvain)** và **Wiktionary (vi · en · fr)** với đầy đủ nghĩa Việt–Anh, phiên âm IPA, ví dụ và trích nguồn từng mục từ.
  - **Tra cứu trực tuyến Wiktionary:** Gõ bất kỳ từ tiếng Pháp nào ngoài 500 từ có sẵn để tra trực tiếp từ `vi.wiktionary.org` và `en.wiktionary.org` kèm liên kết nguồn.
- **Động từ & Chia thì theo chủ ngữ (30 động từ A1 cốt lõi + 49 động từ mở rộng + kéo động từ mới):**
  - Bảng chia 7 thì/thể (*Présent, Passé composé, Imparfait, Futur simple, Conditionnel, Subjonctif, Impératif*) theo đủ 6 ngôi chủ ngữ (`je`, `tu`, `il/elle/on`, `nous`, `vous`, `ils/elles`), kèm trợ động từ (`avoir`/`être`), phiên âm IPA và nút nghe từng ngôi.
  - 4 mức độ tự đánh giá sau khi học (*Chưa học · Mới làm quen · Đang nhớ · Thành thạo*) và bài luyện chia động từ (trắc nghiệm / tự gõ có bàn phím dấu tiếng Pháp).
  - Kéo bất kỳ động từ tiếng Pháp nào trực tiếp từ `fr.wiktionary.org` (`Conjugaison:français/*`) và lưu thêm vào kho động từ của bạn (`localStorage`).
- **Cấp độ & Đối đáp:** So sánh cách diễn đạt theo sắc thái trong các tình huống giao tiếp thực tế.
- **Ôn tập hằng ngày & Mini-game:** Flashcard lặp lại ngắt quãng (SRS), Ghép câu ngữ pháp, Thử thách Đối đáp và Nối cặp siêu tốc.
- **Song ngữ Việt / Anh & chế độ Sáng / Tối.**

## Ứng dụng Windows (Tauri v2)
- Tải trực tiếp bản cài đặt **`Atelier-Francais-Setup-Windows-x64.exe`** hoặc bản chạy ngay không cần cài **`Atelier-Francais-Portable-Windows-x64.exe`** tại mục [Releases](https://github.com/KhangOnDaWeb/atelier-francais/releases/latest) (tự động đóng gói bởi GitHub Actions trên `windows-latest`).
- Lần đầu mở trên Windows nếu hiện cảnh báo SmartScreen (*"Windows protected your PC"*), chọn **More info → Run anyway**.
- Tự build trên máy Windows (cần Node.js 22 + Rust + WebView2):
  ```bash
  cd desktop
  npm install
  npm run build
  ```

## Cách chạy bản web trên máy tính cá nhân

Mở Terminal / PowerShell trong thư mục `atelier-francais` và chạy một trong hai lệnh sau (khuyên dùng server cục bộ để trình duyệt tải được đầy đủ 500 từ và kho động từ từ thư mục `data/`):

- Với Python 3: `python3 -m http.server 8000` (Windows có thể dùng `py -m http.server 8000`)
- Hoặc với Node.js: `npx serve .`

Sau đó mở trình duyệt tại `http://localhost:8000`.

## Cập nhật hoặc mở rộng dữ liệu

Các script Python chuẩn (không cần cài thư viện ngoài):

```bash
python3 scripts/build_dictionary.py --target-imported 428
python3 scripts/build_verbs.py
```

## Cấu trúc thư mục
- `index.html` — Giao diện chính & hộp thoại Nguồn dữ liệu / Giấy phép
- `styles.css` — Hệ thống giao diện (hỗ trợ Sáng / Tối)
- `data.js` — Bộ ngôn ngữ VI/EN, 72 mục từ Tuyển chọn A1–C2, câu mẫu bài học, tình huống đối đáp và dữ liệu trò chơi
- `data/dict-A1.json` … `dict-C2.json` — 428 mục từ CEFR trích xuất từ FLELex & Wiktionary (CC BY-SA 4.0)
- `data/verbs.json` — 30 động từ A1 cốt lõi + 49 động từ mở rộng kèm bảng chia 7 thì & IPA từ `fr.wiktionary.org`
- `data/dict-manifest.json` — Thống kê & thông tin trích dẫn bộ dữ liệu
- `scripts/build_dictionary.py` & `scripts/build_verbs.py` — Script tạo bộ dữ liệu từ điển & động từ
- `translator.js` — Bộ dịch Việt/Anh ↔ Pháp, phân tích ngữ cảnh từ & nhận diện cấu trúc ngữ pháp tiếng Pháp
- `verbs.js` — Quản lý kho động từ, bảng chia thì theo chủ ngữ, đánh giá mức độ, bài luyện chia & kéo động từ mới từ Wiktionary
- `app.js` — Xử lý tương tác, tải từ điển theo cấp độ, tra cứu Wiktionary trực tuyến, phát âm tiếng Pháp, `localStorage` và các trò chơi
- `ATTRIBUTION.md` — Chi tiết nguồn dữ liệu, trích dẫn khoa học (FLELex) và giấy phép (CC BY-SA 4.0)

## Nguồn dữ liệu & Giấy phép
Xem đầy đủ trích dẫn học thuật (**FLELex / Beacco — UCLouvain**) và giấy phép (**Wiktionary — CC BY-SA 4.0**, **FVDP**) tại [`ATTRIBUTION.md`](ATTRIBUTION.md).
