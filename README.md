# Atelier Français — Ứng dụng học tiếng Pháp (VI / EN / FR)

Ứng dụng web tĩnh (HTML / CSS / JavaScript thuần), chạy trực tiếp trên trình duyệt mà không cần cài đặt thư viện hay backend.

🌐 **Trang web trực tuyến (GitHub Pages):** https://khangondaweb.github.io/atelier-francais/

## Tính năng chính
- **Dịch & Phân tích câu (VI / EN ↔ FR):** Dịch trực tiếp trên màn hình, nhấp vào từng từ tiếng Pháp để xem từ gốc, từ loại, hình thái chia và ngữ cảnh sử dụng; nhận diện cấu trúc ngữ pháp tiếng Pháp kèm gợi ý cách đáp lời.
- **Từ điển chuẩn quốc tế CEFR A1–C2 (500 từ + tra cứu trực tuyến Wiktionary):**
  - **72 mục từ Tuyển chọn** (12 từ/cấp độ A1–C2) có sẵn bảng so sánh 3 sắc thái (*Familier · Courant · Soutenu*) và cách đối đáp với người Pháp.
  - **428 mục từ mở rộng** tải theo từng cấp độ từ `data/dict-A1.json` – `data/dict-C2.json`, tổng hợp từ **FLELex / Beacco (UCLouvain)** và **Wiktionary (vi · en · fr)** với đầy đủ nghĩa Việt–Anh, phiên âm IPA, ví dụ và trích nguồn từng mục từ.
  - **Tra cứu trực tuyến Wiktionary:** Gõ bất kỳ từ tiếng Pháp nào ngoài 500 từ có sẵn để tra trực tiếp từ `vi.wiktionary.org` và `en.wiktionary.org` kèm liên kết nguồn.
- **Cấp độ & Đối đáp:** So sánh cách diễn đạt theo sắc thái trong các tình huống giao tiếp thực tế.
- **Ôn tập hằng ngày & Mini-game:** Flashcard lặp lại ngắt quãng (SRS), Ghép câu ngữ pháp, Thử thách Đối đáp và Nối cặp siêu tốc.
- **Song ngữ Việt / Anh & chế độ Sáng / Tối.**

## Cách chạy trên máy tính cá nhân

Mở Terminal / PowerShell trong thư mục `atelier-francais` và chạy một trong hai lệnh sau (khuyên dùng server cục bộ để trình duyệt tải được đầy đủ 500 từ từ thư mục `data/`):

- Với Python 3: `python3 -m http.server 8000` (Windows có thể dùng `py -m http.server 8000`)
- Hoặc với Node.js: `npx serve .`

Sau đó mở trình duyệt tại `http://localhost:8000`.

## Cập nhật hoặc mở rộng bộ từ điển

Script Python chuẩn (không cần cài thư viện ngoài) dùng để tái tạo hoặc đổi số lượng từ:

```bash
python3 scripts/build_dictionary.py --target-imported 428
```

## Cấu trúc thư mục
- `index.html` — Giao diện chính & hộp thoại Nguồn dữ liệu / Giấy phép
- `styles.css` — Hệ thống giao diện (hỗ trợ Sáng / Tối)
- `data.js` — Bộ ngôn ngữ VI/EN, 72 mục từ Tuyển chọn A1–C2, câu mẫu bài học, tình huống đối đáp và dữ liệu trò chơi
- `data/dict-A1.json` … `dict-C2.json` — 428 mục từ CEFR trích xuất từ FLELex & Wiktionary (CC BY-SA 4.0)
- `data/dict-manifest.json` — Thống kê & thông tin trích dẫn bộ dữ liệu
- `scripts/build_dictionary.py` — Script tạo bộ dữ liệu từ điển mở
- `translator.js` — Bộ dịch Việt/Anh ↔ Pháp, phân tích ngữ cảnh từ & nhận diện cấu trúc ngữ pháp tiếng Pháp
- `app.js` — Xử lý tương tác, tải từ điển theo cấp độ, tra cứu Wiktionary trực tuyến, phát âm tiếng Pháp, `localStorage` và các trò chơi
- `ATTRIBUTION.md` — Chi tiết nguồn dữ liệu, trích dẫn khoa học (FLELex) và giấy phép (CC BY-SA 4.0)

## Nguồn dữ liệu & Giấy phép
Xem đầy đủ trích dẫn học thuật (**FLELex / Beacco — UCLouvain**) và giấy phép (**Wiktionary — CC BY-SA 4.0**, **FVDP**) tại [`ATTRIBUTION.md`](ATTRIBUTION.md).
