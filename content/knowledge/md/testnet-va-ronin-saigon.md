---
title: Dùng testnet an toàn - Ronin Saigon
topic: testnet
level: cơ bản
updated: 2026-12-29
---

# Dùng testnet an toàn: Ronin Saigon

## Testnet là gì

Testnet là mạng thử nghiệm chạy giống mainnet nhưng token trên đó không có giá trị. ChainAware chạy trên **Ronin Saigon**, chain ID `202601`, nên học viên ghi kết quả và nhận chứng chỉ mà không tốn tiền thật.

## Thêm mạng vào ví

- Dùng nút chuyển mạng trong ứng dụng ChainAware. Ví sẽ hiện chain ID và tên mạng để bạn xác nhận.
- Nếu thêm thủ công, lấy thông tin RPC từ tài liệu chính thức của Ronin.
- Kiểm tra chain ID đúng là `202601`. Chain ID của Ronin mainnet là `2020`.

RPC là máy chủ mà ví dùng để đọc dữ liệu và gửi giao dịch. RPC do kẻ gian điều khiển không lấy được private key, nhưng có thể hiển thị số dư sai, giấu giao dịch và ghi lại địa chỉ IP cùng ví của bạn.

## Lấy token testnet

Token testnet dùng để trả phí gas, lấy miễn phí từ trang *faucet*. Lưu ý:

- Faucet chỉ cần **địa chỉ ví**. Faucet nào xin seed phrase, private key hoặc approve là lừa đảo.
- Không mua token testnet. Nếu ai đó bán, đó là lừa đảo.
- Faucet thường giới hạn số lần nhận mỗi ngày.

## Dùng ví riêng cho testnet

Cùng một private key có cùng địa chỉ trên mọi chain EVM. Vì vậy:

- Nếu làm lộ khoá khi thử nghiệm trên testnet, ví đó trên mainnet cũng mất an toàn.
- Hoạt động testnet gắn công khai với địa chỉ của bạn.

Hãy tạo ví mới bằng seed phrase riêng cho việc học, không dùng ví đang giữ tài sản thật.

## Chữ ký testnet có dùng được trên mainnet không

Giao dịch và chữ ký EIP-712 có chain ID thì không dùng lại được trên chain khác. Tuy nhiên có hai ngoại lệ cần nhớ:

- `personal_sign` không có chain ID, trừ khi nội dung tự ghi.
- Uỷ quyền EIP-7702 với `chain_id = 0` có hiệu lực trên nhiều chain.

Trang lừa đảo có thể nói "đây chỉ là testnet" rồi yêu cầu ký dữ liệu cho mainnet. Luôn đọc tên mạng trong ví.

## Khi giao dịch testnet không thành công

| Hiện tượng | Nguyên nhân thường gặp | Cách xử lý |
|---|---|---|
| Không đủ phí | Ví chưa có token testnet | Lấy token từ faucet |
| Ví báo sai mạng | Đang ở chain khác | Bấm chuyển mạng trong ChainAware |
| Chữ ký hết hạn | Quá 15 phút kể từ khi lấy chữ ký | Yêu cầu chữ ký mới |
| Chờ rất lâu | RPC quá tải | Thử lại sau vài phút |
