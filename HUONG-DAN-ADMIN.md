# DOVESON Admin: quản lý ảnh, video và dự án (chạy trên Mac của bạn)

Admin là một trang web **chỉ chạy trên máy bạn** (địa chỉ `localhost`), không đưa lên mạng, **0 đồng**. Nó quét thư mục ảnh, tối ưu, kiểm tra ảnh trùng, tạo bản nháp project, cho bạn **xem trước và duyệt**. Chỉ khi bạn bấm **Duyệt & đăng** thì mới có gì đó thay đổi trên website.

**Nguyên tắc an toàn:** ảnh gốc chỉ được ĐỌC, không bị xóa, đổi tên hay ghi đè. Không có gì tự đăng. Mọi lần đăng đều có backup và có thể hoàn tác.

## 1. Cài một lần

1. **Node.js** (miễn phí): vào https://nodejs.org, tải bản **LTS**, cài như app bình thường.
2. **Git**: mở Terminal gõ `git --version`. Nếu máy hỏi cài "Command Line Tools" thì bấm Install (miễn phí).
3. **Lấy mã nguồn website về máy** (cách dễ nhất): cài **GitHub Desktop** (desktop.github.com), đăng nhập, chọn **File → Clone repository** → `DOVESON-VN/doveson-portfolio`. Nhớ vị trí thư mục clone.
4. Mở thư mục `admin` trong bản clone, **bấm đúp `START-MAC.command`**.
   - Lần đầu macOS có thể chặn: bấm chuột phải → **Open** → **Open**.
   - Lần đầu sẽ cài thư viện xử lý ảnh (cần mạng, khoảng 1 phút).
5. Trình duyệt tự mở trang admin. Nếu không, copy link `http://localhost:4173/?t=...` hiện trong cửa sổ Terminal. Link có mã riêng mỗi lần mở. **Giữ cửa sổ Terminal mở** khi đang dùng. Tắt bằng Ctrl+C.

## 2. Quy trình thêm ảnh mới

1. **Quét:** nhập đường dẫn thư mục (ví dụ `/Volumes/DATA/CONG VIEC/JOB/PORTFOLIO`) → **Quét**.
   - Đọc được JPG, PNG, WebP, TIFF. Ảnh HEIC/RAW/PSD chưa hỗ trợ: hãy xuất JPG.
   - Ảnh **trùng y hệt**, **gần giống**, hoặc **đã có trên website** được đánh dấu và tự loại khỏi bản nháp (vẫn thêm lại được).
2. **Nhóm đề xuất:** gom theo thư mục con (hoặc theo ngày nếu cùng một thư mục). Ảnh bìa đề xuất là ảnh nét nhất.
   - Công cụ **không tự hiểu nội dung ảnh**, nên tên project để trống (NEEDS REVIEW). Bấm **Ảnh tổng hợp** của nhóm, gửi ảnh đó cho Claude, Claude đề xuất tên kiểu English Editorial và mô tả, bạn dán vào.
3. **Tạo bản nháp project:** điền tên, danh mục, mô tả. Chỉ điền Client, Năm, Địa điểm khi chắc chắn (đừng đoán). Sắp xếp ảnh bằng nút ↑ ↓, chọn **Bìa**, bấm **Loại** để bỏ ảnh khỏi project, viết alt text cho từng ảnh.
4. **Tạo xem trước:** công cụ tối ưu ảnh (bìa 2400 px, ảnh trong album 2000 px, thumbnail 800 px, WebP chất lượng 82, giữ tỷ lệ, không cắt) và báo dung lượng trước/sau. Mở tab xem website thật có project mới.
5. **Gửi duyệt** rồi **Duyệt & đăng lên website.** Công cụ sẽ: backup dữ liệu, thêm ảnh, cập nhật `data/projects.js`, tạo trang riêng + sitemap + ảnh chia sẻ, rồi commit và push lên GitHub. Sau 1–2 phút website cập nhật.
6. Nếu thông báo "**chưa push được**": ảnh đã nằm trong bản commit trên máy. Mở **GitHub Desktop** và bấm **Push origin**.

Địa chỉ trang project tự lấy từ tên (ví dụ `Culinary Stories` thành `/p/culinary-stories/`). Không tạo được project trùng tên hoặc trùng địa chỉ.

## 3. Video Vimeo

- **Từng video (không cần token):** dán link, ví dụ `https://vimeo.com/123456789` → **Lấy thông tin**. Video Unlisted: dán **đủ link có mã** (`vimeo.com/123456789/abcdef1234`). Chọn danh mục → **Duyệt & đăng**. Thumbnail được tải về và nén thành WebP.
- **Đồng bộ cả kênh `vimeo.com/doveson`:** cần **Personal Access Token** (miễn phí):
  1. Vào https://developer.vimeo.com/apps → Create an app (đặt tên bất kỳ, chọn "Yes, I own the videos").
  2. Mở app → tab **Generate access token** → tick scope `public` và `private` → Generate.
  3. Dán token vào ô trong admin → **Lưu token**. Token chỉ lưu trên máy bạn (`admin/state/secrets.json`, không bao giờ lên GitHub).
  4. Bấm **Đồng bộ kênh Vimeo**, chọn danh mục cho từng video muốn đăng.
- Video không cho phép nhúng (quyền riêng tư của Vimeo) được cảnh báo. Admin **không thay đổi hay xóa gì trên Vimeo**.

## 4. Backup, lịch sử, hoàn tác

- Trước mỗi lần đăng, các file trong `data/` được copy vào `admin/state/backups/`.
- Lịch sử nằm ở mục 5 trong admin và ở Git.
- **Hoàn tác lần đăng gần nhất** dùng `git revert` (không xóa lịch sử, đảo ngược được).

## 5. Những gì CHƯA làm hoặc chưa kiểm tra thật

- Admin đã được thử tự động (34 bước: quét, trùng, tối ưu, xem trước, duyệt, đăng, push, hoàn tác) trên bản sao riêng, **nhưng chưa chạy trên Mac của bạn với thư mục ảnh thật**.
- **Đồng bộ cả kênh Vimeo chưa thử được** (cần token của bạn). Chức năng lấy từng video bằng link đã thử và chạy.
- Chưa có màn hình quản lý Client, Profile và xóa/ẩn project đã đăng: các mục này vẫn sửa trong `data/clients.js`, `data/profile.js` (xem `HUONG-DAN.md`).
- Chưa có ảnh dự phòng JPEG: mọi trình duyệt hiện nay đều hỗ trợ WebP.
- Admin chỉ chạy trên máy này. Muốn quản trị từ điện thoại hoặc máy khác phải có phương án khác và cần bàn chi phí trước.
