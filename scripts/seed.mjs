// scripts/seed.mjs
// Run with: npm run seed
// Populates the SQLite database with sample clothing products so the store
// is not empty on first run. Safe to run multiple times (it clears and
// re-inserts the "products" table only; orders and users are left intact).

import Database from "better-sqlite3";
import path from "path";
import fs from "fs";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const dataDir = path.join(__dirname, "..", "data");
if (!fs.existsSync(dataDir)) fs.mkdirSync(dataDir, { recursive: true });

const db = new Database(path.join(dataDir, "store.db"));
db.pragma("journal_mode = WAL");

db.exec(`
CREATE TABLE IF NOT EXISTS products (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  slug TEXT UNIQUE NOT NULL,
  name TEXT NOT NULL,
  brand TEXT DEFAULT '',
  category TEXT NOT NULL,
  description TEXT DEFAULT '',
  specs TEXT DEFAULT '[]',
  price INTEGER NOT NULL,
  discountPrice INTEGER,
  images TEXT NOT NULL DEFAULT '[]',
  colors TEXT NOT NULL DEFAULT '[]',
  sizes TEXT NOT NULL DEFAULT '[]',
  stock INTEGER NOT NULL DEFAULT 0,
  isNew INTEGER DEFAULT 0,
  isBestSeller INTEGER DEFAULT 0,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS orders (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  trackingCode TEXT UNIQUE NOT NULL,
  firstName TEXT NOT NULL,
  lastName TEXT NOT NULL,
  phone TEXT NOT NULL,
  province TEXT NOT NULL,
  city TEXT NOT NULL,
  address TEXT NOT NULL,
  postalCode TEXT NOT NULL,
  notes TEXT DEFAULT '',
  items TEXT NOT NULL,
  subtotal INTEGER NOT NULL,
  shippingCost INTEGER NOT NULL DEFAULT 0,
  total INTEGER NOT NULL,
  paymentStatus TEXT NOT NULL DEFAULT 'در انتظار پرداخت',
  shippingStatus TEXT NOT NULL DEFAULT 'در انتظار پرداخت',
  receiptImage TEXT,
  userId INTEGER,
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);

CREATE TABLE IF NOT EXISTS users (
  id INTEGER PRIMARY KEY AUTOINCREMENT,
  firstName TEXT NOT NULL,
  lastName TEXT NOT NULL,
  phone TEXT UNIQUE NOT NULL,
  passwordHash TEXT NOT NULL,
  address TEXT DEFAULT '',
  createdAt TEXT NOT NULL DEFAULT (datetime('now'))
);
`);

function img(seed) {
  return `https://picsum.photos/seed/${seed}/900/1100`;
}

