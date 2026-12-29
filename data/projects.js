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
    "title": "Vietnamese Heritage",
    "client": "",
    "category": "Portrait",
    "year": "2026",
    "description": "Portraits in traditional Vietnamese dress: blue ao dai among lotus, pigeons and carved wood, then crimson and black against temple stone and terracotta walls, where heritage meets old architecture.",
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
        "alt": "A woman in a blue ao dai leans on a large ceramic teapot before a cabinet of antique teapots"
      },
      {
        "src": "assets/photo/du-an-2-02.webp",
        "alt": "A woman in a blue ao dai holds white lotus flowers, her reflection in a wooden mirror, pigeons on a brick wall"
      },
      {
        "src": "assets/photo/du-an-2-03.webp",
        "alt": "A woman arranges white lotus in a ceramic vase beside a wooden table, pigeons in a dark room"
      },
      {
        "src": "assets/photo/du-an-2-05.webp",
        "alt": "Side-profile close-up of a woman in a blue ao dai with a blue lotus petal in the foreground"
      },
      {
        "src": "assets/photo/du-an-2-06.webp",
        "alt": "A woman in a blue ao dai sips tea as sunlight streams through the window, a vase of dried lotus beside her"
      },
      {
        "src": "assets/photo/du-an-2-07.webp",
        "alt": "A woman in a blue ao dai stands by a window in a dark wooden room, looking out to the mountains"
      },
      {
        "src": "assets/photo/du-an-2-08.webp",
        "alt": "Close-up of a woman tilting her head beside white lotus"
      },
      {
        "src": "assets/photo/heritage-in-crimson/01.webp",
        "thumb": "assets/photo/heritage-in-crimson/01-t.webp",
        "w": 1920,
        "h": 2400,
        "alt": "A model in a crimson jacket and black dress stands before an altar table at a temple, white vases behind her and a blue sky above the roof"
      },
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
    "title": "Vietnamese Costume Stories",
    "client": "",
    "category": "Commercial",
    "year": "2026",
    "location": "",
    "description": "A café scene in traditional dress and a twelve-month wall calendar: the quiet ritual of making and sharing coffee, framed in warm light and a red backdrop.",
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
      },
      {
        "src": "assets/photo/twelve-months-in-viet-phuc/01.webp",
        "thumb": "assets/photo/twelve-months-in-viet-phuc/01-t.webp",
        "w": 1800,
        "h": 2400,
        "alt": "Wall calendar cover: a model in a black ao dai holds a giant coffee cup against a red backdrop"
      },
      {
        "src": "assets/photo/twelve-months-in-viet-phuc/02.webp",
        "thumb": "assets/photo/twelve-months-in-viet-phuc/02-t.webp",
        "w": 1500,
        "h": 2000,
        "alt": "Calendar page for January: a model in black seen from behind, a coffee cup tucked at her side"
      },
      {
        "src": "assets/photo/twelve-months-in-viet-phuc/03.webp",
        "thumb": "assets/photo/twelve-months-in-viet-phuc/03-t.webp",
        "w": 1500,
        "h": 2000,
        "alt": "Calendar page for February: a model in a plum brocade ao dai under a wide woven hat with red ribbons"
      },
      {
        "src": "assets/photo/twelve-months-in-viet-phuc/04.webp",
        "thumb": "assets/photo/twelve-months-in-viet-phuc/04-t.webp",
        "w": 1500,
        "h": 2000,
        "alt": "Calendar page for March: a model with headphones and a laptop, a coffee cup in hand"
      },
      {
        "src": "assets/photo/twelve-months-in-viet-phuc/05.webp",
        "thumb": "assets/photo/twelve-months-in-viet-phuc/05-t.webp",
        "w": 1500,
        "h": 2000,
        "alt": "Calendar page for April: a model in a patterned ao dai presents a red coffee gift box"
      },
      {
        "src": "assets/photo/twelve-months-in-viet-phuc/06.webp",
        "thumb": "assets/photo/twelve-months-in-viet-phuc/06-t.webp",
        "w": 1500,
        "h": 2000,
        "alt": "Calendar page for May: a model in black sits beside stacked red gift boxes on a woven mat"
      },
      {
        "src": "assets/photo/twelve-months-in-viet-phuc/07.webp",
        "thumb": "assets/photo/twelve-months-in-viet-phuc/07-t.webp",
        "w": 1500,
        "h": 2000,
        "alt": "Calendar page for June: a model in an olive-green robe and conical hat holds a coffee cup"
      },
      {
        "src": "assets/photo/twelve-months-in-viet-phuc/08.webp",
        "thumb": "assets/photo/twelve-months-in-viet-phuc/08-t.webp",
        "w": 1500,
        "h": 2000,
        "alt": "Calendar page for July: a model under a wide hat with softly blurred figures in the foreground"
      },
      {
        "src": "assets/photo/twelve-months-in-viet-phuc/09.webp",
        "thumb": "assets/photo/twelve-months-in-viet-phuc/09-t.webp",
        "w": 1500,
        "h": 2000,
        "alt": "Calendar page for August: a model in an olive-green robe seated, conical hat, coffee cup in hand"
      },
      {
        "src": "assets/photo/twelve-months-in-viet-phuc/10.webp",
        "thumb": "assets/photo/twelve-months-in-viet-phuc/10-t.webp",
        "w": 1500,
        "h": 2000,
        "alt": "Calendar page for September: a model in a yellow ao dai works at a laptop with headphones"
      },
      {
        "src": "assets/photo/twelve-months-in-viet-phuc/11.webp",
        "thumb": "assets/photo/twelve-months-in-viet-phuc/11-t.webp",
        "w": 1500,
        "h": 2000,
        "alt": "Calendar page for October: a model in a teal jacket and headband holds a coffee cup to her shoulder"
      },
      {
        "src": "assets/photo/twelve-months-in-viet-phuc/12.webp",
        "thumb": "assets/photo/twelve-months-in-viet-phuc/12-t.webp",
        "w": 1500,
        "h": 2000,
        "alt": "Calendar page for November: a model under a wide hat carries a tray with two cups"
      },
      {
        "src": "assets/photo/twelve-months-in-viet-phuc/13.webp",
        "thumb": "assets/photo/twelve-months-in-viet-phuc/13-t.webp",
        "w": 1500,
        "h": 2000,
        "alt": "Calendar page for December: a model in a black ao dai holds a giant coffee cup"
      }
    ]
  },
  {
    "id": "a-table-of-heritage",
    "title": "A Table of Heritage",
    "client": "",
    "category": "Commercial",
    "year": "2026",
    "location": "",
    "description": "A gathering in traditional costume around one long table, composed as a single tableau.",
    "featured": false,
    "status": "published",
    "cover": "assets/photo/a-table-of-heritage/01.webp",
    "thumb": "assets/photo/a-table-of-heritage/01-t.webp",
    "w": 2400,
    "h": 1350,
    "gallery": []
  },
  {
    "id": "faces-on-the-label",
    "title": "Faces on the Label",
    "client": "",
    "category": "Commercial",
    "year": "2026",
    "location": "",
    "description": "A limited-edition kombucha that puts the faces behind it on the label: formal portraits against a blue backdrop, carried through the bottle design and shot as a product story.",
    "featured": false,
    "status": "published",
    "cover": "assets/photo/faces-on-the-label/01.webp",
    "thumb": "assets/photo/faces-on-the-label/01-t.webp",
    "w": 1820,
    "h": 2276,
    "gallery": [
      {
        "src": "assets/photo/faces-on-the-label/02.webp",
        "thumb": "assets/photo/faces-on-the-label/02-t.webp",
        "w": 1611,
        "h": 2000,
        "alt": "Kombucha bottles with portrait labels nested in ice inside a red, white and blue striped crate"
      },
      {
        "src": "assets/photo/faces-on-the-label/03.webp",
        "thumb": "assets/photo/faces-on-the-label/03-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "Kombucha limited edition label design with two formal portraits against blue, on a striped red and blue background"
      },
      {
        "src": "assets/photo/faces-on-the-label/04.webp",
        "thumb": "assets/photo/faces-on-the-label/04-t.webp",
        "w": 1334,
        "h": 2000,
        "alt": "Formal portrait of a man in tinted glasses, white shirt and red neckerchief against a bright blue backdrop"
      },
      {
        "src": "assets/photo/faces-on-the-label/05.webp",
        "thumb": "assets/photo/faces-on-the-label/05-t.webp",
        "w": 1333,
        "h": 2000,
        "alt": "Formal portrait of a young man in glasses, white shirt and red neckerchief against a bright blue backdrop"
      }
    ]
  },
  {
    "id": "the-tasting-menu",
    "title": "The Tasting Menu",
    "client": "",
    "category": "Food & Beverage",
    "year": "2026",
    "location": "",
    "description": "Plated dishes against a warm clay backdrop, with menu layouts built around the photography.",
    "featured": false,
    "status": "published",
    "cover": "assets/photo/the-tasting-menu/01.webp",
    "thumb": "assets/photo/the-tasting-menu/01-t.webp",
    "w": 1920,
    "h": 2400,
    "gallery": [
      {
        "src": "assets/photo/the-tasting-menu/02.webp",
        "thumb": "assets/photo/the-tasting-menu/02-t.webp",
        "w": 1413,
        "h": 2000,
        "alt": "A fork lifts spaghetti from a bowl of pasta with lobster against a warm clay backdrop"
      },
      {
        "src": "assets/photo/the-tasting-menu/03.webp",
        "thumb": "assets/photo/the-tasting-menu/03-t.webp",
        "w": 1055,
        "h": 1491,
        "alt": "A hand with a fork cuts into a steak on a white plate set on stone, a lotus bud and leaves beside it"
      },
      {
        "src": "assets/photo/the-tasting-menu/04.webp",
        "thumb": "assets/photo/the-tasting-menu/04-t.webp",
        "w": 1414,
        "h": 2000,
        "alt": "Menu layout for a business lunch set, plated dishes on a dark background"
      },
      {
        "src": "assets/photo/the-tasting-menu/05.webp",
        "thumb": "assets/photo/the-tasting-menu/05-t.webp",
        "w": 1414,
        "h": 2000,
        "alt": "Menu layout for a grill combo, a table of dishes over a painted mountain landscape"
      },
      {
        "src": "assets/photo/the-tasting-menu/06.webp",
        "thumb": "assets/photo/the-tasting-menu/06-t.webp",
        "w": 1240,
        "h": 1754,
        "alt": "Menu layout for a set menu, plated dishes on stone against a pale sky"
      },
      {
        "src": "assets/photo/the-tasting-menu/07.webp",
        "thumb": "assets/photo/the-tasting-menu/07-t.webp",
        "w": 1414,
        "h": 2000,
        "alt": "Table card for a signature mocktail: two glasses on moss and bark against a warm backdrop"
      },
      {
        "src": "assets/photo/the-tasting-menu/08.webp",
        "thumb": "assets/photo/the-tasting-menu/08-t.webp",
        "w": 1407,
        "h": 2000,
        "alt": "Set Reunion menu poster: seven plated dishes, a lobster centrepiece and golden cutlery on a glittering gold table against deep red"
      }
    ]
  },
  {
    "id": "tables-with-a-view",
    "title": "Tables with a View",
    "client": "",
    "category": "Architecture & Interior",
    "year": "2026",
    "location": "",
    "description": "A dining room set for the evening: warm wood, red leather seating and a wall of windows opening onto the skyline.",
    "featured": false,
    "status": "published",
    "cover": "assets/photo/tables-with-a-view/01.webp",
    "thumb": "assets/photo/tables-with-a-view/01-t.webp",
    "w": 1920,
    "h": 2400,
    "gallery": [
      {
        "src": "assets/photo/tables-with-a-view/02.webp",
        "thumb": "assets/photo/tables-with-a-view/02-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "Dining tables with warm leather seating and glasses facing tall windows onto the skyline"
      },
      {
        "src": "assets/photo/tables-with-a-view/03.webp",
        "thumb": "assets/photo/tables-with-a-view/03-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "A glass candle holder and white flowers in the foreground of a long dining table, windows and greenery behind"
      },
      {
        "src": "assets/photo/tables-with-a-view/04.webp",
        "thumb": "assets/photo/tables-with-a-view/04-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "A table set with glasses and a small vase, red cushioned seating and a window with orange flowers"
      },
      {
        "src": "assets/photo/tables-with-a-view/05.webp",
        "thumb": "assets/photo/tables-with-a-view/05-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "A staff member in a light blouse arranges white flowers on a dining table"
      }
    ]
  },
  {
    "id": "the-art-of-the-pour",
    "title": "The Art of the Pour",
    "client": "",
    "category": "Food & Beverage",
    "year": "2026",
    "location": "",
    "description": "A study in craft and restraint, capturing the final details of a signature cocktail—from a delicate garnish to the last mist—against the bar’s intimate, low-lit atmosphere.",
    "status": "published",
    "featured": false,
    "cover": "https://lh3.googleusercontent.com/d/1APUXTh8_lEKjfO5FK5bK0lE2qR0UNavS=w2400",
    "thumb": "https://lh3.googleusercontent.com/d/1APUXTh8_lEKjfO5FK5bK0lE2qR0UNavS=w900",
    "w": 1600,
    "h": 2400,
    "gallery": [
      {
        "src": "https://lh3.googleusercontent.com/d/14A6ckmeo65pjEslSNt3ijqdiQCL3hAAJ=w2400",
        "thumb": "https://lh3.googleusercontent.com/d/14A6ckmeo65pjEslSNt3ijqdiQCL3hAAJ=w900",
        "w": 1600,
        "h": 2400,
        "alt": "A hand adds the final garnish to a foam-topped cocktail."
      },
      {
        "src": "https://lh3.googleusercontent.com/d/1BzuMZ8FoGG0B5ZxQoyN_CO5zVP7zKoTy=w2400",
        "thumb": "https://lh3.googleusercontent.com/d/1BzuMZ8FoGG0B5ZxQoyN_CO5zVP7zKoTy=w900",
        "w": 1600,
        "h": 2400,
        "alt": "A bartender mists a finished cocktail before it is served."
      },
      {
        "src": "https://lh3.googleusercontent.com/d/1gIukiaixMxiOvLMy1k99TtSPb9cgLJPb=w2400",
        "thumb": "https://lh3.googleusercontent.com/d/1gIukiaixMxiOvLMy1k99TtSPb9cgLJPb=w900",
        "w": 1600,
        "h": 2400,
        "alt": "A signature cocktail presented on the bar."
      }
    ]
  },
  {
    "id": "christmas-tea-gathering",
    "title": "A Christmas Tea Gathering",
    "client": "",
    "category": "Food & Beverage",
    "year": "2026",
    "location": "",
    "description": "An intimate Christmas gathering shaped by warm light, festive details and shared moments around the table. Portraits, cocktails and a beautifully set tea spread bring the season’s quiet elegance into focus.",
    "status": "published",
    "featured": false,
    "cover": "https://lh3.googleusercontent.com/d/1gpt2bhQjeYsegTK8rSyn2Zj_-mWlie9l=w2400",
    "thumb": "https://lh3.googleusercontent.com/d/1gpt2bhQjeYsegTK8rSyn2Zj_-mWlie9l=w900",
    "w": 1600,
    "h": 2400,
    "gallery": [
      {
        "src": "https://lh3.googleusercontent.com/d/1avhNFTcwfDtKcgN8whKNMhWBMZA4vR-9=w2400",
        "thumb": "https://lh3.googleusercontent.com/d/1avhNFTcwfDtKcgN8whKNMhWBMZA4vR-9=w900",
        "w": 1600,
        "h": 2400,
        "alt": "A guest enjoys a festive cocktail beside the Christmas table."
      },
      {
        "src": "https://lh3.googleusercontent.com/d/1nBfo5B3fw54noLTa_Pub1ok10iIVXu28=w2400",
        "thumb": "https://lh3.googleusercontent.com/d/1nBfo5B3fw54noLTa_Pub1ok10iIVXu28=w900",
        "w": 1600,
        "h": 2400,
        "alt": "A portrait with a pink cocktail beneath the Christmas tree."
      },
      {
        "src": "https://lh3.googleusercontent.com/d/1ONULOnZicNxeFK7ZOuhgFDLf38QSEH1b=w2400",
        "thumb": "https://lh3.googleusercontent.com/d/1ONULOnZicNxeFK7ZOuhgFDLf38QSEH1b=w900",
        "w": 1600,
        "h": 2400,
        "alt": "A guest pauses for a cocktail among the holiday decorations."
      },
      {
        "src": "https://lh3.googleusercontent.com/d/1NeDofANdk6uUvIqAnZpfJ4Ys-gXj2IEm=w2400",
        "thumb": "https://lh3.googleusercontent.com/d/1NeDofANdk6uUvIqAnZpfJ4Ys-gXj2IEm=w900",
        "w": 1600,
        "h": 2400,
        "alt": "A portrait holding a cocktail beside the Christmas tree."
      }
    ]
  },
  {
    "id": "marina-menu-collection",
    "title": "Marina Menu Collection",
    "client": "",
    "category": "Menu Design",
    "year": "2026",
    "location": "",
    "description": "Menu design for a fine-dining restaurant: a watercolour shoreline cover, set menus built around photographed dishes, a grill platter, soups, mains and a wine list. Shown with mockups.",
    "featured": false,
    "status": "published",
    "design": "F&B",
    "tile": false,
    "cover": "assets/photo/marina-menu-collection/01.webp",
    "thumb": "assets/photo/marina-menu-collection/01-t.webp",
    "w": 1536,
    "h": 1024,
    "gallery": [
      {
        "src": "assets/photo/marina-menu-collection/02.webp",
        "thumb": "assets/photo/marina-menu-collection/02-t.webp",
        "w": 1536,
        "h": 1024,
        "alt": "Mockup: an open menu showing the Combo Grill page beside the Set Menu Núi page",
        "caption": "Mockup"
      },
      {
        "src": "assets/photo/marina-menu-collection/03.webp",
        "thumb": "assets/photo/marina-menu-collection/03-t.webp",
        "w": 1536,
        "h": 1024,
        "alt": "Mockup: an open menu showing the Set Menu Đổi Mới page beside a page of main dishes",
        "caption": "Mockup"
      },
      {
        "src": "assets/photo/marina-menu-collection/04.webp",
        "thumb": "assets/photo/marina-menu-collection/04-t.webp",
        "w": 1240,
        "h": 1754,
        "alt": "Set Menu Đổi Mới page: plated dishes on stone with blossom branches"
      },
      {
        "src": "assets/photo/marina-menu-collection/05.webp",
        "thumb": "assets/photo/marina-menu-collection/05-t.webp",
        "w": 1240,
        "h": 1754,
        "alt": "Set Menu Đất page: six plated dishes on a blush watercolour ground"
      },
      {
        "src": "assets/photo/marina-menu-collection/06.webp",
        "thumb": "assets/photo/marina-menu-collection/06-t.webp",
        "w": 1240,
        "h": 1754,
        "alt": "Set Menu Nước page: six plated dishes on blue watercolour"
      },
      {
        "src": "assets/photo/marina-menu-collection/07.webp",
        "thumb": "assets/photo/marina-menu-collection/07-t.webp",
        "w": 1240,
        "h": 1754,
        "alt": "Set Menu Giao Thoa page: six plated dishes on a blue and sand watercolour"
      },
      {
        "src": "assets/photo/marina-menu-collection/08.webp",
        "thumb": "assets/photo/marina-menu-collection/08-t.webp",
        "w": 1240,
        "h": 1754,
        "alt": "Combo Grill page: a grill platter with lobster, scallops and skewers against a misty mountain painting"
      },
      {
        "src": "assets/photo/marina-menu-collection/09.webp",
        "thumb": "assets/photo/marina-menu-collection/09-t.webp",
        "w": 1240,
        "h": 1754,
        "alt": "Set Menu Núi page: a typographic course list on textured paper with ink mountains"
      },
      {
        "src": "assets/photo/marina-menu-collection/10.webp",
        "thumb": "assets/photo/marina-menu-collection/10-t.webp",
        "w": 1240,
        "h": 1754,
        "alt": "Soup page: three soups in lidded white bowls"
      },
      {
        "src": "assets/photo/marina-menu-collection/11.webp",
        "thumb": "assets/photo/marina-menu-collection/11-t.webp",
        "w": 1240,
        "h": 1754,
        "alt": "Main dishes page: steak, lobster and crab on white plates"
      },
      {
        "src": "assets/photo/marina-menu-collection/12.webp",
        "thumb": "assets/photo/marina-menu-collection/12-t.webp",
        "w": 1240,
        "h": 1754,
        "alt": "Wine list page: sparkling, white and red wines with prices"
      }
    ]
  },
  {
    "id": "selavia-phu-quoc",
    "title": "Selavia Phú Quốc",
    "client": "TTC Phú Quốc",
    "category": "Real Estate Marketing",
    "year": "2026",
    "location": "Phú Quốc",
    "description": "Marketing design for Selavia, a resort real-estate project on Phú Quốc, created for the developer TTC Phú Quốc: brochures, roll-up standees, key visuals, a retail-street poster and Facebook campaign posts in a teal and gold palette.",
    "featured": false,
    "status": "published",
    "design": "Real Estate",
    "tile": false,
    "cover": "assets/photo/selavia-phu-quoc/01.webp",
    "thumb": "assets/photo/selavia-phu-quoc/01-t.webp",
    "w": 2000,
    "h": 1125,
    "gallery": [
      {
        "src": "assets/photo/selavia-phu-quoc/02.webp",
        "thumb": "assets/photo/selavia-phu-quoc/02-t.webp",
        "w": 2000,
        "h": 1125,
        "alt": "Selavia Vela brochure: folded cover and both inside spreads, with a woman in a yellow gown on a boat before a seaside tower"
      },
      {
        "src": "assets/photo/selavia-phu-quoc/03.webp",
        "thumb": "assets/photo/selavia-phu-quoc/03-t.webp",
        "w": 2000,
        "h": 1125,
        "alt": "Selavia Mira brochure: folded cover and both inside spreads, with a resort hotel tower and floor plans"
      },
      {
        "src": "assets/photo/selavia-phu-quoc/04.webp",
        "thumb": "assets/photo/selavia-phu-quoc/04-t.webp",
        "w": 2000,
        "h": 1125,
        "alt": "Mockup: a roll-up standee for Selavia Vela unrolled by a man in a white shirt",
        "caption": "Mockup"
      },
      {
        "src": "assets/photo/selavia-phu-quoc/05.webp",
        "thumb": "assets/photo/selavia-phu-quoc/05-t.webp",
        "w": 2000,
        "h": 1125,
        "alt": "Four roll-up standees for Selavia, in teal and gold and in blue, themed around APEC 2027"
      },
      {
        "src": "assets/photo/selavia-phu-quoc/06.webp",
        "thumb": "assets/photo/selavia-phu-quoc/06-t.webp",
        "w": 1340,
        "h": 2000,
        "alt": "Key visual with a gold headline, a family making a heart shape and a cut-away island block with gold coins"
      },
      {
        "src": "assets/photo/selavia-phu-quoc/07.webp",
        "thumb": "assets/photo/selavia-phu-quoc/07-t.webp",
        "w": 1600,
        "h": 1600,
        "alt": "Mockup: Facebook post carrying the gold-location key visual and three supporting tiles",
        "caption": "Mockup"
      },
      {
        "src": "assets/photo/selavia-phu-quoc/08.webp",
        "thumb": "assets/photo/selavia-phu-quoc/08-t.webp",
        "w": 1407,
        "h": 2000,
        "alt": "Selashine Eco-Shop poster: a floating island collage of shophouses, beach, waterfall and bay"
      },
      {
        "src": "assets/photo/selavia-phu-quoc/09.webp",
        "thumb": "assets/photo/selavia-phu-quoc/09-t.webp",
        "w": 2000,
        "h": 1340,
        "alt": "Key visual: a hand holds a floating island of seaside buildings above a waterfall, with green 3D lettering"
      },
      {
        "src": "assets/photo/selavia-phu-quoc/10.webp",
        "thumb": "assets/photo/selavia-phu-quoc/10-t.webp",
        "w": 1993,
        "h": 2000,
        "alt": "Social layout: the green-living key visual above three portrait tiles of people among tropical plants"
      },
      {
        "src": "assets/photo/selavia-phu-quoc/11.webp",
        "thumb": "assets/photo/selavia-phu-quoc/11-t.webp",
        "w": 1600,
        "h": 1600,
        "alt": "Mockup: Facebook post with a five-star headline, a couple in black and seaside buildings, plus three tiles",
        "caption": "Mockup"
      },
      {
        "src": "assets/photo/selavia-phu-quoc/12.webp",
        "thumb": "assets/photo/selavia-phu-quoc/12-t.webp",
        "w": 1600,
        "h": 1600,
        "alt": "Mockup: Facebook post with the green-living key visual and three portrait tiles",
        "caption": "Mockup"
      }
    ]
  },
  {
    "id": "saigonese-table",
    "title": "Saigonese Table",
    "client": "",
    "category": "Social Media Design",
    "year": "2026",
    "location": "",
    "description": "Social campaign visuals for a modern Saigon fine-dining restaurant: tapas and set-menu posts styled with lotus and stone, birthday and private-event moments by the river, a Christmas afternoon tea promotion and a restaurant introduction.",
    "featured": false,
    "status": "published",
    "design": "F&B",
    "tile": false,
    "cover": "assets/photo/saigonese-table/01.webp",
    "thumb": "assets/photo/saigonese-table/01-t.webp",
    "w": 2400,
    "h": 2000,
    "gallery": [
      {
        "src": "assets/photo/saigonese-table/02.webp",
        "thumb": "assets/photo/saigonese-table/02-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "Set The Golden Blossom: five plated dishes arranged among lotus leaves and buds on a dark stone surface"
      },
      {
        "src": "assets/photo/saigonese-table/03.webp",
        "thumb": "assets/photo/saigonese-table/03-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "Set The Pure Lotus: five plated dishes among lotus leaves and a lotus bud"
      },
      {
        "src": "assets/photo/saigonese-table/04.webp",
        "thumb": "assets/photo/saigonese-table/04-t.webp",
        "w": 2000,
        "h": 1667,
        "alt": "Social post with six plated dishes on a terracotta ground and three detail tiles of soups and a steak"
      },
      {
        "src": "assets/photo/saigonese-table/05.webp",
        "thumb": "assets/photo/saigonese-table/05-t.webp",
        "w": 2000,
        "h": 1992,
        "alt": "Birthday post: a woman at a rooftop table with a lit Happy Birthday sign before a lit bridge at night, with three portrait tiles"
      },
      {
        "src": "assets/photo/saigonese-table/06.webp",
        "thumb": "assets/photo/saigonese-table/06-t.webp",
        "w": 2000,
        "h": 1992,
        "alt": "Private Moment post: a woman photographs a Happy Birthday table laid with dishes, a lit bridge behind, with three event tiles"
      },
      {
        "src": "assets/photo/saigonese-table/07.webp",
        "thumb": "assets/photo/saigonese-table/07-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "Christmas Afternoon Tea post: a tea tray with desserts and a miniature village among candles and fir trees"
      },
      {
        "src": "assets/photo/saigonese-table/08.webp",
        "thumb": "assets/photo/saigonese-table/08-t.webp",
        "w": 2000,
        "h": 1992,
        "alt": "Restaurant introduction: a brand mark over a blurred dining room, with three tiles of table settings and service"
      },
      {
        "src": "assets/photo/saigonese-table/09.webp",
        "thumb": "assets/photo/saigonese-table/09-t.webp",
        "w": 1407,
        "h": 2000,
        "alt": "Set Reunion menu poster: seven plated dishes, a lobster centrepiece and golden cutlery on a glittering gold table against deep red"
      }
    ]
  },
  {
    "id": "festive-afternoon-tea",
    "title": "Festive Afternoon Tea",
    "client": "",
    "category": "Food & Beverage",
    "year": "2026",
    "location": "Ho Chi Minh City",
    "description": "A festive afternoon tea in a heritage Saigon hotel: Santa-belt and snowflake petit fours, a gold tray of savouries, tea poured at the table and the lobby Christmas tree.",
    "featured": false,
    "status": "published",
    "cover": "assets/photo/festive-afternoon-tea/01.webp",
    "thumb": "assets/photo/festive-afternoon-tea/01-t.webp",
    "w": 1600,
    "h": 2000,
    "gallery": [
      {
        "src": "assets/photo/festive-afternoon-tea/02.webp",
        "thumb": "assets/photo/festive-afternoon-tea/02-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "A festive afternoon tea table: snow-dusted golden branch tree with baubles and glass terrariums, a gold tray of bites, teapots and two glasses of champagne"
      },
      {
        "src": "assets/photo/festive-afternoon-tea/03.webp",
        "thumb": "assets/photo/festive-afternoon-tea/03-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "Overhead view of the festive tea table: gold tray of savouries and petit fours, jam trio, teacups and a hand holding a champagne glass beneath the snowy branches"
      },
      {
        "src": "assets/photo/festive-afternoon-tea/04.webp",
        "thumb": "assets/photo/festive-afternoon-tea/04-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "Overhead view of a gold-rimmed tray of festive afternoon tea bites beside a teapot, cup and jam trio, framed by frosted branches"
      },
      {
        "src": "assets/photo/festive-afternoon-tea/05.webp",
        "thumb": "assets/photo/festive-afternoon-tea/05-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "A hand lifts a crisp skewered savoury over a gold tray of festive tea bites"
      },
      {
        "src": "assets/photo/festive-afternoon-tea/06.webp",
        "thumb": "assets/photo/festive-afternoon-tea/06-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "Top-down view of two hands holding a Santa-belt dessert and a snowflake dessert over the tea tray"
      },
      {
        "src": "assets/photo/festive-afternoon-tea/07.webp",
        "thumb": "assets/photo/festive-afternoon-tea/07-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "Tea poured from a white porcelain teapot into a cup, with scones and savouries on a gold tray"
      },
      {
        "src": "assets/photo/festive-afternoon-tea/08.webp",
        "thumb": "assets/photo/festive-afternoon-tea/08-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "Hotel lobby with a tall Christmas tree hung with wish cards, mustard velvet armchairs and a guest in a white gown by the window"
      },
      {
        "src": "assets/photo/festive-afternoon-tea/09.webp",
        "thumb": "assets/photo/festive-afternoon-tea/09-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "A woman in a black lace gown holds a glass of champagne beside the Christmas tree hung with wish cards"
      },
      {
        "src": "assets/photo/festive-afternoon-tea/10.webp",
        "thumb": "assets/photo/festive-afternoon-tea/10-t.webp",
        "w": 1333,
        "h": 2000,
        "alt": "A woman in a silver beaded strapless gown leans against a dark wooden display cabinet, holding a mirrored clutch"
      },
      {
        "src": "assets/photo/festive-afternoon-tea/11.webp",
        "thumb": "assets/photo/festive-afternoon-tea/11-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "A woman in a silver strapless gown glances over her shoulder in a warm panelled corridor"
      },
      {
        "src": "assets/photo/festive-afternoon-tea/12.webp",
        "thumb": "assets/photo/festive-afternoon-tea/12-t.webp",
        "w": 1600,
        "h": 2000,
        "alt": "Window corner with sheer gold curtains, cushioned daybed, caged candle lamps, tea jars and an antique telephone"
      }
    ]
  }
];
