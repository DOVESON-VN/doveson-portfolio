# DOVESON Portfolio: Hướng dẫn sử dụng

Website tĩnh (HTML/CSS/JS), chạy miễn phí trên GitHub Pages. Không cần server, database hay đăng nhập.
Mọi nội dung nằm trong thư mục `data/`. **Bạn không cần sửa HTML/CSS.**

## 1. Cấu trúc thư mục

```
doveson-portfolio/  (gốc repo)
├─ index.html          (khung trang, KHÔNG cần sửa; chỉ sửa khi đổi link chia sẻ, xem mục 8)
├─ css/style.css       (giao diện)
├─ js/app.js           (chức năng)
├─ data/
│   ├─ profile.js      Tên, giới thiệu, ảnh đầu trang, email, Zalo, Instagram, Facebook
│   ├─ photo.js        Danh sách ảnh + danh mục lọc
│   ├─ video.js        Danh sách video + danh mục lọc
│   ├─ projects.js     Các project (trang chi tiết, nhiều ảnh)
│   └─ clients.js      Khách hàng / logo
└─ assets/
    ├─ photo/          Ảnh của bạn
    ├─ video/          Thumbnail video (nếu không dùng thumbnail YouTube)
    ├─ clients/        Logo khách hàng
    └─ profile/        Ảnh đầu trang
```

Các ảnh `sample-*.svg` và ô "Tên thương hiệu 1…5" là **dữ liệu mẫu**. Hãy thay bằng nội dung thật trước khi gửi link cho khách.

## 2. Chuẩn bị ảnh (quan trọng để web nhanh và đỡ tốn dung lượng)

- Cạnh dài khoảng **1800–2400 px**, định dạng **JPG hoặc WebP**, mỗi ảnh nên **dưới 500 KB**.
  Công cụ nén miễn phí: squoosh.app (chạy trên trình duyệt, dùng được trên điện thoại).
- Đặt tên file **không dấu, không khoảng trắng**: `pho-bo-01.jpg`, không dùng `Phở Bò 01.JPG`.
  Chữ hoa/thường phải khớp chính xác với tên bạn ghi trong file dữ liệu.
- Website **không cắt ảnh** của bạn trong gallery và lightbox.

## 3. Việc thường làm

Trong mỗi file `data/*.js` có chú thích tiếng Việt ở đầu file. Quy tắc chung:

- Mỗi mục là một khối `{ ... },`. Giữa các khối **bắt buộc có dấu phẩy**.
- Chữ nằm trong dấu nháy `"..."`. Đừng xóa dấu nháy.
- **Thứ tự trong danh sách = thứ tự hiển thị trên web.**
- **Ẩn** một mục: thêm `hidden: true`. **Hiện lại**: xóa dòng đó hoặc ghi `hidden: false`.

### Thêm ảnh
1. Upload ảnh vào `assets/photo/`.
2. Mở `data/photo.js`, copy một khối ảnh, dán xuống cuối danh sách, sửa `src`, `title`, `category`, `description`, `alt`.

```js
{ src: "assets/photo/pho-bo-01.jpg", title: "Phở bò", category: "Food & Beverage", description: "Quán A, 2025", alt: "Tô phở bò nóng" },
```

`category` phải trùng một tên trong `photoCategories` ở đầu file.

### Album ảnh (bấm vào ảnh bìa để xem slide)
Dự án 2 là ví dụ: ảnh bìa nằm trong `photo.js` với `album: true` và `project: "du-an-2"`. Khi khách bấm vào, website mở slide gồm ảnh bìa + toàn bộ ảnh trong `gallery` của project đó (`projects.js`), lướt bằng mũi tên, phím ←/→ hoặc vuốt trên điện thoại, có nút **View project** để xem trang chi tiết.
**Thêm ảnh vào album:** upload ảnh vào `assets/photo/`, rồi thêm một dòng `{ src: "assets/photo/ten-anh.webp", alt: "mô tả ảnh" },` vào `gallery` của project trong `projects.js`.
Mẹo giảm dung lượng: ảnh dùng làm bìa nên có thêm bản nhỏ (khoảng 720 px, ghi vào `thumb`) để lưới ảnh tải nhanh.

### Tab DESIGN (Bất động sản & F&B)
Tab DESIGN lấy từ các project trong `data/projects.js`: project nào có dòng `design: "F&B"` hoặc `design: "Real Estate"` thì hiện ở tab DESIGN (bấm vào mở album). Danh mục chưa có project sẽ tự ẩn khỏi bộ lọc. Muốn project chỉ hiện ở DESIGN, không hiện ở PHOTO, thêm `tile: false`. Nút "View more on Behance" lấy từ `contact.behance` trong `data/profile.js`. Chi tiết ở đầu file `data/design.js`.

