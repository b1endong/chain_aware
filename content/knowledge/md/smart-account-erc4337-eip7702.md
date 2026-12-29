---
title: Smart account - ERC-4337, EIP-7702 và rủi ro uỷ quyền
topic: account-abstraction
level: nâng cao
updated: 2026-12-29
---

# Smart account: ERC-4337, EIP-7702 và rủi ro uỷ quyền

## Vì sao cần smart account

Ví thường (EOA) chỉ có một quy tắc: ai có private key thì có toàn quyền. Smart account cho phép đặt quy tắc riêng như đăng nhập bằng passkey, hạn mức mỗi ngày, trả phí gas bằng token, gộp nhiều thao tác và khôi phục qua người giám hộ.

## ERC-4337

ERC-4337 đưa smart account vào Ethereum mà không cần đổi giao thức. Các thành phần chính:

- **UserOperation**: yêu cầu do người dùng ký, chưa phải giao dịch.
- **Bundler**: gom nhiều UserOperation vào một giao dịch thật.
- **EntryPoint**: contract dùng chung để kiểm tra và thực thi.
- **Paymaster**: bên trả phí gas thay người dùng.

Rủi ro chính nằm ở mã của smart account và các module cắm thêm. Một module độc hại có quyền tương đương chủ ví.

## EIP-7702

EIP-7702 có hiệu lực cùng bản nâng cấp Pectra của Ethereum ngày 7/5/2025. Nó cho phép một EOA **uỷ quyền** cho một smart contract, để địa chỉ cũ chạy được mã của contract đó.

Người dùng ký một *authorization* gồm `chain_id`, địa chỉ contract được uỷ quyền và `nonce`. Sau khi được đưa lên chain, uỷ quyền có các đặc điểm sau:

- Còn hiệu lực cho tới khi bị thay thế. Nó **không** hết sau một giao dịch.
- Nếu `chain_id = 0`, authorization có thể dùng trên mọi chain hỗ trợ.
- Private key gốc vẫn giữ toàn quyền. Uỷ quyền không thay thế private key.

## Kiểu tấn công bằng EIP-7702

1. **Phishing uỷ quyền**: trang giả đề nghị "nâng cấp ví" và xin chữ ký uỷ quyền tới contract của kẻ gian. Một chữ ký đủ để chúng rút nhiều loại tài sản cùng lúc.
2. **Sweeper**: khi private key đã lộ, kẻ gian gắn contract tự chuyển mọi khoản tiền mới vào ví đi nơi khác. Tháng 6/2025, Wintermute cho biết hơn 80% số uỷ quyền EIP-7702 họ phân tích trỏ tới cùng một đoạn mã độc hại.
3. **Giao dịch gộp độc hại**: nhiều lệnh approve và transfer nằm trong một lần xác nhận.

## Cách phòng tránh

- Chỉ nâng cấp lên smart account từ **bên trong** ứng dụng ví, không làm theo yêu cầu của website.
- Đọc địa chỉ contract được uỷ quyền và đối chiếu với tài liệu của ví.
- Coi yêu cầu ký uỷ quyền từ dApp là dấu hiệu lừa đảo cho tới khi chứng minh được điều ngược lại.
- Kiểm tra địa chỉ của bạn trên block explorer. EOA đã uỷ quyền sẽ hiển thị thông tin về contract được uỷ quyền.

## Gỡ uỷ quyền

Gửi một authorization mới trỏ tới địa chỉ 0 (`0x000…000`) bằng tính năng của ví.

Gỡ uỷ quyền chỉ đủ khi bạn bị lừa ký. Nếu **private key đã lộ**, kẻ gian có thể gắn lại ngay, nên phải bỏ ví đó và chuyển tài sản sang ví có seed phrase mới.
