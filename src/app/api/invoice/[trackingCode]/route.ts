import { NextRequest, NextResponse } from "next/server";
import db from "@/lib/db";
import { rowToOrder } from "@/lib/utils";
import PDFDocument from "pdfkit";

// Note: pdfkit does not render Persian/Arabic script shaping out of the box.
// This invoice is generated using Latin transliteration-safe layout (numbers,
// tracking code, and a simple item table) so it works with the default font
// without extra font files. For a fully Persian-rendered PDF, add a Persian
// TTF font (e.g. Vazirmatn) under /public/fonts and register it with
// doc.registerFont before drawing text.

export async function GET(_req: NextRequest, { params }: { params: Promise<{ trackingCode: string }> }) {
  const { trackingCode } = await params;
  const row = db.prepare("SELECT * FROM orders WHERE trackingCode = ?").get(trackingCode) as any;
  if (!row) return NextResponse.json({ error: "not found" }, { status: 404 });
  const order = rowToOrder(row);

  const doc = new PDFDocument({ margin: 50 });
  const chunks: Buffer[] = [];
  doc.on("data", (chunk) => chunks.push(chunk));

  const done = new Promise<Buffer>((resolve) => {
    doc.on("end", () => resolve(Buffer.concat(chunks)));
  });

  doc.fontSize(20).text("Invoice / Factor", { align: "center" });
  doc.moveDown();
  doc.fontSize(11);
  doc.text(`Tracking Code: ${order.trackingCode}`);
  doc.text(`Date: ${order.createdAt}`);
  doc.text(`Customer: ${order.firstName} ${order.lastName}`);
  doc.text(`Phone: ${order.phone}`);
  doc.text(`Address: ${order.province}, ${order.city}, ${order.address}, ${order.postalCode}`);
  doc.moveDown();

  doc.fontSize(13).text("Items:");
  doc.moveDown(0.5);
  order.items.forEach((it, idx) => {
    doc
      .fontSize(10)
      .text(
        `${idx + 1}. ${it.name}  |  color: ${it.color}  size: ${it.size}  qty: ${it.qty}  price: ${it.price.toLocaleString()}`
      );
  });

  doc.moveDown();
  doc.fontSize(12).text(`Subtotal: ${order.subtotal.toLocaleString()} Toman`);
  doc.text(`Shipping: ${order.shippingCost.toLocaleString()} Toman`);
  doc.fontSize(14).text(`Total: ${order.total.toLocaleString()} Toman`, { underline: true });

  doc.end();
  const buffer = await done;

  return new NextResponse(buffer, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": `attachment; filename="invoice-${order.trackingCode}.pdf"`,
    },
  });
}
