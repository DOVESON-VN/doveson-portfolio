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
    "id": "du-an-2",
    "title": "VIETNAMESE HERITAGE",
    "client": "",
    "category": "Portrait",
    "year": "",
    "description": "",
    "status": "published",
    "featured": false,
    "location": "",
    "cover": "assets/photo/du-an-2-04.webp",
    "thumb": "assets/photo/du-an-2-04-t.webp",
    "w": 1600,
    "h": 2000,
    "gallery": [
      {
        "src": "assets/photo/du-an-2-01.webp",
        "alt": "Chân dung cô gái áo dài xanh tựa vào chiếc ấm gốm lớn trước tủ trưng bày ấm trà cổ"
      },
      {
        "src": "assets/photo/du-an-2-02.webp",
        "alt": "Cô gái áo dài xanh cầm hoa sen trắng, hình phản chiếu trong gương gỗ, chim bồ câu trên tường gạch"
      },
      {
        "src": "assets/photo/du-an-2-03.webp",
        "alt": "Cô gái cắm hoa sen trắng vào bình gốm bên chiếc bàn gỗ, dê và chim bồ câu trong khung cảnh tối"
      },
      {
        "src": "assets/photo/du-an-2-05.webp",
        "alt": "Cận cảnh nghiêng gương mặt cô gái áo dài xanh, cánh hoa sen xanh phía trước"
      },
      {
        "src": "assets/photo/du-an-2-06.webp",
        "alt": "Cô gái áo dài xanh nhấp trà, ánh nắng xuyên qua cửa sổ, bình hoa sen khô bên cạnh"
      },
      {
        "src": "assets/photo/du-an-2-07.webp",
        "alt": "Cô gái áo dài xanh đứng bên khung cửa sổ trong căn phòng gỗ tối, nhìn ra núi rừng"
      },
      {
        "src": "assets/photo/du-an-2-08.webp",
        "alt": "Cận cảnh gương mặt cô gái nghiêng đầu bên hoa sen trắng"
      }
    ]
  },
  {
    "id": "heritage-in-crimson",
    "title": "Heritage in Crimson",
    "client": "",
    "category": "Portrait",
    "year": "2026",
    "location": "",
    "description": "Portraits in crimson and black, set against carved temple stone and warm terracotta walls, where traditional dress meets the weight of old architecture.",
    "featured": false,
    "status": "published",
    "cover": "assets/photo/heritage-in-crimson/01.webp",
    "thumb": "assets/photo/heritage-in-crimson/01-t.webp",
    "w": 1920,
    "h": 2400,
    "gallery": [
      {
        "src": "assets/photo/heritage-in-crimson/02.webp",
        "thumb": "assets/photo/heritage-in-crimson/02-t.webp",
        "w": 1333,
        "h": 2000,
        "alt": "A model in a black floral top and long black skirt stands before a terracotta wall between stacks of roof tiles"
      },
      {
        "src": "assets/photo/heritage-in-crimson/03.webp",
        "thumb": "assets/photo/heritage-in-crimson/03-t.webp",
        "w": 1333,
        "h": 2000,
        "alt": "A model with a red flower in her hair stands in profile on a pile of logs against a terracotta wall"
      },
      {
        "src": "assets/photo/heritage-in-crimson/04.webp",
        "thumb": "assets/photo/heritage-in-crimson/04-t.webp",
        "w": 1333,
        "h": 2000,
        "alt": "A model in a crimson jacket stands between carved stone lions at a temple, the pillar behind her inscribed with Chinese characters"
      },
      {
        "src": "assets/photo/heritage-in-crimson/05.webp",
        "thumb": "assets/photo/heritage-in-crimson/05-t.webp",
        "w": 2000,
        "h": 1333,
        "alt": "A model in a crimson jacket leans on a stone wall beside a carved lion, horizontal frame"
      },
      {
        "src": "assets/photo/heritage-in-crimson/06.webp",
        "thumb": "assets/photo/heritage-in-crimson/06-t.webp",
        "w": 1333,
        "h": 2000,
        "alt": "A model in a crimson jacket and black dress stands close to a carved stone lion at a temple"
      },
      {
        "src": "assets/photo/heritage-in-crimson/07.webp",
        "thumb": "assets/photo/heritage-in-crimson/07-t.webp",
        "w": 1333,
        "h": 2000,
        "alt": "A model in a crimson top stands in profile in a temple courtyard with a lantern behind her"
      }
    ]
  },
  {
    "id": "banquet-in-red",
    "title": "Banquet in Red",
    "client": "",
    "category": "Food & Beverage",
    "year": "2026",
    "location": "",
    "description": "A table of fine dishes styled against deep red: colour, texture and light arranged like a still life.",
    "featured": false,
    "status": "published",
    "cover": "assets/photo/banquet-in-red/01.webp",
    "thumb": "assets/photo/banquet-in-red/01-t.webp",
    "w": 1597,
    "h": 2400,
    "gallery": [
      {
        "src": "assets/photo/banquet-in-red/02.webp",
        "thumb": "assets/photo/banquet-in-red/02-t.webp",
        "w": 1333,
        "h": 2000,
        "alt": "A colourful sashimi bowl, soups and small plates arranged on a red table"
      }
    ]
  },
  {
    "id": "viet-phuc-coffee-ritual",
    "title": "Việt Phục Coffee Ritual",
    "client": "",
    "category": "Commercial",
    "year": "2026",
    "location": "",
    "description": "A café scene in traditional dress: the quiet ritual of making and sharing coffee, framed in warm light and rich colour.",
    "featured": false,
    "status": "published",
    "cover": "assets/photo/viet-phuc-coffee-ritual/01.webp",
    "thumb": "assets/photo/viet-phuc-coffee-ritual/01-t.webp",
    "w": 1920,
    "h": 2400,
    "gallery": [
      {
        "src": "assets/photo/viet-phuc-coffee-ritual/02.webp",
        "thumb": "assets/photo/viet-phuc-coffee-ritual/02-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "A model in a crimson ao dai and sneakers works on a laptop at a wooden table in a café"
      },
      {
        "src": "assets/photo/viet-phuc-coffee-ritual/03.webp",
        "thumb": "assets/photo/viet-phuc-coffee-ritual/03-t.webp",
        "w": 1200,
        "h": 1500,
        "alt": "Two models in traditional dress prepare pour-over coffee at a table beneath framed posters"
      },
      {
        "src": "assets/photo/viet-phuc-coffee-ritual/04.webp",
        "thumb": "assets/photo/viet-phuc-coffee-ritual/04-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "Two models in traditional dress sit at a table with a coffee set and a bottle in a café"
      }
    ]
  }
];
