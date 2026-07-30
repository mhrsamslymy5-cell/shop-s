import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { rowToProduct, slugify } from "@/lib/utils";
import { getAdminSession } from "@/lib/auth";

export async function GET(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const q = searchParams.get("q")?.trim();
  const category = searchParams.get("category");
  const color = searchParams.get("color");
  const size = searchParams.get("size");
  const brand = searchParams.get("brand");
  const minPrice = searchParams.get("minPrice");
  const maxPrice = searchParams.get("maxPrice");
  const tag = searchParams.get("tag"); // 'new' | 'bestseller' | 'discount'

  let sql = "SELECT * FROM products WHERE 1=1";
  const params: any[] = [];

  if (q) {
    sql += " AND (name LIKE ? OR brand LIKE ? OR category LIKE ?)";
    params.push(`%${q}%`, `%${q}%`, `%${q}%`);
  }
  if (category) {
    sql += " AND category = ?";
    params.push(category);
  }
  if (brand) {
    sql += " AND brand = ?";
    params.push(brand);
  }
  if (minPrice) {
    sql += " AND COALESCE(discountPrice, price) >= ?";
    params.push(Number(minPrice));
  }
  if (maxPrice) {
    sql += " AND COALESCE(discountPrice, price) <= ?";
    params.push(Number(maxPrice));
  }
  if (tag === "new") sql += " AND isNew = 1";
  if (tag === "bestseller") sql += " AND isBestSeller = 1";
  if (tag === "discount") sql += " AND discountPrice IS NOT NULL";

  sql += " ORDER BY createdAt DESC";

  const rows = db.prepare(sql).all(...params) as any[];
  let products = rows.map(rowToProduct);

  if (color) products = products.filter((p) => p.colors.includes(color));
  if (size) products = products.filter((p) => p.sizes.includes(size));

  return NextResponse.json({ products });
}

export async function POST(req: NextRequest) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });

  const body = await req.json();
  const slug = slugify(body.name);

  const stmt = db.prepare(`
    INSERT INTO products (slug, name, brand, category, description, specs, price, discountPrice, images, colors, sizes, stock, isNew, isBestSeller)
    VALUES (@slug, @name, @brand, @category, @description, @specs, @price, @discountPrice, @images, @colors, @sizes, @stock, @isNew, @isBestSeller)
  `);
  const info = stmt.run({
    slug,
    name: body.name,
    brand: body.brand || "",
    category: body.category,
    description: body.description || "",
    specs: JSON.stringify(body.specs || []),
    price: body.price,
    discountPrice: body.discountPrice || null,
    images: JSON.stringify(body.images || []),
    colors: JSON.stringify(body.colors || []),
    sizes: JSON.stringify(body.sizes || []),
    stock: body.stock || 0,
    isNew: body.isNew ? 1 : 0,
    isBestSeller: body.isBestSeller ? 1 : 0,
  });

  return NextResponse.json({ id: info.lastInsertRowid, slug });
}
