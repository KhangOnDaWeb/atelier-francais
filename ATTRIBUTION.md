# Nguồn dữ liệu & Giấy phép (Sources & Attribution)

**Atelier Français** kết hợp hai nhóm dữ liệu từ vựng trong mục **Từ điển CEFR A1–C2**:

1. **72 mục từ "Tuyển chọn" (Featured)** — biên soạn riêng kèm bảng so sánh 3 sắc thái (*Familier · Courant · Soutenu*) và hướng dẫn cách đối đáp tự nhiên với người Pháp.
2. **~428 mục từ mở rộng chuẩn CEFR A1–C2** — được tổng hợp tự động bằng script [`scripts/build_dictionary.py`](scripts/build_dictionary.py) từ các nguồn dữ liệu mở dưới đây, kết hợp tính năng tra cứu trực tuyến Wiktionary cho các từ nằm ngoài bộ từ điển cục bộ.

---

## 1. FLELex / Beacco (Phân loại cấp độ CEFR A1–C2 & tần suất)

- **Đơn vị phát triển:** CENTAL (Centre de traitement automatique du langage), Université catholique de Louvain (UCLouvain)
- **Trang dự án:** https://cental.uclouvain.be/cefrlex/flelex/
- **Tệp sử dụng:** `FleLex_TT_Beacco.tsv`
- **Điều khoản sử dụng:** Miễn phí tải xuống và sử dụng cho mục đích nghiên cứu hoặc giảng dạy (*research or teaching*), yêu cầu trích dẫn bài báo gốc.
- **Trích dẫn khoa học bắt buộc:**
  - François, T., Gala, N., Watrin, P. & Fairon, C. (2014). *FLELex: a graded lexical resource for French foreign learners*. In Proceedings of the 9th International Conference on Language Resources and Evaluation (LREC 2014), Reykjavik, Iceland, 26–31 May.
  - Pintard, A. & François, T. (2020). *Combining expert knowledge with frequency information to infer CEFR levels for words*. In Proceedings of the 1st Workshop on Tools and Resources to Empower People with REAding DIfficulties (READI), pp. 85–92.

---

## 2. Wiktionary (Định nghĩa tiếng Việt, tiếng Anh, phiên âm IPA, ví dụ & Bảng chia động từ)

- **Nguồn:**
  - Wiktionary tiếng Pháp (bao gồm các trang `Conjugaison:français/*` cho bảng chia động từ 7 thì & IPA): https://fr.wiktionary.org/
  - Wiktionary tiếng Việt: https://vi.wiktionary.org/
  - Wiktionary tiếng Anh: https://en.wiktionary.org/
- **Giấy phép:** [Creative Commons Attribution-ShareAlike 4.0 International (CC BY-SA 4.0)](https://creativecommons.org/licenses/by-sa/4.0/)
- **Ghi chú nguồn bổ sung (tiếng Việt):** Nhiều mục từ Pháp–Việt trên `vi.wiktionary.org` được kế thừa từ **Free Vietnamese Dictionary Project (FVDP)** của Hồ Ngọc Đức (`{{R:FVDP}}`).
- **Tác giả:** Cộng đồng biên tập viên Wiktionary (xem lịch sử đóng góp tại liên kết từng mục từ trong ứng dụng).
- Theo điều khoản **CC BY-SA 4.0**, các tệp dữ liệu trích xuất tại thư mục `data/` (`dict-A1.json` – `dict-C2.json` và `verbs.json`) cũng được phát hành theo giấy phép **CC BY-SA 4.0** kèm liên kết trực tiếp về trang mục từ Wiktionary gốc.

---

## 3. Dịch vụ dịch trực tuyến tùy chọn (Trình dịch câu tự do)

- **MyMemory Translation API:** https://mymemory.translated.net/ (chỉ gọi khi người dùng chủ động bật tùy chọn *"Hỗ trợ dịch trực tuyến cho câu tự do"*).
