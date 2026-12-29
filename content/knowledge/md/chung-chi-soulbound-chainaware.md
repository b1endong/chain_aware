---
title: Chứng chỉ Soulbound của ChainAware
topic: certificate
level: cơ bản
updated: 2026-12-29
---

# Chứng chỉ Soulbound của ChainAware

## Chứng chỉ là gì

Khi hoàn thành cả 3 module, bạn nhận một token ERC-721 theo chuẩn ERC-5192. Token này là *soulbound*: gắn với ví nhận và không chuyển đi được. Vì vậy không ai mua bán được chứng chỉ.

Contract chặn các thao tác sau:

- Chuyển nhượng.
- `approve` và `setApprovalForAll`.
- Huỷ (burn).

Mỗi ví có tối đa **một** chứng chỉ.

## Quy trình nhận chứng chỉ

1. Liên kết ví bằng cách ký một thông điệp `personal_sign`. Thông điệp có hiệu lực 10 phút.
2. Đọc bài và làm bài kiểm tra, đạt từ 50/100 điểm.
3. Yêu cầu chữ ký chứng nhận. Server ký dữ liệu EIP-712 gồm địa chỉ học viên, module, điểm, nonce và hạn dùng.
4. Gửi chữ ký lên contract `CompleteTracker` trong vòng **15 phút**.
5. Lặp lại cho đủ 3 module. Ở lần ghi cuối, contract tự đúc chứng chỉ.

## Vì sao không làm giả được

- Contract chỉ chấp nhận chữ ký của attester.
- Chữ ký chứa địa chỉ ví của bạn, người khác lấy được cũng không dùng cho ví của họ.
- Mỗi nonce chỉ dùng một lần.
- Chữ ký chứa chain ID và địa chỉ contract nên không dùng ở nơi khác được.

Điểm cần tin tưởng là khoá attester ở phía server. Nếu khoá này lộ, chủ contract phải đổi sang attester mới.

## Xác minh chứng chỉ của người khác

Mở trang `/verify` và nhập địa chỉ ví hoặc số token. Trang đọc trực tiếp từ blockchain và không cần đăng nhập.

Chứng chỉ chứng minh rằng **ví đó** đã hoàn thành khoá học. Nó không chứng minh người đang nói chuyện với bạn là chủ ví. Muốn chắc chắn, hãy yêu cầu họ ký một thông điệp do bạn đưa ra bằng ví đó.

## Mất ví thì sao

Chứng chỉ không chuyển được, kể cả với chủ ví. Nếu mất quyền truy cập ví cũ, bạn có thể liên kết ví mới với tài khoản rồi ghi lại 3 module cho ví mới. Chứng chỉ cũ vẫn tồn tại ở ví cũ.

Nếu ví cũ đã lộ khoá, hãy thông báo cho nơi đang dùng chứng chỉ đó để họ chuyển sang kiểm tra ví mới.

## Quyền riêng tư

Dữ liệu ghi lên blockchain là công khai và không xoá được: địa chỉ ví, module đã hoàn thành, điểm số và thời gian. Tên và email **không** được ghi lên blockchain, chỉ nằm trong cơ sở dữ liệu của ChainAware.

Hãy dùng một ví dành riêng cho việc học nếu bạn không muốn gắn kết quả này với ví cá nhân.
