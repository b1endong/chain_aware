---
title: Ví cứng - chọn mua, thiết lập và sử dụng an toàn
topic: hardware-wallet
level: cơ bản
updated: 2026-12-29
---

# Ví cứng: chọn mua, thiết lập và sử dụng an toàn

## Ví cứng bảo vệ được gì và không bảo vệ được gì

Ví cứng giữ private key bên trong thiết bị và ký ngay tại đó. Máy tính chỉ nhận chữ ký, không bao giờ thấy khoá.

| Tình huống | Ví cứng có giúp không |
|---|---|
| Máy tính nhiễm mã độc đánh cắp tệp ví | Có, khoá không nằm trên máy |
| Mã độc tráo địa chỉ nhận trên màn hình máy tính | Có, nếu bạn đối chiếu địa chỉ trên màn hình thiết bị |
| Bạn nhập seed phrase vào trang web giả | Không |
| Bạn bấm xác nhận một approval độc hại | Không |
| Người khác tìm thấy tờ giấy ghi seed phrase | Không, trừ khi có dùng passphrase |

## Mua ở đâu

1. Mua trực tiếp từ hãng hoặc nhà phân phối được hãng liệt kê trên trang chính thức.
2. Không mua hàng đã qua sử dụng, hàng "đã cài sẵn" hoặc hàng tặng kèm sự kiện.
3. Khi nhận hàng, kiểm tra hộp và dùng tính năng xác thực thiết bị trong ứng dụng của hãng.

> Thiết bị mới **không bao giờ** kèm sẵn seed phrase. Nếu trong hộp có thẻ ghi sẵn 24 từ và hướng dẫn "dùng cụm từ này để kích hoạt", người bán đã biết seed phrase và sẽ rút tiền khi bạn nạp vào.

## Thiết lập lần đầu

1. Tải ứng dụng quản lý từ trang chính thức của hãng, tự gõ địa chỉ trang.
2. Cập nhật firmware trước khi tạo ví.
3. Chọn tạo ví mới để thiết bị tự sinh seed phrase.
4. Chép tay từng từ hiển thị trên **màn hình thiết bị**. Không chụp ảnh, không đọc to khi có loa thông minh hoặc camera gần đó.
5. Đặt PIN không trùng ngày sinh hay PIN thẻ ngân hàng.
6. Gửi thử một khoản nhỏ vào ví, xoá thiết bị rồi khôi phục từ bản ghi. Nếu địa chỉ hiện lại đúng, bản sao lưu dùng được.
7. Chuyển phần tài sản còn lại sau khi bước 6 thành công.

## Passphrase: khi nào nên dùng

Passphrase tạo thêm một lớp bảo vệ: người có tờ giấy 24 từ vẫn chưa mở được ví. Đổi lại có hai rủi ro:

- Thiết bị không báo sai passphrase. Gõ nhầm một ký tự sẽ mở ra một ví trống khác và dễ làm bạn tưởng mất tiền.
- Quên passphrase là mất tài sản, dù còn đủ 24 từ.

Chỉ dùng khi bạn có cách lưu passphrase ở nơi **khác** với nơi lưu seed phrase.

## Thói quen khi ký

- Đọc nội dung trên màn hình thiết bị, không đọc trên màn hình máy tính.
- Đối chiếu toàn bộ địa chỉ nhận với khoản lớn.
- Tắt blind signing. Chỉ bật tạm khi thật sự hiểu giao dịch, rồi tắt lại.
- Không để ví cứng cắm sẵn vào máy tính.

## Thiết bị hỏng, mất hoặc hãng đóng cửa

Tài sản nằm trên blockchain, không nằm trong thiết bị. Vì seed phrase theo chuẩn BIP-39 nên bạn có thể khôi phục trên thiết bị của hãng khác, miễn là hỗ trợ cùng chuẩn và cùng derivation path.

Nếu thiết bị bị **mất cắp**, PIN chỉ giúp bạn có thêm thời gian. Hãy khôi phục trên thiết bị mới, tạo seed phrase mới và chuyển tài sản sang.
