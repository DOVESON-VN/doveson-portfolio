/* =====================================================================
   HERO.JS  -  Phần mở đầu (showreel toàn màn hình) ở đầu trang
   ---------------------------------------------------------------------
   Mỗi dòng trong  items  là một dự án hiện toàn màn hình, tự chuyển sau vài giây.
   Thứ tự trong danh sách = thứ tự hiện.

     video   : mã video Vimeo (phải có trong data/video.js) -> phát nền không tiếng, bấm vào mở trình phát
     start   : (tùy chọn) giây bắt đầu đoạn phát nền
     end     : (tùy chọn) giây kết thúc -> dự án chuyển sau (end - start) giây
     project : id dự án ảnh trong data/projects.js -> dùng ảnh bìa, bấm vào mở trang dự án

   Tên, danh mục, năm, ảnh bìa đều lấy từ video.js / projects.js, không cần ghi lại ở đây.
   LƯU Ý: đổi dự án ĐẦU TIÊN thì sửa luôn iframe id="reel-early" trong index.html (mã video + #t=giây bắt đầu)
   để video đầu tải ngay. Không sửa cũng không lỗi, chỉ tải chậm hơn một chút.
   ===================================================================== */
window.DOVESON = window.DOVESON || {};

DOVESON.hero = {
  interval: 7,           /* số giây mỗi dự án (khi không ghi start/end) */
  items: [
    { video: "871816352", start: 8, end: 17 },       /* Porsche 911 - đoạn xe xanh giống ảnh bìa (bỏ khung trắng đầu video) */
    { video: "872989545" },                          /* Peacock Presidential Suite */
    { video: "1251170716", start: 38, end: 48 },     /* LEGACY 66, The Interview - đoạn PV ông Lucas Huỳnh Luận (ảnh bìa Vimeo) */
    { project: "the-tasting-menu" },
    { project: "a-table-of-heritage" },
    { project: "viet-phuc-coffee-ritual" },
    { project: "banquet-in-red" },
    { project: "the-art-of-the-pour" }
  ]
};
