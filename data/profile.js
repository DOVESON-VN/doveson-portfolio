/* =====================================================================
   PROFILE.JS  -  Thông tin cá nhân & liên hệ của DOVESON
   ---------------------------------------------------------------------
   Chỉ sửa phần chữ nằm GIỮA hai dấu nháy "...".  Đừng xóa dấu nháy,
   dấu phẩy ở cuối dòng, hay dấu { } .
   Để trống ("") = mục đó sẽ tự ẩn khỏi website.
   ===================================================================== */
window.DOVESON = window.DOVESON || {};

DOVESON.profile = {

  /* --- Tên thương hiệu (logo dạng chữ) --- */
  brand: {
    /* Logo dạng ảnh (PNG/WebP nền trong suốt, chữ màu trắng). Thay file này là đổi logo toàn site.
       Để "" nếu muốn dùng chữ thường (logoText bên dưới). */
    logoImage: "assets/logo/doveson-logo.webp",
    logoText: "DOVESON",
    subtitle: "PHOTOGRAPHY & VIDEOGRAPHY"
  },

  /* --- Đoạn giới thiệu ngắn ở đầu trang --- */
  intro: "Visual storyteller capturing moments, spaces and stories through photography and film.",

  /* --- 2-3 ảnh xếp lớp ở đầu trang (ảnh chân dung hoặc hậu trường) ---
     Ảnh thứ 1 là ảnh chính (lớn nhất). Giữ nguyên tỷ lệ gốc, không bị cắt. */
  heroImages: [
    { src: "assets/photo/du-an-2-06.webp", alt: "Cô gái áo dài xanh nhấp trà dưới ánh nắng xuyên qua cửa sổ, bình hoa sen khô bên cạnh" },
    { src: "assets/photo/heritage-in-crimson/02.webp", alt: "Người mẫu áo hoa và váy đen đứng trước bức tường đất nung giữa hai chồng ngói" },
    { src: "assets/photo/du-an-2-08.webp", alt: "Cận cảnh gương mặt cô gái nghiêng đầu bên hoa sen trắng" }
  ],

  /* --- Liên hệ ---
     email     : địa chỉ email, ví dụ "ten@gmail.com"
     phone     : số điện thoại, ví dụ "0900 000 000"
     zalo      : số Zalo (chỉ số), ví dụ "0900000000"  (hoặc dán link Zalo đầy đủ)
     instagram : link đầy đủ "https://instagram.com/ten"  hoặc chỉ "@ten"
     facebook  : link đầy đủ "https://facebook.com/ten"
     vimeo     : tên kênh "doveson" hoặc link đầy đủ
     behance   : tên tài khoản hoặc link đầy đủ */
  contact: {
    name: "DOVESON",
    email: "tranxuansondh1@gmail.com",
    phone: "0383 540 632",
    zalo: "",          /* số Zalo (chỉ số). Để trống nếu chưa muốn hiện nút Zalo */
    instagram: "doveson.vn",
    facebook: "",
    vimeo: "doveson",      /* tên kênh, hoặc dán link đầy đủ https://vimeo.com/... */
    behance: "doveson"     /* tên tài khoản, hoặc dán link đầy đủ https://www.behance.net/... */
  },

  /* --- Dòng bản quyền ở chân trang (để trống = tự tạo "© năm DOVESON") --- */
  copyright: ""
};