const products = [
  {
    name: "پیراهن مردانه کلاسیک",
    brand: "Urban Style",
    category: "مردانه",
    description: "پیراهن نخی مردانه با برش کلاسیک، مناسب استفاده روزمره و اداری. پارچه‌ای نرم و تنفس‌پذیر دارد و به راحتی با شلوار پارچه‌ای یا جین ست می‌شود.",
    price: 850000,
    discountPrice: 690000,
    images: [img("shirt1a"), img("shirt1b"), img("shirt1c")],
    colors: ["سفید", "آبی", "مشکی"],
    sizes: ["M", "L", "XL"],
    stock: 24,
    isNew: 1,
    isBestSeller: 1,
    specs: [{ label: "جنس", value: "نخی ۱۰۰٪" }, { label: "کشور تولید", value: "ایران" }, { label: "نوع یقه", value: "کلاسیک" }],
  },
  {
    name: "تی‌شرت اورسایز مردانه",
    brand: "StreetLine",
    category: "مردانه",
    description: "تی‌شرت اورسایز با پارچه پنبه‌ای سنگین، طراحی مینیمال و برش راحت برای استایل خیابانی.",
    price: 420000,
    discountPrice: null,
    images: [img("tshirt1a"), img("tshirt1b")],
    colors: ["مشکی", "بژ", "سبز"],
    sizes: ["S", "M", "L", "XL"],
    stock: 40,
    isNew: 1,
    isBestSeller: 0,
    specs: [{ label: "جنس", value: "پنبه سنگین" }, { label: "برش", value: "اورسایز" }],
  },
  {
    name: "شلوار جین اسلیم مردانه",
    brand: "Denim Co",
    category: "مردانه",
    description: "شلوار جین اسلیم‌فیت با کشسانی مناسب، دوخت مقاوم و رنگ ثابت پس از شست‌وشو.",
    price: 1200000,
    discountPrice: 980000,
    images: [img("jeans1a"), img("jeans1b")],
    colors: ["آبی", "مشکی"],
    sizes: ["M", "L", "XL", "XXL"],
    stock: 18,
    isNew: 0,
    isBestSeller: 1,
    specs: [{ label: "جنس", value: "جین کشی" }, { label: "برش", value: "اسلیم‌فیت" }],
  },
  {
    name: "کاپشن زمستانه مردانه",
    brand: "Urban Style",
    category: "مردانه",
    description: "کاپشن گرم زمستانه با پوشش ضدآب و آستری پشمی، مناسب هوای سرد.",
    price: 2450000,
    discountPrice: 1990000,
    images: [img("coat1a"), img("coat1b")],
    colors: ["مشکی", "سرمه‌ای"],
    sizes: ["M", "L", "XL"],
    stock: 12,
    isNew: 0,
    isBestSeller: 1,
    specs: [{ label: "جنس رویه", value: "ضدآب" }, { label: "آستری", value: "پشمی" }],
  },
  {
    name: "پیراهن مجلسی زنانه",
    brand: "Bella Moda",
    category: "زنانه",
    description: "پیراهن مجلسی با طراحی شیک و پارچه‌ای لطیف، مناسب مهمانی‌ها و مراسم رسمی.",
    price: 1650000,
    discountPrice: 1290000,
    images: [img("dress1a"), img("dress1b"), img("dress1c")],
    colors: ["قرمز", "مشکی", "بژ"],
    sizes: ["S", "M", "L"],
    stock: 15,
    isNew: 1,
    isBestSeller: 1,
    specs: [{ label: "جنس", value: "کرپ" }, { label: "پوشش", value: "آستین‌دار" }],
  },
  {
    name: "بلوز زنانه ساده",
    brand: "Bella Moda",
    category: "زنانه",
    description: "بلوز ساده و راحت با پارچه نخی، مناسب استفاده روزمره.",
    price: 590000,
    discountPrice: null,
    images: [img("blouse1a"), img("blouse1b")],
    colors: ["سفید", "صورتی", "مشکی"],
    sizes: ["XS", "S", "M", "L"],
    stock: 30,
    isNew: 1,
    isBestSeller: 0,
    specs: [{ label: "جنس", value: "نخی" }],
  },
  {
    name: "شلوار پارچه‌ای زنانه",
    brand: "ClassyWear",
    category: "زنانه",
    description: "شلوار پارچه‌ای با برش راسته و کمر کشی راحت، مناسب محیط کار و مهمانی.",
    price: 780000,
    discountPrice: 650000,
    images: [img("pants1a"), img("pants1b")],
    colors: ["مشکی", "بژ", "طوسی"],
    sizes: ["S", "M", "L", "XL"],
    stock: 22,
    isNew: 0,
    isBestSeller: 1,
    specs: [{ label: "جنس", value: "پارچه‌ای" }, { label: "برش", value: "راسته" }],
  },
  {
    name: "مانتو اسپرت زنانه",
    brand: "ClassyWear",
    category: "زنانه",
    description: "مانتو اسپرت با طراحی مدرن، سبک و مناسب فصل بهار و تابستان.",
    price: 1100000,
    discountPrice: null,
    images: [img("manto1a"), img("manto1b")],
    colors: ["مشکی", "سبز", "بژ"],
    sizes: ["S", "M", "L", "XL"],
    stock: 20,
    isNew: 1,
    isBestSeller: 0,
    specs: [{ label: "جنس", value: "لینن" }],
  },
  {
    name: "ست تی‌شرت و شلوارک پسرانه",
    brand: "Kids Fun",
    category: "بچگانه",
    description: "ست راحت تابستانه پسرانه، پارچه نخی و طرح‌های شاد.",
    price: 480000,
    discountPrice: 390000,
    images: [img("kids1a"), img("kids1b")],
    colors: ["آبی", "قرمز", "زرد"],
    sizes: ["S", "M", "L"],
    stock: 35,
    isNew: 1,
    isBestSeller: 1,
    specs: [{ label: "جنس", value: "نخی" }, { label: "رده سنی", value: "۴ تا ۱۰ سال" }],
  },
  {
    name: "پیراهن دخترانه گلدار",
    brand: "Kids Fun",
    category: "بچگانه",
    description: "پیراهن دخترانه با طرح گلدار، پارچه نرم و راحت مناسب فصل بهار.",
    price: 520000,
    discountPrice: null,
    images: [img("kidsgirl1a"), img("kidsgirl1b")],
    colors: ["صورتی", "بنفش", "سفید"],
    sizes: ["S", "M", "L"],
    stock: 28,
    isNew: 1,
    isBestSeller: 0,
    specs: [{ label: "جنس", value: "کاتن" }, { label: "رده سنی", value: "۳ تا ۸ سال" }],
  },
  {
    name: "کمربند چرم اصل",
    brand: "LeatherHouse",
    category: "اکسسوری",
    description: "کمربند چرم طبیعی با دوخت مقاوم و سگک فلزی ضدزنگ.",
    price: 390000,
    discountPrice: 320000,
    images: [img("belt1a"), img("belt1b")],
    colors: ["مشکی", "قهوه‌ای"],
    sizes: ["M", "L", "XL"],
    stock: 50,
    isNew: 0,
    isBestSeller: 1,
    specs: [{ label: "جنس", value: "چرم طبیعی" }],
  },
  {
    name: "کلاه بیسبالی",
    brand: "StreetLine",
    category: "اکسسوری",
    description: "کلاه بیسبالی با تنظیم پشت سری، مناسب استفاده روزمره.",
    price: 260000,
    discountPrice: null,
    images: [img("cap1a"), img("cap1b")],
    colors: ["مشکی", "سفید", "سرمه‌ای"],
    sizes: ["M", "L"],
    stock: 60,
    isNew: 1,
    isBestSeller: 0,
    specs: [{ label: "جنس", value: "کتان" }],
  },
  {
    name: "شال و روسری ابریشمی",
    brand: "Bella Moda",
    category: "اکسسوری",
    description: "شال ابریشمی با طرح‌های ظریف و رنگ‌بندی متنوع، مناسب هدیه و استفاده روزانه.",
    price: 340000,
    discountPrice: 280000,
    images: [img("scarf1a"), img("scarf1b")],
    colors: ["قرمز", "طلایی", "مشکی"],
    sizes: [],
    stock: 45,
    isNew: 0,
    isBestSeller: 1,
    specs: [{ label: "جنس", value: "ابریشم مصنوعی" }],
  },
];

