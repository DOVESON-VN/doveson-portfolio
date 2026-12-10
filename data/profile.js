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
    /* 3 ô ở đầu trang. Mỗi ô là một danh sách ảnh sẽ tự xoay (mờ chuyển) để người xem thấy nhiều thể loại.
       Ảnh nên tỷ lệ 4:5 hoặc 2:3 (ô hiển thị 4:5, ảnh khác tỷ lệ sẽ bị cắt nhẹ ở hai mép để vừa ô). Không dùng lại ảnh bìa trong lưới PHOTO. */
    [
      { src: "assets/photo/du-an-2-06.webp", alt: "A woman in a blue ao dai sips tea as sunlight streams through the window, a vase of dried lotus beside her" },
      { src: "assets/photo/tables-with-a-view/02.webp", alt: "Dining tables with warm leather seating and glasses facing tall windows onto the skyline" },
      { src: "assets/photo/viet-phuc-coffee-ritual/02.webp", alt: "A model in a crimson ao dai and sneakers works on a laptop at a wooden table in a café" },
      { src: "assets/photo/banquet-in-red/02.webp", alt: "A colourful sashimi bowl, soups and small plates arranged on a red table" }
    ],
    [
      { src: "assets/photo/heritage-in-crimson/02.webp", alt: "A model in a black floral top and long black skirt stands before a terracotta wall between stacks of roof tiles" },
      { src: "assets/photo/the-tasting-menu/02.webp", alt: "A fork lifts spaghetti from a bowl of pasta with lobster against a warm clay backdrop" },
      { src: "assets/photo/tables-with-a-view/05.webp", alt: "A staff member in a light blouse arranges white flowers on a dining table" }
    ],
    [
      { src: "assets/photo/du-an-2-08.webp", alt: "Close-up of a woman tilting her head beside white lotus" },
      { src: "assets/photo/faces-on-the-label/02.webp", alt: "Kombucha bottles with portrait labels nested in ice inside a red, white and blue striped crate" },
      { src: "assets/photo/heritage-in-crimson/04.webp", alt: "A model in a crimson jacket stands between carved stone lions at a temple" }
    ]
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
