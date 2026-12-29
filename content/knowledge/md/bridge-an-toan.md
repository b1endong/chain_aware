---
title: Dùng cầu nối cross-chain (bridge) an toàn
topic: bridge
level: trung cấp
updated: 2026-12-29
---

# Dùng cầu nối cross-chain (bridge) an toàn

## Bridge hoạt động thế nào

Coin trên chain A không thể tự sang chain B. Mô hình phổ biến là **khoá và đúc**:

1. Bạn gửi token vào contract trên chain A, token bị khoá.
2. Một nhóm xác nhận (validator, relayer hoặc bằng chứng mật mã) báo cho chain B.
3. Contract trên chain B đúc token đại diện cho bạn.
4. Khi đi ngược lại, token đại diện bị huỷ và token gốc được mở khoá.

Vì toàn bộ tài sản gốc nằm trong một contract, bridge là mục tiêu rất hấp dẫn.

## Các vụ tấn công lớn

| Bridge | Thời gian | Thiệt hại | Nguyên nhân |
|---|---|---|---|
| Ronin | 23/3/2022 | 173.600 ETH và 25,5 triệu USDC | Kẻ tấn công kiểm soát 5 trên 9 khoá validator |
| Wormhole | 2/2/2022 | 120.000 wETH | Bỏ qua bước kiểm tra chữ ký |
| Nomad | 1/8/2022 | Khoảng 190 triệu USD | Khởi tạo sai làm mọi thông điệp được coi là hợp lệ |
| Ronin | 6/8/2024 | Khoảng 12 triệu USD, đã được trả lại | Bản nâng cấp bỏ sót một biến khởi tạo |

Có hai nhóm nguyên nhân lặp lại: **quản lý khoá yếu** và **lỗi kiểm tra thông điệp**, trong đó nhiều lỗi xuất hiện ngay sau một lần nâng cấp.

## Chọn bridge

- Ưu tiên bridge chính thức được liệt kê trong tài liệu của chain đích.
- Tìm hiểu ai xác nhận thông điệp, có bao nhiêu bên và ngưỡng là bao nhiêu.
- Xem có giới hạn rút theo thời gian không. Trong vụ Ronin năm 2024, giới hạn rút đã giữ thiệt hại ở mức khoảng 12 triệu USD.
- Tránh dùng bridge trong vài ngày đầu sau một bản nâng cấp lớn.

## Các bước chuyển an toàn

1. Mở bridge từ link trong tài liệu chính thức của chain.
2. Kiểm tra chain nguồn, chain đích và địa chỉ nhận.
3. Chuyển thử một khoản nhỏ và chờ nhận được.
4. Chuẩn bị sẵn coin trả gas trên chain đích.
5. Chuyển phần còn lại, lưu tx hash của cả hai chain.
6. Thu hồi allowance đã cấp cho bridge nếu không dùng tiếp.

## Tiền chưa tới thì làm gì

- Bridge có thể mất từ vài phút đến nhiều ngày. Rút từ optimistic rollup qua bridge chính thức thường có thời gian thử thách khoảng 7 ngày.
- Tra tx hash trên trang theo dõi của bridge.
- Một số bridge cần bạn tự gửi giao dịch *claim* trên chain đích.
- Chỉ liên hệ hỗ trợ qua kênh trong tài liệu chính thức. Người nhắn riêng đề nghị "đồng bộ ví" là kẻ lừa đảo.

## Token đại diện không giống token gốc

Token qua bridge chỉ có giá trị khi bridge còn giữ tài sản gốc. Nếu bridge bị hack, token đại diện có thể mất giá dù ví bạn không bị xâm nhập. Không nên để tài sản dài hạn dưới dạng token đại diện của một bridge ít tên tuổi.
