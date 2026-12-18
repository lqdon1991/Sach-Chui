# Sách Chửi

> Đọc sách thì được khen, lười thì bị chửi.

Web app nhỏ để học tư duy phát triển bản thân mỗi ngày 1%: mỗi ngày một thẻ bài học (trích dẫn ngắn từ sách + giải thích + 1 việc 2 phút), điểm danh đọc sách, ôn lại thẻ cũ, giữ chuỗi ngày, và bị nhắc đọc bằng giọng Gen Z cà khịa.

App đang chạy dưới dạng Claude Artifact (riêng tư): https://claude.ai/artifact/E3JjdAxVpdyBxJtMuvomKE

## Tính năng
- Thẻ hôm nay: mỗi lần điểm danh mở 1 bài mới; hết bài thì quay sang ôn.
- Hỏi lại "hôm qua m hứa làm…, làm chưa?".
- Ôn 1 thẻ cũ kiểu flashcard (che 1 cụm từ), lịch ôn Leitner 1/3/7/14/30 ngày.
- Streak, chuỗi dài nhất, điểm thói quen 0–100 (lỡ 1 ngày chỉ giảm, không về 0, ý tưởng từ Loop Habit Tracker).
- Thẻ miễn tử: mỗi 7 ngày liền +1, tối đa 2, tự cứu chuỗi khi lỡ 1 ngày.
- Giọng nhắc 3 mức: Nhẹ / Gắt / Bố đời; đổi theo giờ đọc, tình trạng chuỗi và các mốc 3, 7, 14, 21, 30, 66, 100, 200, 365 ngày.
- Đồng hồ 2 phút, lịch 30 ngày, đường cong 1,01^n.

## Cấu trúc
- `index.html`: toàn bộ app (HTML/CSS/JS thuần, không build).
- `tests/e2e.js`: 22 kịch bản test bằng Playwright, có giả lập database.
- `docs/de-xuat-v1.md`: tóm tắt đề xuất đã duyệt.

## Dữ liệu
- Khi chạy trong Claude Artifact: lưu theo tài khoản qua `claude.use("db")`.
  - `progress/me`: `{days:{"YYYY-MM-DD":{c,n,p,at,did,r}}, rem, tone, rev:{cardId:{b,due}}}`
  - `cards/<id>`: thẻ do Mentor 21h thêm (id không bắt đầu bằng `b`; `b1`–`b11` có sẵn trong code).
- Mở file trực tiếp ngoài Claude: lưu trong `localStorage` của trình duyệt.

## Tuân thủ nội dung
Không nhắc thương hiệu hay sản phẩm, không hứa hẹn thu nhập, không tuyên bố sức khoẻ. Trích dẫn sách giữ ngắn, ghi rõ sách và chương; phần còn lại là diễn giải riêng.
