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
   XÓA = xóa cả khối.  Các ô dưới đây là CHỖ TRỐNG, không phải khách hàng thật.
   ===================================================================== */
window.DOVESON = window.DOVESON || {};

DOVESON.clients = [
  { id: "client-1", name: "Tên thương hiệu 1", logo: "", url: "" },
  { id: "client-2", name: "Tên thương hiệu 2", logo: "", url: "" },
  { id: "client-3", name: "Tên thương hiệu 3", logo: "", url: "" },
  { id: "client-4", name: "Tên thương hiệu 4", logo: "", url: "" },
  { id: "client-5", name: "Tên thương hiệu 5", logo: "", url: "" }
];
