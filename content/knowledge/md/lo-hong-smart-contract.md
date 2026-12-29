---
title: Các lỗ hổng smart contract phổ biến
topic: smart-contract
level: nâng cao
updated: 2026-12-29
---

# Các lỗ hổng smart contract phổ biến

Tài liệu dành cho học viên muốn hiểu vì sao giao thức bị hack và cho người mới viết Solidity.

## Reentrancy

Contract gửi tiền ra ngoài **trước khi** cập nhật số dư. Bên nhận gọi ngược lại hàm rút tiền khi số dư cũ vẫn còn.

```solidity
// Sai: gửi trước, cập nhật sau
function withdraw() external {
    uint256 amount = balances[msg.sender];
    (bool ok, ) = msg.sender.call{value: amount}("");
    require(ok);
    balances[msg.sender] = 0;
}

// Đúng: Checks - Effects - Interactions
function withdraw() external nonReentrant {
    uint256 amount = balances[msg.sender];
    require(amount > 0);
    balances[msg.sender] = 0;
    (bool ok, ) = msg.sender.call{value: amount}("");
    require(ok);
}
```

Vụ The DAO năm 2016 mất khoảng 3,6 triệu ETH vì lỗi này. Ngày 30/7/2023, một số pool của Curve bị khai thác vì trình biên dịch Vyper phiên bản 0.2.15, 0.2.16 và 0.3.0 tạo khoá chống reentrancy không hoạt động đúng.

## Thiếu kiểm soát truy cập

Hàm quan trọng như `mint`, `setOwner` hoặc `initialize` không giới hạn người gọi.

- Dùng `onlyOwner` hoặc phân quyền theo vai trò.
- Dùng `Ownable2Step` để tránh chuyển quyền nhầm địa chỉ.
- Khoá hàm khởi tạo của contract logic khi dùng proxy.

Vụ thư viện ví Parity tháng 11/2017 là ví dụ điển hình: một người gọi được hàm khởi tạo của thư viện dùng chung rồi huỷ nó, khiến hơn 500.000 ETH bị kẹt vĩnh viễn.

## Phát lại chữ ký

Contract chấp nhận chữ ký nhưng không ràng buộc phạm vi sử dụng, nên cùng một chữ ký được dùng nhiều lần. Một chữ ký an toàn cần có:

| Thành phần | Chống lại điều gì |
|---|---|
| `nonce` | Dùng lại trên cùng contract |
| `chainId` | Dùng lại trên chain khác |
| `verifyingContract` | Dùng lại trên contract khác |
| `deadline` | Dùng lại sau một thời gian dài |
| Địa chỉ người thụ hưởng | Người khác lấy chữ ký để dùng cho mình |

Contract `CompleteTracker` của ChainAware dùng đủ năm thành phần này.

## Thao túng oracle

Lấy giá trực tiếp từ số dư hiện tại của một pool. Kẻ tấn công dùng flash loan để làm lệch giá trong cùng giao dịch. Cách phòng: dùng oracle tổng hợp, giá trung bình theo thời gian và kiểm tra độ cũ của dữ liệu.

## Không kiểm tra kết quả trả về

Một số token ERC-20 trả về `false` thay vì revert, một số khác không trả về gì. Dùng thư viện `SafeERC20` để xử lý cả hai trường hợp.

## Lỗi làm tròn và thứ tự phép tính

Solidity chỉ có số nguyên. Chia trước nhân sau sẽ mất độ chính xác. Hãy nhân trước rồi chia, và làm tròn theo hướng có lợi cho giao thức.

## Dùng tx.origin để xác thực

`tx.origin` là người khởi tạo giao dịch, không phải bên gọi trực tiếp. Nếu nạn nhân tương tác với contract độc hại, contract đó có thể gọi tiếp sang contract của bạn với `tx.origin` là nạn nhân. Luôn dùng `msg.sender`.

## Quy trình giảm rủi ro

1. Viết unit test cho cả trường hợp phải revert.
2. Viết fuzz test và invariant test, ví dụ "tổng số dư luôn bằng số tiền trong contract".
3. Chạy công cụ phân tích tĩnh như Slither trong CI.
4. Nhờ người khác review, audit trước khi giữ tiền thật.
5. Triển khai có giới hạn số tiền, có cơ chế tạm dừng, có bug bounty.