### Thêm video
1. Đăng video lên YouTube, chọn **Không công khai (Unlisted)**.
2. Mở `data/video.js`, copy một khối, dán link YouTube vào `url`.
3. `thumb: ""` thì website tự lấy ảnh bìa từ YouTube. `orientation` là `"landscape"` (ngang), `"portrait"` (dọc, Reels/Shorts) hoặc `"square"`.

```js
{ title: "Brand film Quán A", category: "Brand Film", url: "https://youtu.be/XXXXXXXXXXX", thumb: "", orientation: "landscape" },
```

Video **không tự phát** khi mở trang và chỉ tải khi khách bấm Play.

### Thêm project (trang chi tiết nhiều ảnh)
1. Upload các ảnh của project vào `assets/photo/`.
2. Mở `data/projects.js`, copy một khối, đặt `id` riêng (không dấu, không trùng), điền thông tin và danh sách `gallery`.
3. Muốn ảnh/video trong gallery dẫn tới project: thêm `project: "id-cua-project"` vào khối ảnh ở `photo.js` (hoặc khối video ở `video.js`). Khi khách mở ảnh/video đó sẽ thấy nút **View project**.

### Thêm khách hàng
1. Upload logo (PNG/SVG **nền trong suốt**) vào `assets/clients/`. Website tự đổi logo sang màu trắng đơn sắc.
2. Mở `data/clients.js`, copy một khối, điền `name`, `logo`, `url`.

Chưa có logo thì để `logo: ""`, web hiện ô chỗ trống ghi tên. **Xóa các ô "Tên thương hiệu 1…5" khi bạn đã có khách thật.**

### Đổi logo
Logo hiện tại là `assets/logo/doveson-logo.webp` (chữ trắng, nền trong suốt) và được dùng ở màn hình loading, header, đầu trang và footer. Muốn đổi logo: upload file mới (PNG/WebP nền trong suốt, chữ màu trắng) vào `assets/logo/`, rồi sửa dòng `logoImage` trong `data/profile.js`. Ảnh favicon và ảnh chia sẻ (`assets/favicon-*.png`, `assets/og.jpg`) được tạo từ logo này; nếu đổi logo thì nên thay luôn các file đó.

### Sửa thông tin liên hệ
Mở `data/profile.js`, điền `email`, `phone`, `zalo`, `instagram`, `facebook` trong khối `contact`.
Mục nào để `""` sẽ tự ẩn. Hiện tại tất cả đang để trống, nên mục Contact đang ghi "Contact details are coming soon".

## 4. Cập nhật bằng GitHub (điện thoại và máy tính)

Làm trên **github.com** (trình duyệt, hoặc app GitHub trên điện thoại; trình duyệt dễ hơn, nên chọn chế độ "Desktop site" nếu trên điện thoại).

**Upload ảnh**
1. Vào repo `doveson-portfolio` → thư mục `assets/photo` → **Add file → Upload files** → chọn ảnh → **Commit changes**.

**Sửa dữ liệu**
1. Vào `data/photo.js` → bấm biểu tượng **bút chì (Edit)**.
2. Copy một khối ảnh, dán, sửa chữ.
3. Bấm **Commit changes…** → **Commit changes** (nên commit thẳng vào nhánh `main`).
4. Chờ **1–2 phút**, tải lại website (kéo xuống để refresh, hoặc mở tab ẩn danh nếu thấy bản cũ).

**Mẹo tránh lỗi**
- Lỗi hay gặp nhất: **thiếu dấu phẩy** giữa hai khối, hoặc thiếu dấu nháy. Web vẫn chạy phần khác, nhưng mục lỗi có thể không hiện.
- Trước khi commit, kiểm tra các dòng bạn vừa dán kết thúc bằng `},`.
- Làm sai? Vào **History** của file → chọn bản trước → khôi phục.

## 5. Deploy lên GitHub Pages (một lần)

1. Gộp (merge) nhánh làm việc vào `main` (nếu đang ở nhánh khác).
2. Repo → **Settings → Pages** → Source: **Deploy from a branch** → Branch **main**, thư mục **/ (root)** → Save.
3. Sau 1–3 phút, website ở:
   **https://doveson-vn.github.io/doveson-portfolio/**


