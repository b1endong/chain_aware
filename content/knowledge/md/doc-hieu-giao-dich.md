---
title: Đọc hiểu một giao dịch trước và sau khi ký
topic: transactions
level: trung cấp
updated: 2026-12-29
---

# Đọc hiểu một giao dịch trước và sau khi ký

## Các trường cần nhìn trên màn hình ví

1. **Mạng**: có đúng chain bạn định dùng không.
2. **Địa chỉ đích (To)**: với thao tác token, đây là contract của token hoặc dApp, không phải người nhận.
3. **Giá trị (Value)**: lượng coin gốc gửi kèm. Mint miễn phí hoặc approve phải có giá trị 0.
4. **Hàm được gọi**: tên hàm, ví dụ `approve`, `swap`.
5. **Thay đổi số dư dự kiến**: tài sản nào ra, tài sản nào vào.
6. **Phí tối đa**: phí cao bất thường có thể do giao dịch sẽ thất bại.

## 4 byte đầu của calldata nói gì

Calldata bắt đầu bằng 4 byte là *function selector*, lấy từ keccak256 của chữ ký hàm. Một số selector nên nhận ra:

| Selector | Hàm | Ý nghĩa |
|---|---|---|
| `0xa9059cbb` | `transfer(address,uint256)` | Chuyển token |
| `0x095ea7b3` | `approve(address,uint256)` | Cấp quyền rút token |
| `0x23b872dd` | `transferFrom(address,address,uint256)` | Rút token theo quyền đã cấp |
| `0x39509351` | `increaseAllowance(address,uint256)` | Tăng quyền rút token |
| `0xa22cb465` | `setApprovalForAll(address,bool)` | Cấp quyền trên toàn bộ NFT của bộ sưu tập |
| `0xd505accf` | `permit(...)` | Dùng chữ ký để cấp quyền |
| `0xac9650d8` | `multicall(bytes[])` | Gộp nhiều lệnh, cần xem từng lệnh bên trong |

Tên hàm do người viết contract đặt nên **không đáng tin**. Kẻ gian hay đặt tên `claimRewards`, `securityUpdate` hoặc `connect` cho hàm lấy tiền.

## Ví dụ đọc một approve

Calldata của lệnh cấp quyền gồm ba phần:

```text
0x095ea7b3                         ← approve
000000000000000000000000<spender>  ← bên được cấp quyền, 20 byte
ffffffff…ffffffff                  ← số lượng, toàn chữ f là không giới hạn
```

Nếu thấy phần số lượng toàn chữ `f`, hãy sửa hạn mức trong ví trước khi xác nhận.

## Kiểm tra địa chỉ đích trên block explorer

- **Contract đã xác minh mã nguồn chưa?** Chưa xác minh là dấu hiệu xấu, nhưng đã xác minh cũng không có nghĩa là an toàn.
- **Tuổi của contract**: contract mới tạo vài giờ mà tự nhận là dApp lâu năm thì đáng ngờ.
- **Nhãn cảnh báo**: explorer có thể gắn nhãn phishing.
- **Proxy**: nếu là proxy, chủ dự án có thể đổi logic sau này.
- **So với tài liệu chính thức**: đối chiếu toàn bộ địa chỉ với trang tài liệu của dự án.

## Đọc kết quả sau khi gửi

| Trạng thái | Ý nghĩa | Việc cần làm |
|---|---|---|
| Pending | Đang chờ vào khối | Chờ, tăng phí hoặc huỷ |
| Success | Thực thi xong | Xem mục token transfer và logs |
| Failed (reverted) | Bị đảo ngược | Vẫn mất phí gas, tài sản khác không đổi |

Mục **Logs** ghi các sự kiện. Sự kiện `Approval` cho biết bạn đã cấp quyền cho ai và bao nhiêu, kể cả khi giao diện dApp không nhắc tới.
