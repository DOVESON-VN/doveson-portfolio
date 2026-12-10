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

/* Chưa có video. Dán link Vimeo/YouTube vào một khối như ví dụ dưới đây (bỏ dòng mở và dòng đóng comment để dùng):
  { title: "Tên video", category: "Brand Film", url: "https://vimeo.com/123456789", thumb: "", orientation: "landscape" },
   Video Vimeo ở chế độ Unlisted: dán đủ link có mã, ví dụ https://vimeo.com/123456789/abcdef1234 */
DOVESON.videos = [
  {
    "title": "Porsche 911",
    "category": "Commercial",
    "url": "https://vimeo.com/871816352",
    "thumb": "assets/video/871816352.webp",
    "orientation": "landscape",
    "duration": 53,
    "vimeoId": "871816352",
    "status": "published"
  },
  {
    "title": "Peacock Presidential Suite",
    "category": "Commercial",
    "url": "https://vimeo.com/872989545",
    "thumb": "assets/video/872989545.webp",
    "orientation": "landscape",
    "duration": 93,
    "vimeoId": "872989545",
    "status": "published"
  },
  {
    "title": "Bản Coffee",
    "category": "Brand Film",
    "url": "https://vimeo.com/832646185",
    "thumb": "assets/video/832646185.webp",
    "orientation": "landscape",
    "duration": 91,
    "vimeoId": "832646185",
    "status": "published"
  },
  {
    "title": "Hoàng Yến Group, Trung Thu Sum Vầy",
    "category": "Commercial",
    "url": "https://vimeo.com/856480754",
    "thumb": "assets/video/856480754.webp",
    "orientation": "landscape",
    "duration": 30,
    "vimeoId": "856480754",
    "status": "published"
  },
  {
    "title": "LEGACY 66, The Interview",
    "category": "Brand Film",
    "url": "https://vimeo.com/1251170716",
    "thumb": "assets/video/1251170716.webp",
    "orientation": "landscape",
    "duration": 178,
    "vimeoId": "1251170716",
    "status": "published"
  },
  {
    "title": "Trên Tầng Thượng",
    "category": "Food Film",
    "url": "https://vimeo.com/832642229",
    "thumb": "assets/video/832642229.webp",
    "orientation": "landscape",
    "duration": 45,
    "vimeoId": "832642229",
    "status": "published"
  },
  {
    "title": "Billiards",
    "category": "Commercial",
    "url": "https://vimeo.com/833593867",
    "thumb": "assets/video/833593867.webp",
    "orientation": "landscape",
    "duration": 41,
    "vimeoId": "833593867",
    "status": "published"
  },
  {
    "title": "The Ruong Resort Ho Tram",
    "category": "Lifestyle",
    "url": "https://vimeo.com/831941977",
    "thumb": "assets/video/831941977.webp",
    "orientation": "portrait",
    "duration": 88,
    "vimeoId": "831941977",
    "status": "published"
  },
  {
    "title": "China Town, Quận 5",
    "category": "Lifestyle",
    "url": "https://vimeo.com/830503175",
    "thumb": "assets/video/830503175.webp",
    "orientation": "portrait",
    "duration": 68,
    "vimeoId": "830503175",
    "status": "published"
  },
  {
    "title": "52 Hz Bar",
    "category": "Reels & Social Media",
    "url": "https://vimeo.com/867093644",
    "thumb": "assets/video/867093644.webp",
    "orientation": "portrait",
    "duration": 30,
    "vimeoId": "867093644",
    "status": "published"
  },
  {
    "title": "MIRK",
    "category": "Reels & Social Media",
    "url": "https://vimeo.com/837836273",
    "thumb": "assets/video/837836273.webp",
    "orientation": "portrait",
    "duration": 37,
    "vimeoId": "837836273",
    "status": "published"
  },
  {
    "title": "CICI",
    "category": "Reels & Social Media",
    "url": "https://vimeo.com/825368074",
    "thumb": "assets/video/825368074.webp",
    "orientation": "portrait",
    "duration": 21,
    "vimeoId": "825368074",
    "status": "published"
  },
  {
    "title": "Christmas Afternoon Tea, Chuyện Ba Bữa Signature",
    "category": "Food Film",
    "url": "https://vimeo.com/1253877672",
    "thumb": "assets/video/1253877672.webp",
    "orientation": "portrait",
    "duration": 27,
    "vimeoId": "1253877672",
    "status": "published",
    "project": "christmas-tea-gathering"
  },
  {
    "title": "ONAP Cafe, Christmas 2022",
    "category": "Reels & Social Media",
    "url": "https://vimeo.com/783129400",
    "thumb": "assets/video/783129400.webp",
    "orientation": "portrait",
    "duration": 29,
    "vimeoId": "783129400",
    "status": "published"
  },
  {
    "title": "Birthday Celebration",
    "category": "Food Film",
    "url": "https://vimeo.com/1254116355",
    "thumb": "assets/video/1254116355.webp",
    "orientation": "portrait",
    "duration": 68,
    "vimeoId": "1254116355",
    "project": "saigonese-table",
    "status": "published"
  },
  {
    "title": "Restaurant View & Ambience",
    "category": "Food Film",
    "url": "https://vimeo.com/1254117235",
    "thumb": "assets/video/1254117235.webp",
    "orientation": "portrait",
    "duration": 86,
    "vimeoId": "1254117235",
    "project": "saigonese-table",
    "status": "published"
  },
  {
    "title": "Romantic Dining Experience",
    "category": "Food Film",
    "url": "https://vimeo.com/1254117697",
    "thumb": "assets/video/1254117697.webp",
    "orientation": "portrait",
    "duration": 50,
    "vimeoId": "1254117697",
    "project": "saigonese-table",
    "status": "published"
  },
  {
    "title": "New Menu Experience",
    "category": "Food Film",
    "url": "https://vimeo.com/1254117957",
    "thumb": "assets/video/1254117957.webp",
    "orientation": "portrait",
    "duration": 20,
    "vimeoId": "1254117957",
    "project": "saigonese-table",
    "status": "published"
  }
];
