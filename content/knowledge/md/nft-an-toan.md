---
title: An toàn khi mua, bán và mint NFT
topic: nft
level: cơ bản
updated: 2026-12-29
---

# An toàn khi mua, bán và mint NFT

## Các kiểu lừa đảo NFT thường gặp

### Mint giả
Trang mint yêu cầu `setApprovalForAll` hoặc Permit. Việc mint chỉ cần một giao dịch gọi hàm mint, có thể kèm coin gốc để trả giá mint. Nó không cần quyền trên tài sản bạn đang có.

### Bộ sưu tập nhái
Kẻ gian dùng cùng tên, cùng ảnh nhưng khác địa chỉ contract. Tên và ảnh ai cũng sao chép được, chỉ địa chỉ contract là duy nhất.

### Lệnh bán giá 0
Nhiều sàn NFT cho phép đăng bán bằng chữ ký off-chain. Trang giả lừa bạn ký một lệnh bán NFT với giá bằng 0 hoặc rất thấp, rồi kẻ gian "mua" ngay. Bạn không mất phí gas và không thấy giao dịch nào do mình gửi.

### NFT lạ trong ví
NFT được gửi tặng, trong ảnh hoặc mô tả có link nhận thưởng. Bản thân NFT không lấy được tiền, trang web trong link mới nguy hiểm.

### Lừa khi trao đổi trực tiếp
Đối phương đổi NFT thật thành NFT nhái ở bước cuối, hoặc gửi link "trang trao đổi an toàn" là trang giả.

## Kiểm tra trước khi mua

1. Lấy địa chỉ contract từ trang chính thức của dự án.
2. So địa chỉ đó với địa chỉ trên sàn NFT.
3. Xem lịch sử giao dịch: số người giữ, khối lượng, ngày tạo contract.
4. Kiểm tra ảnh và metadata được lưu ở đâu. Lưu trên máy chủ riêng nghĩa là nội dung có thể bị đổi hoặc mất.
5. Cảnh giác khi giá thấp hơn hẳn giá sàn.

## Đọc yêu cầu ký trên sàn NFT

| Thao tác | Yêu cầu hợp lý | Yêu cầu bất thường |
|---|---|---|
| Đăng nhập | `personal_sign` có tên miền của sàn | EIP-712 có danh sách NFT |
| Đăng bán lần đầu | `setApprovalForAll` cho contract của sàn, sau đó ký lệnh bán | Operator là địa chỉ lạ |
| Ký lệnh bán | Đúng NFT, đúng giá, đúng thời hạn | Giá 0, nhiều NFT bạn không chọn |
| Mint | Giao dịch gọi hàm mint | `setApprovalForAll`, Permit |

## Bảo vệ NFT giá trị

- Giữ ở ví lạnh, chỉ chuyển sang ví giao dịch khi cần bán.
- Sau khi bán xong, thu hồi `setApprovalForAll`.
- Huỷ các lệnh bán cũ. Lệnh cũ với giá thấp vẫn có thể còn hiệu lực dù bạn đã chuyển NFT đi rồi nhận lại.