const insert = db.prepare(`
  INSERT INTO products (slug, name, brand, category, description, specs, price, discountPrice, images, colors, sizes, stock, isNew, isBestSeller)
  VALUES (@slug, @name, @brand, @category, @description, @specs, @price, @discountPrice, @images, @colors, @sizes, @stock, @isNew, @isBestSeller)
`);

function slugify(name) {
  return (
    name
      .trim()
      .toLowerCase()
      .replace(/[^a-z0-9آ-ی\s-]/gi, "")
      .replace(/\s+/g, "-") +
    "-" +
    Math.random().toString(36).slice(2, 7)
  );
}

const existingCount = db.prepare("SELECT COUNT(*) as c FROM products").get().c;
if (existingCount > 0) {
  console.log(`⚠️  دیتابیس در حال حاضر ${existingCount} محصول دارد. برای جلوگیری از داده تکراری، seed متوقف شد.`);
  console.log("اگر می‌خواهید دوباره seed کنید، ابتدا جدول products را خالی کنید یا فایل data/store.db را حذف کنید.");
  process.exit(0);
}

const insertMany = db.transaction((items) => {
  for (const p of items) {
    insert.run({
      slug: slugify(p.name),
      name: p.name,
      brand: p.brand,
      category: p.category,
      description: p.description,
      specs: JSON.stringify(p.specs),
      price: p.price,
      discountPrice: p.discountPrice,
      images: JSON.stringify(p.images),
      colors: JSON.stringify(p.colors),
      sizes: JSON.stringify(p.sizes),
      stock: p.stock,
      isNew: p.isNew,
      isBestSeller: p.isBestSeller,
    });
  }
});

insertMany(products);

console.log(`✅ ${products.length} محصول نمونه با موفقیت اضافه شد.`);
