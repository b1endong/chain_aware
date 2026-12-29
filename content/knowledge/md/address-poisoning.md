---
title: Address poisoning - đầu độc lịch sử giao dịch
topic: address-poisoning
level: cơ bản
updated: 2026-12-29
---

# Address poisoning: đầu độc lịch sử giao dịch

## Cách tấn công diễn ra

1. Kẻ gian theo dõi blockchain và thấy bạn vừa gửi tiền tới địa chỉ A.
2. Chúng dùng máy tính tạo hàng loạt địa chỉ cho tới khi có địa chỉ B trùng vài ký tự đầu và cuối với A.
3. Chúng gửi vào ví bạn một giao dịch rất nhỏ, giao dịch 0 đồng hoặc token giả trùng tên, xuất phát từ B.
4. B nằm ngay đầu lịch sử giao dịch của bạn. Ví rút gọn địa chỉ thành dạng `0x1a2b…9f8e` nên A và B trông giống hệt nhau.
5. Lần sau bạn copy địa chỉ từ lịch sử và gửi tiền cho B.

Kẻ gian không cần xâm nhập ví của bạn. Việc nhận giao dịch rác **không** làm mất tiền, chỉ việc copy nhầm mới gây mất tiền.

## Vụ 1.155 WBTC tháng 5/2024

Đầu tháng 5/2024, một người dùng gửi thử một khoản nhỏ tới ví mới của mình. Ngay sau đó, kẻ gian gửi một giao dịch bắt chước từ địa chỉ gần giống. Khi chuyển khoản lớn, nạn nhân copy nhầm và mất 1.155 WBTC, trị giá khoảng 68 đến 71 triệu USD tuỳ thời điểm tính giá.

Sau nhiều ngày thương lượng qua tin nhắn on-chain, kẻ gian trả lại gần như toàn bộ. Đây là ngoại lệ hiếm gặp.

Bài học đáng chú ý: nạn nhân **đã gửi thử trước**. Gửi thử chỉ có ích nếu lần gửi thật dùng đúng địa chỉ đã thử, lấy từ sổ địa chỉ chứ không lấy từ lịch sử.

## Vì sao kiểm tra đầu và cuối là chưa đủ

Tạo địa chỉ trùng 4 ký tự đầu và 4 ký tự cuối cần khoảng 4,3 tỷ lần thử (16 mũ 8), máy tính có card đồ hoạ làm được rất nhanh. Mỗi ký tự kiểm tra thêm ở **giữa** làm khối lượng tính toán tăng 16 lần.

## Cách phòng tránh

- Lưu địa chỉ hay dùng vào sổ địa chỉ của ví và đặt tên rõ ràng.
- Không copy địa chỉ từ lịch sử giao dịch.
- Lấy địa chỉ từ nguồn gốc: màn hình nhận tiền của ví đích hoặc trang nạp của sàn.
- Với khoản lớn, so toàn bộ 40 ký tự trên màn hình ví cứng.
- Dùng tên miền như ENS cho người quen, nhưng vẫn kiểm tra địa chỉ mà tên đó trỏ tới.
- Bật bộ lọc ẩn giao dịch rác trong ví và block explorer.

## Phân biệt với clipboard hijacker

| | Address poisoning | Clipboard hijacker |
|---|---|---|
| Nguồn gốc | Giao dịch rác trên blockchain | Mã độc trên máy của bạn |
| Địa chỉ bị sai từ lúc nào | Ngay khi bạn copy | Khi bạn dán |
| Cách phát hiện | So với sổ địa chỉ | So địa chỉ vừa dán với bản gốc |
| Cần xử lý thiết bị | Không | Có, máy đã nhiễm mã độc |
