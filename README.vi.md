# MCP Peaks

[English](README.md) · **Tiếng Việt** · [Mở trang](https://mcp.dat.edu.vn)

![Tìm kiếm, chọn, lọc, sắp xếp rồi đổi ngôn ngữ](docs/media/demo.gif)

Những MCP server mạnh nhất, gom về một trang. 659 server được xếp hạng theo điểm chất lượng; bạn tìm, lọc, sắp xếp, gom danh sách chọn rồi sao chép kèm đường dẫn. Trang có 13 ngôn ngữ.

Không cần cài đặt hay đăng nhập: đây là một trang tĩnh, và danh sách chọn chỉ nằm trong trình duyệt của bạn.

| Việc | Cách làm |
| --- | --- |
| Tìm server | Gõ tên hoặc mô tả vào ô tìm kiếm |
| Thu hẹp | Lọc theo danh mục, số sao, giấy phép, npm hay PyPI, điểm tối thiểu |
| Sắp xếp | Bấm tiêu đề cột; bấm lần nữa để đảo chiều |
| Gom danh sách | Bấm **+** ở từng dòng, mở tab "Danh sách chọn" rồi sao chép |
| Xem theo danh mục | Mở tab "Danh mục", bấm tên danh mục |

## Tính năng

- **Một bảng xếp hạng**: điểm, sao, lượt tải mỗi tháng, fork, danh mục, giấy phép và ngày cập nhật của từng server.
- **Vùng Đỉnh**: 47 server còn hoạt động đạt từ 28 điểm trở lên mang nhãn riêng.
- **Rõ ràng về số liệu yếu**: dự án ngừng hoạt động hoặc đã lưu trữ được ẩn mặc định, điểm ước tính có dấu **≈**, số liệu chưa xác minh được ẩn cho đến khi bạn bỏ tích.
- **13 ngôn ngữ**: Anh, Trung, Tây Ban Nha, Bồ Đào Nha, Nhật, Hàn, Đức, Pháp, Nga, Hindi, Indonesia, Ả Rập và Việt. Trang tự chọn theo ngôn ngữ trình duyệt; mô tả server cũng được dịch.
- **Tiếng Ả Rập lật bố cục** từ phải sang trái.
- **Chế độ sáng và tối** theo cài đặt hệ thống.
- **Không cần build**: HTML, CSS và JavaScript thuần, chạy trên mọi dịch vụ lưu trữ trang tĩnh.

![Bảng server ở chế độ tối](docs/media/dark.jpg)

## Chạy thử

```bash
git clone https://github.com/doanhien1205/mcp-peaks.git
cd mcp-peaks
python3 -m http.server 8000     # http://localhost:8000
```

Mở thẳng `index.html` từ ổ đĩa sẽ không chạy, vì trang tải dữ liệu bằng `fetch` và trình duyệt chặn việc này trên `file://`.

Sau khi sửa dữ liệu, kiểm tra các tệp còn khớp nhau:

```bash
node scripts/check.mjs
```

Để đưa lên mạng, tải nguyên thư mục lên bất kỳ dịch vụ trang tĩnh nào. Không có lệnh build, thư mục xuất là thư mục gốc. Trang chính thức chạy trên Cloudflare Pages.

## Dữ liệu

- **618 server** lấy từ [tolkonepiu/best-of-mcp-servers](https://github.com/tolkonepiu/best-of-mcp-servers), bản ngày 10/12/2026. Điểm là điểm chất lượng của chính danh sách đó.
- **41 server** được thêm tay vì nguồn không có, ví dụ Chrome DevTools MCP, Supabase, Notion, Sentry, MongoDB, Stripe. Số sao, fork, giấy phép và lượt tải lấy ngày 11/12/2026.
- **Điểm của 41 server này là ước tính** từ số sao, lượt tải và số người đóng góp, sai số khoảng ±2. Chúng có dấu **≈** và nhãn "Bổ sung".
- **Bản dịch** ngoài tiếng Anh là dịch máy, đã qua một lượt máy rà lại, và có thể còn sai sót.

Trang là ảnh chụp tĩnh nên số liệu không tự cập nhật. Với các dự án lớn như Storybook, Netdata hay PostHog, số sao là của cả dự án chứ không riêng phần MCP.

## Cấu trúc

| Tệp | Nội dung |
| --- | --- |
| `index.html` | Bố cục, kiểu dáng và toàn bộ logic của trang |
| `i18n.js` | Chuỗi giao diện và tên danh mục của từng ngôn ngữ |
| `data.json` | Danh sách server: điểm, sao, lượt tải, fork, giấy phép, hoạt động |
| `desc-<ngôn ngữ>.json` | Mô tả server của một ngôn ngữ, cùng thứ tự với `data.json` |
| `scripts/check.mjs` | Kiểm tra dữ liệu và bản dịch khớp nhau |

## Giấy phép

Mã nguồn theo [MIT](LICENSE). Dữ liệu trong `data.json` và các tệp `desc-*.json` bắt nguồn từ best-of-mcp-servers và được chia sẻ theo [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

MCP Peaks là dự án độc lập, không liên kết với Anthropic hay bất kỳ server nào trong danh sách. Điểm cao không thay cho việc rà soát bảo mật: hãy đọc mã và quyền của server trước khi nối nó với dữ liệu của bạn.
