/* =====================================================================
   CLIENTS.JS  -  Khách hàng / thương hiệu đã hợp tác
   ---------------------------------------------------------------------
   CÁCH THÊM KHÁCH HÀNG
   1. Tải logo lên thư mục  assets/clients/
      (nên là PNG hoặc SVG nền trong suốt; website tự đổi sang màu trắng đơn sắc)
   2. Copy một khối { ... }, dán vào danh sách, rồi sửa:

     id      : tên ngắn không dấu, không trùng (project dùng id này để gắn khách hàng)
     name    : tên thương hiệu
     logo    : đường dẫn logo, vd "assets/clients/ten.svg"
               Để "" = hiện ô trống ghi tên (dùng tạm khi chưa có logo)
     url     : website khách hàng (có thể để "")
     hidden  : true = ẩn khách hàng này

   THỨ TỰ HIỂN THỊ = thứ tự trong danh sách.
   XÓA = xóa cả khối.
   ===================================================================== */
window.DOVESON = window.DOVESON || {};

/* Chưa có khách hàng được xác nhận. Thêm khi có logo, ví dụ (bỏ dòng mở và dòng đóng comment để dùng):
  { id: "ten-khach", name: "Tên thương hiệu", logo: "assets/clients/ten-khach.svg", url: "https://..." },
*/
DOVESON.clients = [
];
