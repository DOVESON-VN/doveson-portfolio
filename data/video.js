/* =====================================================================
   VIDEO.JS  -  Danh sách video trong mục VIDEO
   ---------------------------------------------------------------------
   CÁCH THÊM VIDEO
   1. Đăng video lên YouTube (chọn chế độ "Không công khai / Unlisted").
   2. Copy link video, dán vào dòng  url  bên dưới.
   3. Thumbnail: để  thumb: ""  thì website tự lấy ảnh bìa từ YouTube.
      Muốn dùng ảnh riêng: tải ảnh lên assets/video/ rồi ghi đường dẫn.

   Ý NGHĨA TỪNG DÒNG
     title       : tên dự án video
     category    : PHẢI trùng một tên trong videoCategories bên dưới
     url         : link YouTube (watch?v=, youtu.be, shorts đều được),
                   hoặc link Vimeo, hoặc link file .mp4
     thumb       : ảnh bìa ("" = tự lấy từ YouTube)
     orientation : "landscape" (ngang 16:9)  |  "portrait" (dọc 9:16)  |  "square"
     project     : (tùy chọn) id project trong projects.js
     hidden      : true = ẩn video  |  bỏ dòng này = hiện

   Không đưa file video nặng lên GitHub. Hãy dùng YouTube.
   Video nào để  url: ""  sẽ hiện thông báo "chưa có link".
   ===================================================================== */
window.DOVESON = window.DOVESON || {};

DOVESON.videoCategories = [
  "Brand Film",
  "Commercial",
  "Food Film",
  "Lifestyle",
  "Reels & Social Media"
];

/* Các video dưới đây là MẪU, chưa có link thật. */
DOVESON.videos = [
  { title: "Video mẫu 01", category: "Brand Film", url: "", thumb: "assets/video/sample-01.svg", orientation: "landscape", project: "du-an-mau-03" },
  { title: "Video mẫu 02", category: "Food Film", url: "", thumb: "assets/video/sample-02.svg", orientation: "landscape" },
  { title: "Video mẫu 03", category: "Reels & Social Media", url: "", thumb: "assets/video/sample-03.svg", orientation: "portrait" },
  { title: "Video mẫu 04", category: "Commercial", url: "", thumb: "assets/video/sample-04.svg", orientation: "landscape" },
  { title: "Video mẫu 05", category: "Lifestyle", url: "", thumb: "assets/video/sample-05.svg", orientation: "portrait" }
];
