---
title: Permit (EIP-2612) và Permit2 - cấp quyền bằng chữ ký
topic: signatures
level: nâng cao
updated: 2026-12-29
---

# Permit (EIP-2612) và Permit2: cấp quyền bằng chữ ký

## Vì sao có Permit

Với ERC-20 thông thường, bạn phải gửi hai giao dịch: `approve` rồi mới tới `swap`. EIP-2612 thêm hàm `permit`, cho phép cấp allowance bằng một chữ ký EIP-712. Người khác có thể đưa chữ ký đó lên chain và trả gas thay bạn.

Điều tiện lợi này cũng là rủi ro. Chữ ký không tốn gas, không hiện trong lịch sử ví và trông giống một yêu cầu đăng nhập.

## Các trường trong thông điệp Permit

| Trường | Ý nghĩa | Dấu hiệu nguy hiểm |
|---|---|---|
| `owner` | Ví cấp quyền, tức là ví của bạn | |
| `spender` | Bên được rút token | Là ví cá nhân hoặc contract lạ |
| `value` | Số token tối đa | Số rất lớn, thường là giá trị tối đa của uint256 |
| `nonce` | Số thứ tự chống phát lại | |
| `deadline` | Hạn dùng của chữ ký | Rất xa, ví dụ nhiều năm |

Một số token như DAI dùng biến thể có trường `allowed` kiểu đúng/sai. Khi `allowed = true`, quyền được cấp là **không giới hạn**.

## Permit2

Không phải token nào cũng có hàm `permit`. Permit2 là contract dùng chung của Uniswap để giải quyết việc này:

1. Bạn `approve` token cho Permit2 một lần, thường là không giới hạn.
2. Sau đó mỗi dApp chỉ cần chữ ký để lấy token qua Permit2.

Permit2 có hai cơ chế:

- **AllowanceTransfer** (`PermitSingle`, `PermitBatch`): cấp hạn mức có số lượng và thời hạn cho một spender.
- **SignatureTransfer** (`PermitTransferFrom`): cho phép chuyển một lần, không lưu hạn mức.

`PermitBatch` đáng lo nhất vì **một chữ ký có thể cấp quyền trên nhiều token** đã approve cho Permit2.

## Phân biệt ký đăng nhập và ký cấp quyền

| Dấu hiệu | Đăng nhập (SIWE) | Cấp quyền (Permit, Permit2) |
|---|---|---|
| Kiểu ký | `personal_sign`, văn bản đọc được | EIP-712, dữ liệu có cấu trúc |
| Có tên miền trang web | Có | Không, thay vào đó là tên token hoặc Permit2 |
| Có `spender` và `value` | Không | Có |
| Hậu quả nếu lộ | Bị đăng nhập giả vào một trang | Mất token |

Nếu trang chỉ xin "đăng nhập" mà ví hiện chữ `Permit`, `spender` hoặc `amount`, hãy từ chối.

## Đã lỡ ký thì làm gì

Chữ ký chưa dùng vẫn vô hiệu hoá được nếu bạn nhanh hơn kẻ gian:

- **Permit của token**: làm tăng `nonce`, ví dụ tự gửi một `permit` khác với cùng nonce, thông qua công cụ thu hồi uy tín. Gửi `approve(spender, 0)` trước khi chữ ký được dùng là **không đủ**, vì chữ ký vẫn còn hiệu lực.
- **Permit2 AllowanceTransfer**: huỷ nonce hoặc đặt hạn mức về 0 trong Permit2.
- **Permit2 SignatureTransfer**: huỷ nonce tương ứng.
- **Cách chắc nhất**: chuyển token sang ví khác ngay. Chữ ký chỉ có tác dụng với ví đã ký.

Nếu chữ ký **đã được dùng**, thu hồi allowance còn lại bằng `approve(spender, 0)`.

## Thói quen nên có

- Rà soát cả allowance cấp cho Permit2, không chỉ cho từng dApp.
- Đặt hạn mức cụ thể khi approve cho Permit2 nếu ví cho phép.
- Giữ token giá trị lớn ở ví không bao giờ kết nối dApp.
