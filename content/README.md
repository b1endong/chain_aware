# Kho tài liệu cho chatbot ChainAware

Chỉ nạp các file trong `knowledge/`. File README này nằm ngoài thư mục đó nên không bị nạp nhầm.

- `knowledge/md/`: 21 file Markdown. Metadata nằm ở khối `---` đầu file (`title`, `topic`, `level`, `updated`).
- `knowledge/pdf/`: 7 file PDF có lớp text. Tiêu đề nằm trong metadata `Title` của PDF.

Nội dung do AI soạn cho mục đích học tập. Số liệu các vụ tấn công là ước tính, nên kiểm tra lại trước khi dùng ngoài khoá học.

## Đặc điểm của từng PDF

| File | Điểm cần chú ý khi trích text |
|---|---|
| `quy-trinh-ung-pho-su-co-vi.pdf` | Header và số trang lặp lại, mục đánh số giống danh sách, bảng Phụ lục A bị cắt qua trang |
| `chinh-sach-quan-ly-vi-doanh-nghiep.pdf` | Chia theo "Điều", bảng phân công có ô trống |
| `ho-so-cac-vu-tan-cong.pdf` | Mỗi vụ là một mục, "Bài học" không nhắc lại tên vụ |
| `anh-xa-iso27001-soc2.pdf` | Khổ ngang, bảng 18 dòng qua hai trang |
| `cam-nang-nhan-dien-lua-dao.pdf` | Hai cột, có mục bị ngắt giữa hai cột |
| `ke-hoach-thua-ke-tai-san-so.pdf` | Không có header, bảng có ô xuống dòng |
| `so-tay-eip712.pdf` | Có khối code và công thức |

## Khi thêm tài liệu

- Tên file viết thường, không dấu, nối bằng gạch ngang. Tên file được dùng làm mã tài liệu.
- Mỗi mục `##` nên tự hiểu được khi đọc riêng.
- Không đưa seed phrase, private key hoặc đáp án bài kiểm tra vào tài liệu.
