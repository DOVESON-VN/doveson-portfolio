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
    { src: "assets/profile/hero-1.svg", alt: "DOVESON - ảnh chân dung (ảnh mẫu, hãy thay bằng ảnh thật)" },
    { src: "assets/profile/hero-2.svg", alt: "DOVESON đang làm việc (ảnh mẫu)" },
    { src: "assets/profile/hero-3.svg", alt: "Hậu trường (ảnh mẫu)" }
  ],

  /* --- Liên hệ ---
     email     : địa chỉ email, ví dụ "ten@gmail.com"
     phone     : số điện thoại, ví dụ "0900 000 000"
     zalo      : số Zalo (chỉ số), ví dụ "0900000000"  (hoặc dán link Zalo đầy đủ)
     instagram : link đầy đủ "https://instagram.com/ten"  hoặc chỉ "@ten"
     facebook  : link đầy đủ "https://facebook.com/ten" */
  contact: {
    name: "DOVESON",
    email: "",
    phone: "",
    zalo: "",
    instagram: "",
    facebook: ""
  },

  /* --- Dòng bản quyền ở chân trang (để trống = tự tạo "© năm DOVESON") --- */
  copyright: ""
};