## 5b. Cài portfolio lên điện thoại như một app

Portfolio là app cài được (PWA), tên **"Portfolio"**, icon chim bồ câu, **tách riêng** với app DOVESON khác của bạn.
- **iPhone (Safari):** mở link website → nút **Chia sẻ** → **Thêm vào MH chính**.
- **Android (Chrome):** mở link → menu ⋮ → **Cài đặt ứng dụng** (hoặc **Thêm vào màn hình chính**).

Portfolio nằm ở **repo riêng** (`doveson-portfolio`) và có link riêng, nên **không bị lẫn** với app khác của bạn (không bị mở nhầm app này vào app kia).
Nếu đã cài bản cũ từ link `/cv/portfolio/`, hãy xóa icon cũ và cài lại từ link mới.

## 6. Giới hạn của phương án miễn phí

- GitHub Pages: website tối đa khoảng **1 GB**, băng thông khoảng **100 GB/tháng**, khuyến nghị repo dưới vài GB. **Không phải kho lưu ảnh/video không giới hạn.**
- Mỗi file trong repo không được quá **100 MB** (upload qua web giới hạn **25 MB** mỗi file).
- **Không đưa video lên GitHub**; dùng YouTube (Unlisted). Video Unlisted vẫn xem được bằng link, nhưng ai có link đều xem được.
- Repo ở chế độ Public thì ai cũng thấy mã nguồn và ảnh gốc bạn upload. Đừng upload ảnh chưa muốn công khai.
- Tên miền là dạng `*.github.io` (miễn phí). Muốn tên miền riêng phải mua, **không bắt buộc**.
- Không có form liên hệ; khách liên hệ qua Email / Zalo / Instagram / Facebook.
- Cập nhật không tức thời: thường 1–2 phút sau khi commit.
- Facebook/Zalo lưu cache ảnh xem trước (Open Graph). Sau khi đổi, dùng công cụ "Sharing Debugger" của Facebook để làm mới.
- Thumbnail tự lấy từ YouTube cần internet khi xem; nếu một số video không hiện ảnh bìa, hãy tự upload thumbnail vào `assets/video/` và ghi vào `thumb`.

## 7. Xử lý sự cố

| Hiện tượng | Nguyên nhân thường gặp |
|---|---|
| Ảnh không hiện | Sai tên/đường dẫn (phân biệt hoa thường, đuôi `.jpg` khác `.JPG`) hoặc chưa upload ảnh |
| Cả mục PHOTO trống | Lỗi cú pháp trong `photo.js` (thiếu dấu phẩy/nháy). Mở lại bản trước trong History |
| Ảnh có nhưng không nằm trong bộ lọc | `category` viết khác với danh sách `photoCategories` |
| Video báo "No video link yet" | Chưa dán `url`, hoặc link không phải YouTube/Vimeo/.mp4 |
| Sửa xong web vẫn cũ | Chờ 1–2 phút rồi tải lại, hoặc mở tab ẩn danh |
| Nút Email/Zalo không hiện | Chưa điền trong `profile.js` |

Mẹo kiểm tra: mở website, bật Console của trình duyệt (F12). Website in cảnh báo bằng tiếng Việt, ví dụ "Không tìm thấy ảnh: assets/photo/xxx.jpg".

## 8. Chỉnh SEO & ảnh xem trước khi chia sẻ link

Facebook/Zalo chỉ đọc các thẻ ở đầu `index.html`, không đọc `profile.js`. Khi đã có link thật, mở `index.html` và sửa các dòng nằm dưới chú thích **SEO & SHARE PREVIEW**: `canonical`, `og:url`, `og:image`, `title`, `description`. Ảnh xem trước là `assets/og.jpg` (1200×630 px, thay bằng ảnh đẹp của bạn).
Favicon là hình chim bồ câu trong logo (`assets/favicon-32.png`, `assets/favicon-192.png`).

## 9. Tính năng bổ sung (tùy chọn, chưa triển khai)

Nếu sau này bạn muốn **upload ảnh bằng trang quản trị** thay vì dùng giao diện GitHub, có thể thêm:
- Decap CMS (miễn phí, cần dịch vụ đăng nhập OAuth bên thứ ba) hoặc
- một trang nội bộ tạo sẵn đoạn code để dán vào `photo.js`.

Cả hai đều thêm độ phức tạp và có thể phát sinh dịch vụ ngoài, nên **chưa được làm** theo yêu cầu "không phát sinh phí".
