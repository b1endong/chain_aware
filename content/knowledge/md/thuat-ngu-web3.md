---
title: Thuật ngữ Web3 và bảo mật ví
topic: glossary
level: cơ bản
updated: 2026-12-29
---

# Thuật ngữ Web3 và bảo mật ví

Bảng tra nhanh các thuật ngữ xuất hiện trong khoá học ChainAware và tài liệu mở rộng.

## Ví và khoá

- **Seed phrase (cụm từ khôi phục)**: 12 hoặc 24 từ theo chuẩn BIP-39, chọn từ danh sách 2.048 từ. Từ seed phrase, ví sinh ra toàn bộ private key.
- **Private key (khoá riêng)**: số bí mật 256 bit dùng để ký giao dịch của một địa chỉ. Ai có private key thì kiểm soát địa chỉ đó.
- **Public key (khoá công khai)**: suy ra từ private key bằng phép nhân điểm trên đường cong secp256k1, không thể tính ngược lại.
- **Địa chỉ ví**: 20 byte cuối của keccak256(public key), viết dưới dạng 40 ký tự hex sau tiền tố `0x`.
- **Checksum address (EIP-55)**: cách viết hoa và viết thường trong địa chỉ để phát hiện gõ sai. Checksum không cho biết địa chỉ thuộc về ai.
- **Derivation path**: đường dẫn sinh khoá, ví dụ `m/44'/60'/0'/0/0`. Cùng seed phrase nhưng khác đường dẫn sẽ ra địa chỉ khác.
- **Passphrase (từ thứ 25)**: chuỗi tuỳ chọn thêm vào seed phrase. Mỗi passphrase tạo ra một bộ ví riêng, và quên passphrase thì không khôi phục được.
- **EOA (Externally Owned Account)**: tài khoản do private key điều khiển.
- **Smart account**: tài khoản là một smart contract, có thể đặt quy tắc như nhiều người ký, hạn mức hoặc khôi phục xã hội.

## Loại ví

- **Ví nóng**: khoá nằm trên thiết bị có kết nối mạng, như tiện ích trình duyệt hoặc ứng dụng di động.
- **Ví lạnh**: khoá không chạm tới thiết bị có mạng.
- **Ví cứng**: thiết bị chuyên dụng giữ khoá và ký bên trong.
- **Multisig**: contract yêu cầu M trong N người ký, ví dụ 2/3.
- **MPC**: khoá được chia thành nhiều phần, các bên cùng tạo một chữ ký mà không ai giữ khoá đầy đủ.
- **Ví burner**: ví dùng tạm với số dư nhỏ để thử dApp mới.
- **Ví lưu ký (custodial)**: bên thứ ba như sàn giao dịch giữ khoá thay bạn.

## Giao dịch và phí

- **Gas**: đơn vị đo lượng tính toán của giao dịch. Chuyển coin gốc đơn giản tốn 21.000 gas.
- **Base fee và priority fee (EIP-1559)**: base fee bị đốt, priority fee trả cho bên tạo khối.
- **Nonce của tài khoản**: số thứ tự giao dịch, giúp mỗi giao dịch chỉ thực hiện một lần.
- **Nonce trong chữ ký**: giá trị dùng một lần để chống phát lại chữ ký. Đây là khái niệm khác với nonce của tài khoản.
- **Mempool**: nơi giao dịch chờ được đưa vào khối, thường ai cũng xem được.
- **Calldata**: dữ liệu gửi kèm giao dịch, gồm 4 byte chọn hàm và các tham số.
- **Finality**: thời điểm giao dịch được coi là không thể đảo ngược.

## Token và quyền

- **ERC-20**: chuẩn token có thể thay thế cho nhau.
- **ERC-721 và ERC-1155**: chuẩn NFT và chuẩn đa token.
- **Allowance (approval)**: số token mà một địa chỉ khác được phép rút khỏi ví bạn.
- **Spender và operator**: bên được cấp quyền, tương ứng với ERC-20 và NFT.
- **Permit (EIP-2612)**: cấp allowance bằng chữ ký thay cho giao dịch.
- **Revoke**: thu hồi quyền đã cấp.
- **Soulbound token (ERC-5192)**: token bị khoá, không chuyển nhượng được.

## Tấn công và lừa đảo

- **Phishing**: giả mạo trang web, email hoặc tài khoản để lấy bí mật hay lừa ký.
- **Drainer**: bộ công cụ tự động tìm và rút tài sản có giá trị trong ví nạn nhân.
- **Address poisoning**: gửi giao dịch rác từ địa chỉ trông giống địa chỉ quen để nạn nhân copy nhầm.
- **Rug pull**: đội dự án rút thanh khoản hoặc bán tháo rồi biến mất.
- **Honeypot token**: token mua được nhưng không bán được.
- **Blind signing**: ký dữ liệu mà bạn không đọc được nội dung.
- **SIM swap**: chiếm số điện thoại để nhận mã OTP.
- **Supply-chain attack**: cài mã độc vào thư viện hoặc công cụ mà nạn nhân tin dùng.
