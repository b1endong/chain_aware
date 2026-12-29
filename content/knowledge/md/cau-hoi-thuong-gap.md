---
title: Câu hỏi thường gặp về an toàn Web3
topic: faq
level: cơ bản
updated: 2026-12-29
---

# Câu hỏi thường gặp về an toàn Web3

## Ví và seed phrase

### Tôi có thể đổi seed phrase của ví hiện tại không?
Không. Seed phrase gắn cố định với các địa chỉ sinh ra từ nó. Muốn dùng seed phrase mới, bạn phải tạo ví mới và chuyển tài sản sang.

### Đổi mật khẩu ví có giúp ích khi seed phrase đã lộ không?
Không. Mật khẩu chỉ mở khoá ứng dụng trên thiết bị của bạn. Người có seed phrase khôi phục ví ở nơi khác mà không cần mật khẩu.

### Lưu seed phrase trong trình quản lý mật khẩu có được không?
Với ví nhỏ dùng hằng ngày, đây là lựa chọn tạm chấp nhận được nếu tài khoản có passkey hoặc khoá vật lý. Với tài sản lớn thì không nên, vì seed phrase sẽ nằm trên thiết bị có mạng.

### Chỉ lộ vài từ của seed phrase thì có sao không?
Có rủi ro. Mỗi từ lộ ra làm số khả năng cần dò giảm 2.048 lần. Nếu lộ từ một phần ba số từ trở lên, bạn nên chuyển sang ví mới.

### Hai người có thể trùng seed phrase không?
Về thực tế là không, nếu seed phrase được sinh ngẫu nhiên đúng cách. Cụm 12 từ có 2 mũ 128 khả năng. Rủi ro chỉ có khi bạn tự nghĩ ra các từ hoặc dùng công cụ sinh số ngẫu nhiên kém.

### Tôi quên seed phrase nhưng ví vẫn mở được, phải làm gì?
Chuyển tài sản sang ví mới có seed phrase đã sao lưu cẩn thận. Đừng chờ tới khi thiết bị hỏng.

## Kết nối và chữ ký

### Kết nối ví với một trang web có nguy hiểm không?
Bản thân việc kết nối chỉ để lộ địa chỉ công khai. Nguy hiểm nằm ở những yêu cầu ký sau đó.

### Ký tin nhắn miễn phí có an toàn không?
Không phải lúc nào cũng an toàn. Tin nhắn đăng nhập đọc được thì rủi ro thấp. Dữ liệu EIP-712 kiểu Permit có thể làm mất token dù không tốn gas.

### Ngắt kết nối trang web có thu hồi approval không?
Không. Approval nằm trên blockchain, bạn phải gửi giao dịch thu hồi.

### Thu hồi approval có mất phí không?
Có, vì đó là một giao dịch. Phí thường thấp hơn nhiều so với tài sản đang gặp rủi ro.

### Khoá máy hoặc gỡ tiện ích ví có chặn được approval đã cấp không?
Không. Spender rút token qua contract, không cần ví của bạn đang mở.

## Khi gặp sự cố

### Giao dịch chuyển nhầm địa chỉ có lấy lại được không?
Không, trừ khi người nhận tự nguyện trả. Nếu địa chỉ đó thuộc một sàn, hãy liên hệ bộ phận hỗ trợ của sàn kèm tx hash.

### Gửi token sai mạng thì sao?
Nếu bạn kiểm soát cùng địa chỉ trên mạng đó thì có thể thêm mạng vào ví và thấy tài sản. Nếu gửi vào địa chỉ của sàn, cần sàn hỗ trợ và có thể mất phí.

### Có thể nhờ công ty phát hành stablecoin đóng băng tiền bị trộm không?
Có khả năng. Một số bên phát hành như Tether và Circle có thể đóng băng địa chỉ, thường khi có yêu cầu từ cơ quan chức năng. Hãy báo càng sớm càng tốt vì kẻ gian đổi sang coin khác rất nhanh.

### Có dịch vụ nào lấy lại tiền bị lừa không?
Hãy coi mọi lời đề nghị trả phí trước là lừa đảo. Cơ quan chức năng không thu phí để điều tra.

### Tôi nên báo cáo lừa đảo ở đâu tại Việt Nam?
Trình báo công an nơi gần nhất, hoặc gửi phản ánh qua ứng dụng VNeID. Bạn cũng có thể báo website lừa đảo tại canhbao.khonggianmang.vn. Hãy chuẩn bị tx hash, địa chỉ ví kẻ gian, URL và ảnh chụp tin nhắn.

## Về ChainAware

### ChainAware có bao giờ xin seed phrase không?
Không. ChainAware chỉ yêu cầu bạn ký một thông điệp để liên kết ví và gửi giao dịch ghi kết quả.

### Tôi có cần tiền thật để học không?
Không. ChainAware dùng mạng thử nghiệm Ronin Saigon, token trả phí được phát miễn phí.

### Làm bài kiểm tra lại có bị mất điểm cũ không?
Không. Hệ thống tính điểm cao nhất và bạn được làm lại không giới hạn.

### Vì sao chữ ký chứng nhận hết hạn?
Mỗi chữ ký có hiệu lực 15 phút để hạn chế rủi ro nếu bị lộ. Bạn có thể yêu cầu chữ ký mới bất cứ lúc nào.
