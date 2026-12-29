---
title: Rủi ro khi dùng DeFi
topic: defi
level: trung cấp
updated: 2026-12-29
---

# Rủi ro khi dùng DeFi

DeFi thay ngân hàng bằng smart contract. Bạn không cần tin vào một tổ chức nhưng phải tin vào mã, vào dữ liệu giá và vào những người có quyền nâng cấp.

## Rủi ro smart contract

Lỗi trong mã có thể làm mất toàn bộ tiền gửi dù bạn không làm gì sai. Ngày 13/3/2023, Euler Finance mất khoảng 197 triệu USD vì hàm `donateToReserves` không kiểm tra khả năng thanh toán của tài khoản sau khi gọi. Giao thức này đã được audit nhiều lần trước đó. Phần lớn tiền sau đó được trả lại.

Giảm rủi ro bằng cách chia tiền ra nhiều giao thức, ưu tiên giao thức hoạt động lâu, có bug bounty và có giới hạn tiền gửi.

## Rủi ro oracle

Oracle cung cấp giá cho giao thức cho vay. Nếu giao thức lấy giá từ một pool nhỏ, kẻ tấn công có thể đẩy giá lên trong một giao dịch, thế chấp token bị thổi giá rồi vay tài sản thật.

Dấu hiệu tốt: dùng oracle tổng hợp nhiều nguồn, có giá trung bình theo thời gian và có cơ chế dừng khi giá lệch mạnh.

## Rủi ro thanh lý

Khi vay, bạn thế chấp nhiều hơn số vay. Nếu giá tài sản thế chấp giảm dưới ngưỡng, bất kỳ ai cũng có thể thanh lý và bạn mất thêm phí phạt.

Ví dụ: thế chấp 1.000 USD, vay 600 USD, ngưỡng thanh lý 80%. Vị thế bị thanh lý khi tài sản thế chấp còn 750 USD, tức là giảm 25%.

- Giữ khoảng cách an toàn, không vay sát hạn mức.
- Đặt cảnh báo giá.
- Chuẩn bị sẵn tiền để trả bớt nợ, vì khi thị trường giảm mạnh phí gas cũng tăng.

## Tổn thất tạm thời (impermanent loss)

Khi góp hai token vào pool, tỷ lệ token thay đổi theo giá. Nếu giá một token tăng gấp đôi so với token còn lại, giá trị phần góp thấp hơn khoảng 5,7% so với việc chỉ giữ hai token. Nếu tăng gấp 4 lần, mức chênh khoảng 20%.

Phí giao dịch có thể bù phần này, nhưng không có gì đảm bảo.

## Rủi ro stablecoin mất neo

| Loại | Cơ chế giữ giá | Rủi ro chính |
|---|---|---|
| Bảo chứng bằng tiền pháp định | Dự trữ tiền và trái phiếu | Bên phát hành, ngân hàng, đóng băng địa chỉ |
| Thế chấp bằng crypto | Thế chấp dư | Giá thế chấp giảm nhanh |
| Thuật toán | Cơ chế cung cầu với token khác | Vòng xoáy sụp đổ, như UST tháng 5/2022 |

## Rủi ro quản trị và nâng cấp

Nhiều giao thức dùng proxy, cho phép đổi logic. Hãy tìm hiểu ai giữ quyền nâng cấp, có multisig không và có timelock không. Timelock cho người dùng thời gian rút tiền trước khi thay đổi có hiệu lực.

## Lợi suất cao đến từ đâu

Hãy hỏi ai đang trả lợi suất đó. Nguồn hợp lý gồm phí giao dịch, lãi của người vay hoặc phần thưởng staking. Nếu lợi suất chỉ đến từ token mới in ra hoặc tiền của người gửi sau, nó không bền vững.
