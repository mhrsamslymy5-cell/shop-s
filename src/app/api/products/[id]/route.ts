import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { rowToProduct } from "@/lib/utils";
import { getAdminSession } from "@/lib/auth";

export async function GET(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const row = db
    .prepare("SELECT * FROM products WHERE id = ? OR slug = ?")
    .get(isNaN(Number(id)) ? -1 : Number(id), id) as any;
  if (!row) return NextResponse.json({ error: "یافت نشد" }, { status: 404 });
  return NextResponse.json({ product: rowToProduct(row) });
}

export async function PUT(req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });

  const { id } = await params;
  const body = await req.json();

  db.prepare(`
    UPDATE products SET name=@name, brand=@brand, category=@category, description=@description,
      specs=@specs, price=@price, discountPrice=@discountPrice, images=@images, colors=@colors,
      sizes=@sizes, stock=@stock, isNew=@isNew, isBestSeller=@isBestSeller
    WHERE id=@id
  `).run({
    id: Number(id),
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

  return NextResponse.json({ ok: true });
}

export async function DELETE(_req: NextRequest, { params }: { params: Promise<{ id: string }> }) {
  const session = await getAdminSession();
  if (!session) return NextResponse.json({ error: "دسترسی غیرمجاز" }, { status: 401 });

  const { id } = await params;
  db.prepare("DELETE FROM products WHERE id = ?").run(Number(id));
  return NextResponse.json({ ok: true });
}
