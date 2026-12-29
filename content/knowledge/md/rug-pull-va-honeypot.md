---
title: Rug pull, honeypot và cách kiểm tra một token
topic: token-scam
level: trung cấp
updated: 2026-12-29
---

# Rug pull, honeypot và cách kiểm tra một token

## Rug pull có những dạng nào

- **Rút thanh khoản**: đội dự án rút toàn bộ tiền khỏi pool, token không còn bán được.
- **Bán tháo**: đội dự án giữ phần lớn nguồn cung và bán hết khi giá lên.
- **In thêm token**: contract cho phép chủ dự án mint không giới hạn.
- **Rút qua cửa hậu**: contract có hàm cho phép chủ dự án lấy tiền người dùng đã gửi.
- **Bỏ dự án từ từ**: ngừng phát triển nhưng vẫn kêu gọi mua.

## Honeypot token

Honeypot cho bạn mua nhưng chặn bán. Giá chỉ tăng vì không ai bán được. Cách chặn thường gặp:

- Danh sách trắng: chỉ ví của đội dự án được bán.
- Thuế bán 99% hoặc bật thuế sau khi có nhiều người mua.
- Hàm tạm dừng giao dịch do chủ dự án điều khiển.
- Giới hạn bán bằng 0.

## Danh sách kiểm tra trước khi mua

1. **Địa chỉ contract** lấy từ nguồn chính thức, không tìm theo tên trên sàn phi tập trung.
2. **Mã nguồn đã xác minh** trên explorer.
3. **Quyền của chủ dự án**: có hàm mint, pause, blacklist, đổi thuế không? Quyền sở hữu đã bị từ bỏ hoặc nằm trong multisig có timelock chưa?
4. **Thanh khoản**: bao nhiêu, có khoá không, khoá tới khi nào, ai giữ LP token?
5. **Phân bổ người giữ**: vài ví giữ hơn nửa nguồn cung là rủi ro lớn.
6. **Thử bán**: mua một lượng nhỏ rồi bán lại ngay. Bán được hôm nay không đảm bảo bán được ngày mai.
7. **Đội ngũ và kiểm toán**: xem báo cáo trên trang của công ty kiểm toán, không xem file do dự án gửi.

## Hiểu đúng về kiểm toán (audit)

Một báo cáo audit cho biết phiên bản mã **đã xem xét** có những vấn đề gì tại thời điểm đó. Audit không chứng nhận rằng:

- Dự án trung thực.
- Mã đang chạy trên chain đúng là mã đã được audit.
- Token sẽ tăng giá.

Hãy kiểm tra phạm vi audit, commit được audit và các vấn đề còn ở trạng thái chưa xử lý.

## Dấu hiệu trong cách quảng bá

- Cam kết lợi nhuận cố định hoặc "không thể lỗ".
- Thưởng nhiều tầng khi mời người khác, giống mô hình đa cấp.
- Thúc ép mua trước giờ niêm yết.
- Xoá bình luận hỏi về contract hoặc thanh khoản.
- Người nổi tiếng quảng cáo nhưng không ghi rõ là được trả tiền.
