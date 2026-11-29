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

/* Ví dụ thêm một ảnh lẻ (bỏ dòng mở và dòng đóng comment để dùng):
  { src: "assets/photo/ten-anh.webp", title: "Tên ảnh", category: "Portrait", description: "", alt: "Mô tả ảnh" },
*/
DOVESON.photos = [
  /* VIETNAMESE HERITAGE: bấm vào ảnh bìa sẽ mở album (xem projects.js). thumb = bản nhỏ để lưới ảnh tải nhanh. */
  { src: "assets/photo/du-an-2-04.webp", thumb: "assets/photo/du-an-2-04-t.webp", w: 1600, h: 2000, title: "VIETNAMESE HERITAGE", category: "Portrait", description: "", alt: "Chân dung cô gái áo dài xanh rót trà bên khung cửa gỗ, ánh nắng chiếu qua", project: "du-an-2", album: true }
];
