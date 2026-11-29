/* =====================================================================
   PROJECTS.JS  -  Các dự án (xem chi tiết, nhiều ảnh, có video)
   ---------------------------------------------------------------------
   CÁCH THÊM PROJECT
   Copy một khối { ... }, dán vào cuối danh sách rồi sửa.

     id          : tên ngắn không dấu, không khoảng trắng, không trùng (vd "quan-cafe-2025")
     title       : tên dự án
     client      : id của khách hàng trong clients.js (hoặc gõ thẳng tên)
     category    : danh mục (gõ tự do)
     year        : năm thực hiện
     description : mô tả dự án
     cover       : ảnh bìa (ảnh lớn đầu trang project)
     gallery     : danh sách ảnh của project. Mỗi ảnh là một đường dẫn,
                   hoặc  { src: "...", caption: "chú thích", alt: "mô tả" }
     video       : (tùy chọn) link YouTube nếu project có video
     videoThumb  : (tùy chọn) ảnh bìa cho video
     videoOrientation : "landscape" hoặc "portrait"
     hidden      : true = ẩn project

   THỨ TỰ: thứ tự trong danh sách cũng là thứ tự nút Previous / Next Project.
   LIÊN KẾT: để ảnh/video dẫn tới project, thêm  project: "id-cua-project"
   vào khối ảnh trong photo.js hoặc khối video trong video.js.
   ===================================================================== */
window.DOVESON = window.DOVESON || {};

DOVESON.projects = [
  {
    id: "du-an-2",
    title: "VIETNAMESE HERITAGE",
    client: "",        /* điền tên khách hàng / id trong clients.js nếu có */
    category: "Portrait",
    year: "",          /* điền năm thực hiện, ví dụ "2025" */
    description: "", /* viết vài câu giới thiệu dự án */
    status: "published",
    featured: false,
    location: "",
    cover: "assets/photo/du-an-2-04.webp",
    thumb: "assets/photo/du-an-2-04-t.webp",
    w: 1600,
    h: 2000,
    /* Album: ảnh bìa hiện đầu tiên, sau đó đến các ảnh dưới đây theo thứ tự.
       Gửi thêm ảnh thì thêm một dòng vào đây (nhớ dấu phẩy). */
    gallery: [
      { src: "assets/photo/du-an-2-01.webp", alt: "Chân dung cô gái áo dài xanh tựa vào chiếc ấm gốm lớn trước tủ trưng bày ấm trà cổ" },
      { src: "assets/photo/du-an-2-02.webp", alt: "Cô gái áo dài xanh cầm hoa sen trắng, hình phản chiếu trong gương gỗ, chim bồ câu trên tường gạch" },
      { src: "assets/photo/du-an-2-03.webp", alt: "Cô gái cắm hoa sen trắng vào bình gốm bên chiếc bàn gỗ, dê và chim bồ câu trong khung cảnh tối" },
      { src: "assets/photo/du-an-2-05.webp", alt: "Cận cảnh nghiêng gương mặt cô gái áo dài xanh, cánh hoa sen xanh phía trước" },
      { src: "assets/photo/du-an-2-06.webp", alt: "Cô gái áo dài xanh nhấp trà, ánh nắng xuyên qua cửa sổ, bình hoa sen khô bên cạnh" },
      { src: "assets/photo/du-an-2-07.webp", alt: "Cô gái áo dài xanh đứng bên khung cửa sổ trong căn phòng gỗ tối, nhìn ra núi rừng" },
      { src: "assets/photo/du-an-2-08.webp", alt: "Cận cảnh gương mặt cô gái nghiêng đầu bên hoa sen trắng" }
    ]
  }
];
