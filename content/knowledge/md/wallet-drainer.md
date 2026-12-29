---
title: Wallet drainer hoạt động như thế nào
topic: drainer
level: trung cấp
updated: 2026-12-29
---

# Wallet drainer hoạt động như thế nào

## Drainer là gì

Drainer là bộ mã gắn vào trang web giả. Khi bạn kết nối ví, nó tự kiểm tra tài sản, chọn cách rút có lợi nhất và tạo yêu cầu ký tương ứng.

Nhiều nhóm cung cấp drainer dưới dạng dịch vụ (*drainer-as-a-service*). Người thuê lo phần kéo nạn nhân vào trang, nhóm phát triển lo phần mã và lấy phần trăm số tiền trộm được. Vì vậy các trang lừa đảo trông chuyên nghiệp và xuất hiện rất nhanh.

## Trình tự một vụ rút ví

1. **Kéo nạn nhân**: quảng cáo tìm kiếm, tài khoản X hoặc Discord bị chiếm, email giả, airdrop giả.
2. **Kết nối ví**: bước này mới chỉ để lộ địa chỉ công khai.
3. **Quét tài sản**: drainer đọc số dư token, NFT, vị thế DeFi và các allowance có sẵn.
4. **Xếp hạng**: tài sản giá trị nhất được nhắm trước.
5. **Xin chữ ký**: Permit, Permit2, `setApprovalForAll`, lệnh bán NFT giá 0, hoặc chuyển thẳng coin gốc.
6. **Rút tiền**: thường xong trong vài giây đến vài phút.
7. **Xin tiếp**: nếu bạn từ chối, trang liên tục hiện lại yêu cầu hoặc chuyển sang tài sản khác.

## Kết nối ví có làm mất tiền không

Không. Kết nối ví chỉ cho trang biết địa chỉ và gửi yêu cầu ký. Tiền chỉ mất khi bạn **ký hoặc xác nhận**, hoặc khi bạn nhập seed phrase.

Tuy vậy vẫn nên ngắt kết nối với trang lạ, vì trang đó có thể tiếp tục gửi yêu cầu và chờ bạn bấm nhầm.

## Dấu hiệu nhận biết

- Trang yêu cầu ký ngay sau khi kết nối, trước khi bạn bấm bất cứ nút nào.
- Đóng yêu cầu thì nó hiện lại liên tục.
- Có đồng hồ đếm ngược hoặc số suất còn lại.
- Ví cảnh báo nhưng trang hướng dẫn bạn "bỏ qua cảnh báo, đây là lỗi hiển thị".
- Trang nói ví của bạn "không đủ điều kiện" và đề nghị kết nối ví khác có nhiều tài sản hơn.

## Trang thật cũng có thể bị gắn drainer

Kẻ gian có thể sửa trang chính thức qua tài khoản hạ tầng hoặc thư viện bị chiếm:

- **BadgerDAO (12/2021)**: mã độc được chèn vào giao diện qua Cloudflare Workers, thiệt hại khoảng 120 triệu USD.
- **Ledger Connect Kit (12/2023)**: tài khoản npm của một cựu nhân viên bị phishing, phiên bản độc hại chạy trên nhiều dApp cùng lúc, thiệt hại khoảng 600 nghìn USD.

Do đó dùng bookmark là cần nhưng chưa đủ. Bạn vẫn phải đọc từng yêu cầu ký.

## Nếu vừa bị rút

1. Đóng trang, không ký thêm.
2. Chuyển tài sản còn lại sang ví khác, ưu tiên thứ giá trị nhất.
3. Thu hồi allowance và `setApprovalForAll` vừa cấp.
4. Lưu URL, tx hash, thời gian và ảnh chụp.
5. Báo cáo trang lừa đảo cho ví, trình duyệt và cơ quan chức năng.
