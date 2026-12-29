---
title: Gas, mempool và MEV
topic: transactions
level: trung cấp
updated: 2026-12-29
---

# Gas, mempool và MEV

## Phí giao dịch được tính thế nào

Phí = gas đã dùng × (base fee + priority fee).

- **Gas limit**: mức gas tối đa bạn cho phép. Phần không dùng được hoàn lại.
- **Base fee**: do giao thức quyết định theo độ đông của mạng.
- **Priority fee**: phần thưởng để được xử lý sớm.
- **Max fee**: tổng giá tối đa bạn chấp nhận trên mỗi đơn vị gas.

Giao dịch thất bại vẫn mất phí, vì mạng đã thực hiện tính toán.

## Giao dịch bị kẹt

Giao dịch có phí quá thấp sẽ nằm chờ. Các giao dịch sau của cùng ví cũng chờ theo vì nonce phải theo thứ tự.

Cách xử lý:

1. **Tăng tốc**: gửi lại cùng nonce, cùng nội dung, phí cao hơn.
2. **Huỷ**: gửi giao dịch 0 đồng cho chính mình với cùng nonce và phí cao hơn.

Không thể huỷ giao dịch đã vào khối. Dịch vụ nhận "huỷ giao dịch đã xác nhận" là lừa đảo.

## Mempool là nơi công khai

Bot theo dõi mempool và phản ứng trong mili giây. Lợi nhuận thu được nhờ sắp xếp, chèn hoặc loại bỏ giao dịch gọi là **MEV**.

### Tấn công kẹp (sandwich)

1. Bạn gửi lệnh đổi token với độ trượt giá cho phép 5%.
2. Bot mua trước, đẩy giá lên.
3. Lệnh của bạn khớp ở giá xấu, gần sát mức 5%.
4. Bot bán ngay sau đó và lấy phần chênh lệch.

## Giảm thiệt hại từ MEV

- Đặt độ trượt giá thấp, khoảng 0,1% đến 0,5% với cặp thanh khoản lớn.
- Chia nhỏ lệnh lớn.
- Dùng RPC riêng tư hoặc sàn có cơ chế đấu giá theo lô.
- Tránh token thanh khoản thấp.

## Vì sao không cứu được ví đã lộ khoá bằng cách nạp gas

Khi private key lộ, kẻ gian thường gắn bot sweeper. Bạn gửi coin vào để trả gas thì bot lấy đi ngay trong khối đó.

Cách xử lý là gộp việc nạp gas và rút tài sản vào một gói giao dịch gửi riêng tư, không qua mempool công khai. Việc này cần người có chuyên môn. Hãy tìm nhóm hỗ trợ có uy tín trong cộng đồng bảo mật và **không** đưa seed phrase cho người nhắn tin trước.

## Bẫy "ví có sẵn tiền"

Kẻ gian cố ý công khai seed phrase của một ví có token giá trị nhưng không có coin để trả gas. Người tham lam nạp gas vào để rút token, và bot lấy số gas đó. Nếu ai đó "vô tình" để lộ seed phrase cho bạn, đó là bẫy.
