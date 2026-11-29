# Bàn giao landing page Studio

Bản xem trước dành cho cá nhân và đội ngũ đang chọn workflow cho Codex hoặc
Claude Code. Người đọc có thể mở danh mục skill để đọc
prompt mẫu, xem ảnh gốc và chọn hướng dẫn cài tương ứng. Giá và phương thức đặt
mua đang chờ chủ sản phẩm xác nhận. Trang chủ chính ở `/vi/` và `/en/`. Danh mục, trang giải pháp, hai hướng
dẫn cài và trang 404 dùng chung bộ giao diện. Các đường dẫn `/studio/`
mở cùng thiết kế trong chế độ xem trước.

## Bố cục và nguồn ảnh

Header, footer, font Inter, nền trắng và các nút đen dùng chung theo
[design system](../../../DESIGN.md). Bốn minh họa 3D được tạo cho NKSkills,
hiển thị đơn sắc dưới dạng WebP và dùng lại giữa trang chủ, danh mục và trang giải pháp.

Ở đầu trang, khách có thể đổi giữa prompt Codex và Claude Code và mở hướng
dẫn pilot tương ứng. Danh mục trình bày bốn skill theo hàng với thumbnail,
công việc và trạng thái phát hành. Ảnh lớn và định dạng đầu ra xuất hiện khi
mở từng mục. Tôi đã xem trang chủ UI Skills ở 1440 và 390 px và đọc danh mục
của họ để nghiên cứu thứ tự hành động và cách quét tên skill. Trang Studio
dùng cột nội dung hẹp, hai khối bắt đầu dưới tiêu đề và trạng thái phát hành trên từng hàng. [UI Skills](https://www.ui-skills.com/) · [Danh mục UI Skills](https://www.ui-skills.com/skills)

- **Audit** lấy từ [báo cáo chạy trên dữ liệu giả lập](../content-search-audit-trials/offline-012/artifacts/codex/offline-review/report.html). Đây là ảnh lưu từ thử nghiệm, còn hướng dẫn trên trang trỏ tới pilot hiện có.
- **Codebase** minh họa luồng tạo đơn cho một repo giả định dựa trên [hướng dẫn onboarding](../../codebase-onboarding-integration.html#model). Tên tệp trong ảnh là ví dụ.
- **Landing page** minh họa thương hiệu kiến trúc giả định Mạch. Ảnh công trình được tạo để minh họa.
- **Slide** lấy từ [deck thử nghiệm nội bộ](../problem-presentation-solution-pilot/deck.html), có hiển thị nguồn và quan hệ chưa xác minh.

## Kiểm tra bản xem trước

Chạy `SITE_MODE=preview npm --prefix site run build` từ gốc repo. Sau đó chạy
`python3 -m http.server 14328 --bind 127.0.0.1 --directory site/dist` và mở URL
của ngôn ngữ cần xem. Chạy bài kiểm tra gallery bằng
`SITE_TEST_URL=http://127.0.0.1:14328 npm --prefix site run test:browser -- studio.spec.ts`.

| Hạng mục                    | Kết quả   | Phạm vi kiểm tra                                                                                                              |
| --------------------------- | --------- | ----------------------------------------------------------------------------------------------------------------------------- |
| Thương hiệu và nội dung     | Chờ duyệt | Nhãn ảnh ghi rõ dữ liệu giả lập, nội dung minh họa và mẫu thử nghiệm. Chủ sản phẩm duyệt ảnh và thông điệp trước khi công bố. |
| Build                       | Đạt       | Build preview xuất 13 trang, gồm hai bộ trang công khai theo ngôn ngữ, hai route Studio và trang 404.                         |
| Responsive                  | Đạt       | Chrome ở 320, 390, 768 và 1440 px trên cả sáu loại route song ngữ.                                                            |
| Tiếp cận                    | Đạt       | Kiểm tra Enter để mở mẫu, phím mũi tên để đổi host, tiêu điểm và văn bản thay thế cho ảnh.                                    |
| Hành động chính             | Đạt       | Liên kết ở đầu danh sách mở trang danh mục. Đổi host cập nhật link pilot và sao chép đúng prompt đang hiển thị.               |
| Metadata                    | Đạt       | Giữ canonical và hreflang cho các route chính khi build production. Studio dùng noindex.                                      |
| Tải ảnh                     | Đạt       | Chrome tải thành công bốn thumbnail. Bốn thumbnail dùng WebP tự lưu trữ và có kích thước khai báo.                            |
| Quyền riêng tư và phát hành | Chờ duyệt | Bản local, ảnh tự lưu trữ. Chủ sản phẩm xác nhận nội dung và đích phát hành.                                                  |

Bằng chứng cấu trúc và phạm vi kiểm tra lưu trong
[landing-page-handoff.json](landing-page-handoff.json).
