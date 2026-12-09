/* =====================================================================
   DESIGN.JS  -  Tab DESIGN (thiết kế): tập trung Bất động sản & F&B
   ---------------------------------------------------------------------
   Tab DESIGN không có danh sách riêng. Nó lấy từ các project trong projects.js:
   project nào có dòng   design: "F&B"   hoặc   design: "Real Estate"   sẽ hiện ở tab DESIGN.
   Bấm vào ô thì mở album (slide) của project đó.

   Ví dụ trong projects.js:
     { id: "ten-du-an", title: "...", design: "Real Estate", cover: "...", gallery: [ ... ] }

   - Muốn project chỉ hiện ở DESIGN (không hiện ở PHOTO): thêm  tile: false
   - Danh mục chưa có project nào sẽ tự ẩn khỏi bộ lọc.
   - Nút "View more on Behance" lấy từ profile.js (contact.behance).
   ===================================================================== */
window.DOVESON = window.DOVESON || {};

DOVESON.designCategories = [
  "Real Estate",
  "F&B"
];
