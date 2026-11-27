# Rizo Market — Toʻliq Modulli Veb-Ilova (Full-Stack Frontend Architecture)

Ushbu loyiha zamonaviy elektron tijorat platformasi (marketplace) boʻlib, barcha qismlari professional tarzda alohida-alohida modullarga yoyib chiqilgan.

---

## 📁 Loyiha Strukturasi:

```text
Super game/
│
├── index.html                     # Asosiy kirish nuqtasi (Barcha modullarni birlashtiruvchi)
├── README.md                      # Loyiha qoʻllanmasi va arxitektura tushuntirishi
│
├── data/                          # Xom ma'lumotlar (JSON formatida)
│   ├── products.json              # 75 ta mahsulotning toʻliq ma'lumotlari
│   └── categories.json            # Kategoriyalar va mahsulotlar soni
│
├── img/                           # Barcha 75 ta mahsulotning haqiqiy .jpg fotosuratlari
│   ├── 1.jpg ... 225.jpg
│
├── css/                           # Stillar va Dizayn tizimi
│   ├── style.css                  # Barcha CSS modullarini ulovchi asosiy fayl
│   ├── variables.css              # Ranglar palitrasi, mavzular va CSS oʻzgaruvchilar
│   ├── base.css                   # Tipografiya va umumiy reset stillari
│   ├── layout.css                 # Sidebar, topbar, qidiruv paneli va footer maketi
│   ├── cards.css                  # Mahsulot kartochkalari, nishonlar, oylik toʻlov teglari
│   ├── views.css                  # Mahsulot tafsilotlari, savatcha, buyurtma formalari
│   ├── chat.css                   # Smart AI Maslahatchi oynasi, animatsiyali FAB tugmasi
│   └── responsive.css             # Mobil va planshet moslashuvchanligi (Media queries)
│
└── js/                            # JavaScript Modullari
    ├── config.js                  # Global konfiguratsiya va konstantalar
    ├── router.js                  # Sahifalar marshrutizatori (Hash router)
    ├── main.js                    # DOM yuklanganda ishga tushiruvchi asosiy skript
    │
    ├── data/                      # Dastur ichki ma'lumotlar bazasi
    │   ├── products.js            # 75 ta mahsulot ob'yektlari
    │   ├── categories.js          # Kategoriyalar roʻyxati va ikonlari
    │   └── faq.js                 # Savol-javoblar bazasi (FAQ)
    │
    ├── utils/                     # Yordamchi vositalar
    │   ├── helpers.js             # Formatlash, reyting, narx, toast xabarlari
    │   ├── storage.js             # LocalStorage boshqaruvi va holat (state)
    │   └── icons.js               # SVG ikonlar toʻplami
    │
    ├── modules/                   # Mustaqil funksional modullar
    │   ├── ai-assistant.js        # Smart AI Maslahatchi dvigateli (Semantik qidiruv)
    │   ├── cart.js                # Savatcha, hisob-kitob va promokodlar
    │   └── theme.js               # Kunduzgi/tungi rejim va aksent ranglar
    │
    └── views/                     # Sahifalar render qilish funksiyalari
        ├── home.js                # Bosh sahifa (Bannerlar, aksiyalar)
        ├── catalog.js             # Katalog, saralash va filtrlar
        ├── product.js             # Mahsulot tafsilotlari sahifasi
        ├── checkout.js            # Savatcha va rasmiylashtirish koʻrinishlari
        └── admin.js               # Buyurtmalar tarixi, sevimlilar va admin panel
```

---

## 🚀 Ishga tushirish:
Hech qanday maxsus server yoki oʻrnatish talab qilinmaydi. Shunchaki `index.html` faylini istalgan brauzerda oching!
