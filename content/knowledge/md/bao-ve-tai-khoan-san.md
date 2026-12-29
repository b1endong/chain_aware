---
title: Bảo vệ tài khoản sàn, email và số điện thoại
topic: account-security
level: cơ bản
updated: 2026-12-29
---

# Bảo vệ tài khoản sàn, email và số điện thoại

## Email là chìa khoá của mọi tài khoản

Ai vào được email của bạn thì có thể đặt lại mật khẩu của sàn. Hãy bảo vệ email trước, sàn sau.

- Dùng email riêng cho sàn, không công khai địa chỉ này.
- Kiểm tra quy tắc chuyển tiếp thư. Kẻ gian hay tạo quy tắc tự xoá email cảnh báo.
- Xem danh sách thiết bị đang đăng nhập mỗi tháng.

## So sánh các loại xác thực hai lớp

| Phương thức | Chống SIM swap | Chống phishing | Ghi chú |
|---|---|---|---|
| SMS OTP | Không | Không | Chỉ dùng khi không có lựa chọn khác |
| Ứng dụng tạo mã (TOTP) | Có | Không | Trang giả vẫn có thể hỏi mã rồi dùng ngay |
| Thông báo đẩy | Có | Yếu | Dễ bấm nhầm khi bị gửi dồn dập |
| Passkey | Có | Có | Gắn với đúng tên miền |
| Khoá bảo mật vật lý | Có | Có | Nên có hai khoá, một khoá dự phòng |

Không lưu mã khôi phục 2FA trong chính email cần bảo vệ.

## SIM swap

Kẻ gian thuyết phục nhà mạng cấp lại SIM của bạn hoặc dùng giấy tờ giả để chuyển số. Dấu hiệu: điện thoại đột ngột **mất sóng** dù đang ở nơi có sóng tốt.

Phải làm ngay:

1. Dùng Wi-Fi hoặc điện thoại khác gọi nhà mạng để khoá SIM.
2. Đăng nhập sàn từ thiết bị tin cậy và khoá tính năng rút tiền.
3. Đổi mật khẩu email, xoá số điện thoại khỏi phương thức khôi phục.
4. Kiểm tra lịch sử rút tiền và báo cho sàn.

## Cài đặt nên bật trên sàn

- [ ] Passkey hoặc khoá vật lý cho đăng nhập và rút tiền.
- [ ] Danh sách trắng địa chỉ rút, có thời gian chờ khi thêm địa chỉ mới.
- [ ] Mã chống phishing hiện trong email của sàn.
- [ ] Thông báo khi có đăng nhập hoặc lệnh rút.
- [ ] Khoá API chỉ có quyền đọc, hoặc giới hạn theo IP và không có quyền rút.

## Giữ trên sàn hay tự giữ

| | Trên sàn | Tự giữ |
|---|---|---|
| Quên mật khẩu | Khôi phục được | Mất seed phrase là mất tài sản |
| Sàn phá sản hoặc bị hack | Có thể mất | Không ảnh hưởng |
| Bị lừa ký approval | Không áp dụng | Có thể mất |
| Phù hợp với | Số tiền giao dịch thường xuyên | Lưu trữ dài hạn, người đã học kỹ |

Không có lựa chọn đúng cho mọi người. Nhiều người giữ phần giao dịch trên sàn và phần còn lại trong ví cứng.

## Cuộc gọi giả danh nhân viên sàn

Kẻ gian gọi điện báo "tài khoản của bạn đang bị rút tiền" và hướng dẫn chuyển sang "ví an toàn", đôi khi cho sẵn seed phrase để bạn nhập. Sàn thật không bao giờ yêu cầu bạn chuyển tiền tới ví khác. Hãy cúp máy rồi tự mở ứng dụng của sàn để kiểm tra.
