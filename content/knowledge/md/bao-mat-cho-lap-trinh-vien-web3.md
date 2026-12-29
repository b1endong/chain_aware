---
title: Bảo mật cho lập trình viên Web3
topic: developer-security
level: nâng cao
updated: 2026-12-29
---

# Bảo mật cho lập trình viên Web3

Lập trình viên là mục tiêu giá trị cao: máy của họ có khoá deploy, quyền ghi vào repo và quyền phát hành package.

## Quản lý khoá deploy

- Không dùng ví cá nhân để deploy.
- Với Foundry, nhập khoá vào keystore mã hoá bằng `cast wallet import` rồi dùng cờ `--account`. Không truyền `--private-key` trên dòng lệnh, vì khoá sẽ nằm lại trong lịch sử shell.
- Trên mainnet, deploy bằng ví cứng rồi chuyển quyền sở hữu sang multisig ngay sau đó.
- Khoá mặc định của Anvil hoặc Hardhat là **công khai**. Tiền thật gửi vào các địa chỉ này sẽ bị bot lấy ngay.

## Bí mật trong mã nguồn

- File `.env` phải nằm trong `.gitignore` từ commit đầu tiên.
- Chỉ commit `.env.example` không chứa giá trị thật.
- Biến có tiền tố `VITE_` hoặc `NEXT_PUBLIC_` được đóng vào bundle và ai cũng đọc được.
- Bật tính năng quét bí mật của nền tảng Git.

Nếu đã lỡ commit một khoá: **thay khoá ngay**. Xoá commit hoặc sửa lịch sử là không đủ, vì bot quét repo công khai trong vài giây và người khác có thể đã clone.

## Rủi ro từ thư viện npm

Ngày 8/9/2025, tài khoản của một maintainer npm bị phishing. Các phiên bản độc hại của khoảng 18 package rất phổ biến, trong đó có `chalk` và `debug`, được phát hành với mã nhắm vào giao dịch crypto trong trình duyệt.

Cách giảm rủi ro:

1. Commit file lock và dùng `npm ci` trong CI thay cho `npm install`.
2. Cài với `--ignore-scripts` khi thử package lạ, để chặn script `postinstall`.
3. Chờ vài ngày trước khi nâng lên phiên bản vừa phát hành, trừ bản vá bảo mật.
4. Hạn chế số lượng phụ thuộc, nhất là package chỉ làm một việc nhỏ.
5. Kiểm tra đúng tên package để tránh typosquatting.
6. Không nạp script từ CDN mà không cố định phiên bản và thiếu Subresource Integrity.

## Tài khoản phát hành và hạ tầng

- Bật passkey hoặc khoá bảo mật vật lý cho GitHub, npm, Cloudflare, nhà cung cấp tên miền.
- Dùng token có phạm vi hẹp và có hạn dùng cho CI.
- Thu hồi quyền ngay khi có người rời nhóm. Vụ Ledger Connect Kit bắt đầu từ tài khoản của một cựu nhân viên.
- Bật branch protection và yêu cầu review.

## Bảo mật phía server

- Kiểm tra mọi điều kiện ở server hoặc contract. Điều kiện ở frontend chỉ phục vụ trải nghiệm.
- Khoá ký phía server chỉ nên có đúng một chức năng. Ví dụ attester của ChainAware chỉ ký được chứng nhận hoàn thành, không giữ tài sản.
- Đặt hạn dùng ngắn cho chữ ký do server cấp.
- Có sẵn quy trình thay khoá. Contract nên có hàm đổi địa chỉ ký, chỉ chủ sở hữu mới gọi được.

## Máy làm việc

- Tách môi trường: trình duyệt hoặc hồ sơ riêng cho ví, không cài chung với tiện ích thử nghiệm.
- Mở repo lạ trong container hoặc máy ảo không có khoá SSH và không có ví.
- Tắt tính năng tự chạy task khi mở thư mục lạ trong trình soạn thảo.
- Mã hoá ổ đĩa và khoá màn hình.
