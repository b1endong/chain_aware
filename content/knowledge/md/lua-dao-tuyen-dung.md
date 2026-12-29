---
title: Lừa đảo tuyển dụng nhắm vào người làm Web3
topic: social-engineering
level: cơ bản
updated: 2026-12-29
---

# Lừa đảo tuyển dụng nhắm vào người làm Web3

## Vì sao hình thức này hiệu quả

Người tìm việc sẵn sàng mở file, cài phần mềm và làm theo hướng dẫn để không mất cơ hội. Trao đổi kéo dài nhiều ngày nên nạn nhân tin tưởng dần. Một máy công ty bị nhiễm có thể mở đường vào hệ thống lớn hơn nhiều.

Vụ Ronin năm 2022 bắt đầu từ việc một nhân viên bị spear-phishing. Theo báo The Block, mồi nhử là một lời mời làm việc giả với mức lương cao kèm tài liệu chứa mã độc.

## Các kịch bản thường gặp

### Bài test kỹ thuật
Nhà tuyển dụng gửi repo và yêu cầu chạy để "sửa lỗi" hoặc "đánh giá". Mã độc nằm trong script `postinstall`, trong file cấu hình hoặc trong một package phụ thuộc lạ.

### Phần mềm họp giả
Bạn nhận link họp dẫn tới trang giống Zoom hoặc Teams, báo lỗi âm thanh và yêu cầu tải "bản cập nhật".

### Dán lệnh vào terminal
Trang phỏng vấn báo lỗi camera và hướng dẫn copy một dòng lệnh để sửa. Dòng lệnh đó tải mã độc về máy.

### Tài liệu mô tả công việc
File PDF hoặc file nén có mật khẩu chứa mã độc, hoặc là file chạy đội lốt PDF với phần mở rộng kép như `.pdf.exe`.

### Nhân viên giả
Chiều ngược lại cũng xảy ra: kẻ gian dùng danh tính giả để xin vào làm từ xa, rồi lấy quyền truy cập từ bên trong.

## Dấu hiệu cảnh báo

- Mức lương cao bất thường, quy trình phỏng vấn rất nhanh.
- Chuyển sớm từ LinkedIn sang Telegram hoặc WhatsApp.
- Email từ tên miền gần giống tên công ty.
- Yêu cầu chạy mã trên **máy thật**, không chấp nhận máy ảo.
- Hối thúc hoàn thành trong vài giờ.
- Yêu cầu bạn kết nối ví để "nhận lương thử" hoặc "xác minh kinh nghiệm on-chain".

## Cách làm an toàn

1. Tìm vị trí tuyển dụng trên trang chính thức của công ty.
2. Liên hệ công ty qua kênh công khai để xác nhận người tuyển dụng.
3. Đọc `package.json`, các script và file cấu hình trước khi cài bất cứ thứ gì.
4. Chạy mã trong máy ảo không đăng nhập tài khoản và không có ví.
5. Không dùng máy công ty để phỏng vấn nơi khác.
6. Không bao giờ dán lệnh từ website vào terminal khi chưa hiểu lệnh đó.

## Nếu đã chạy mã đáng ngờ

1. Ngắt mạng máy đó ngay.
2. Dùng **máy khác** để chuyển tài sản sang ví có seed phrase mới.
3. Đăng xuất mọi phiên và đổi mật khẩu, bắt đầu từ email, GitHub và npm. Mã độc thường lấy cookie nên chỉ đổi mật khẩu là chưa đủ.
4. Thay khoá SSH, token API và khoá deploy.
5. Báo ngay cho đội bảo mật nếu liên quan tới máy hoặc tài khoản công ty.
6. Cài lại hệ điều hành trước khi dùng tiếp.
