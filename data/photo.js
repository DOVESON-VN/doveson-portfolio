/* =====================================================================
   PHOTO.JS  -  Danh sách ảnh trong mục PHOTO
   ---------------------------------------------------------------------
   CÁCH THÊM ẢNH
   1. Tải ảnh lên thư mục  assets/photo/   (ví dụ  assets/photo/pho-01.jpg)
   2. Copy MỘT khối  { ... },  bên dưới, dán vào cuối danh sách, rồi sửa.

   Ý NGHĨA TỪNG DÒNG
     src         : đường dẫn ảnh, luôn bắt đầu bằng  assets/photo/
     title       : tên ảnh / tên dự án (hiện khi xem lớn)
     category    : PHẢI trùng một tên trong danh sách categories bên dưới
     description : mô tả ngắn (có thể để "")
     alt         : mô tả ảnh cho người khiếm thị & Google (nên điền)
     project     : (tùy chọn) id của project trong projects.js để có nút "View project"
     thumb       : (tùy chọn) ảnh nhỏ hơn để trang tải nhanh, bấm vào vẫn xem ảnh lớn
     w, h        : (tùy chọn) chiều rộng/cao ảnh (px) giúp bố cục không bị nhảy
     hidden      : true = ẩn ảnh (không xóa)   |  false hoặc bỏ dòng này = hiện

   THỨ TỰ: ảnh nằm trên cùng danh sách sẽ hiện trước. Muốn đổi thứ tự thì
   cắt/dán khối ảnh lên hoặc xuống.
   XÓA ẢNH: xóa cả khối { ... },  (hoặc thêm  hidden: true  để ẩn tạm).
   LƯU Ý: giữa các khối phải có dấu phẩy  ,
   ===================================================================== */
window.DOVESON = window.DOVESON || {};

/* Các danh mục lọc. Danh mục nào chưa có ảnh sẽ tự ẩn. */
DOVESON.photoCategories = [
  "Food & Beverage",
  "Portrait",
  "Architecture & Interior",
  "Lifestyle",
  "Commercial"
];

/* ALBUM: thêm  album: true  và  project: "id"  để khi bấm vào ảnh này sẽ mở cả album
   (slide trượt qua lại) gồm ảnh bìa + toàn bộ ảnh trong project đó (xem projects.js).
   Muốn thêm ảnh vào album chỉ cần thêm vào phần gallery của project, không cần sửa ở đây. */

/* Các ảnh có chữ SAMPLE bên dưới là ẢNH MẪU. Hãy thay bằng ảnh thật của bạn. */
DOVESON.photos = [
  /* Dự án 2: ảnh bìa là ảnh số 4 (thumb = bản nhỏ để lưới ảnh tải nhanh) */
  { src: "assets/photo/du-an-2-04.webp", thumb: "assets/photo/du-an-2-04-t.webp", w: 1600, h: 2000, title: "Dự án 2", category: "Portrait", description: "", alt: "Chân dung cô gái áo dài xanh rót trà bên khung cửa gỗ, ánh nắng chiếu qua", project: "du-an-2", album: true },

  { src: "assets/photo/sample-01.svg", title: "Ảnh mẫu 01", category: "Food & Beverage", description: "Mô tả ngắn về ảnh.", alt: "Ảnh mẫu", project: "du-an-mau-01" },
  { src: "assets/photo/sample-02.svg", title: "Ảnh mẫu 02", category: "Portrait", description: "", alt: "Ảnh mẫu" },
  { src: "assets/photo/sample-04.svg", title: "Ảnh mẫu 04", category: "Lifestyle", description: "", alt: "Ảnh mẫu" },
  { src: "assets/photo/sample-05.svg", title: "Ảnh mẫu 05", category: "Commercial", description: "", alt: "Ảnh mẫu" },
  { src: "assets/photo/sample-06.svg", title: "Ảnh mẫu 06", category: "Food & Beverage", description: "", alt: "Ảnh mẫu", project: "du-an-mau-01" },
  { src: "assets/photo/sample-07.svg", title: "Ảnh mẫu 07", category: "Portrait", description: "", alt: "Ảnh mẫu" },
  { src: "assets/photo/sample-09.svg", title: "Ảnh mẫu 09", category: "Lifestyle", description: "", alt: "Ảnh mẫu" },
  { src: "assets/photo/sample-10.svg", title: "Ảnh mẫu 10", category: "Commercial", description: "", alt: "Ảnh mẫu" },
  { src: "assets/photo/sample-11.svg", title: "Ảnh mẫu 11", category: "Food & Beverage", description: "", alt: "Ảnh mẫu" },
  { src: "assets/photo/sample-12.svg", title: "Ảnh mẫu 12", category: "Lifestyle", description: "", alt: "Ảnh mẫu", hidden: true }
];
