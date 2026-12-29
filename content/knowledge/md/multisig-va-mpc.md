---
title: Multisig và MPC cho nhóm và doanh nghiệp
topic: multisig
level: nâng cao
updated: 2026-12-29
---

# Multisig và MPC cho nhóm và doanh nghiệp

## Vấn đề cần giải quyết

Một ví chỉ có một khoá là điểm lỗi duy nhất. Người giữ khoá có thể bị lừa, mất thiết bị, nghỉ việc hoặc cố ý lấy tiền. Multisig và MPC đều yêu cầu nhiều người tham gia trước khi tiền rời ví.

## So sánh

| Tiêu chí | Multisig | MPC |
|---|---|---|
| Cách hoạt động | Smart contract kiểm tra đủ M trong N chữ ký | Các bên giữ phần khoá và cùng tính ra một chữ ký |
| Trên blockchain | Thấy rõ ai đã ký | Giống giao dịch của ví thường |
| Phí gas | Cao hơn vì contract kiểm tra nhiều chữ ký | Như giao dịch thường |
| Hỗ trợ nhiều chain | Phải triển khai contract trên từng chain | Dễ hơn |
| Đổi người ký | Giao dịch thay owner, địa chỉ ví giữ nguyên | Tái chia phần khoá, tuỳ nhà cung cấp |
| Phụ thuộc | Contract mã nguồn mở | Thường phụ thuộc phần mềm của nhà cung cấp |
| Kiểm toán | Dễ, nhật ký nằm trên blockchain | Cần nhật ký từ hệ thống MPC |

## Chọn ngưỡng ký

- **2/3**: phù hợp nhóm nhỏ. Mất một khoá vẫn hoạt động được, lộ một khoá chưa mất tiền.
- **3/5**: phù hợp quỹ của công ty. Chịu được mất hai khoá.
- **Tránh N/N** như 2/2 hoặc 3/3: mất một khoá là khoá luôn quỹ.
- **Tránh 1/N**: không khác gì ví một khoá, thậm chí có nhiều điểm bị tấn công hơn.

Không để một người giữ hai khoá. Khi đó ví 2/3 thực chất trở thành ví một người.

## Đa dạng hoá người ký

Nếu mọi người ký dùng cùng loại máy, cùng tiện ích và cùng mạng văn phòng thì một mã độc có thể hạ tất cả. Nên phân tán theo:

- Loại ví cứng và hệ điều hành.
- Địa điểm địa lý.
- Phòng ban, để người đề xuất chi không tự duyệt.

## Bài học: đủ chữ ký vẫn mất tiền

Trong vụ Bybit (tháng 2/2025) và Radiant Capital (tháng 10/2024), kẻ tấn công không cần đánh cắp khoá. Họ khiến người ký thấy một giao dịch bình thường trên màn hình, trong khi thiết bị nhận dữ liệu khác. Mỗi người đều tin rằng người khác đã kiểm tra.

Vì vậy mỗi người ký phải **tự kiểm tra độc lập**:

1. Đọc giao dịch trên giao diện multisig: địa chỉ đích, số tiền, hàm được gọi, loại thao tác (`call` hay `delegatecall`).
2. Tính lại hash giao dịch bằng công cụ khác, trên máy khác.
3. So hash đó với hash trên màn hình ví cứng.
4. Xác nhận mục đích qua kênh khác, ví dụ gọi điện cho người đề xuất.
5. Từ chối nếu có `delegatecall` tới địa chỉ lạ, vì thao tác này có thể thay toàn bộ logic của ví.

## Danh sách vận hành

- [ ] Có văn bản ghi ai là người ký và ai là người thay thế.
- [ ] Thay người ký trong 24 giờ sau khi có người nghỉ việc.
- [ ] Dùng ví ký riêng, không dùng ví này để thử dApp.
- [ ] Có hạn mức nhỏ cho chi tiêu thường ngày và timelock cho khoản lớn.
- [ ] Diễn tập mất một khoá ít nhất mỗi năm một lần.
