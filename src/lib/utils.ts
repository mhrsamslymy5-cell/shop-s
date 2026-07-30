import { Product, Order } from "./types";

export function formatToman(n: number) {
  return new Intl.NumberFormat("fa-IR").format(n) + " تومان";
}

export function formatDate(iso: string) {
  try {
    return new Intl.DateTimeFormat("fa-IR", {
      year: "numeric",
      month: "long",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    }).format(new Date(iso + (iso.includes("Z") ? "" : "Z")));
  } catch {
    return iso;
  }
}

export function generateTrackingCode() {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let code = "TRX-";
  for (let i = 0; i < 8; i++) {
    code += chars[Math.floor(Math.random() * chars.length)];
  }
  return code;
}

export function rowToProduct(row: any): Product {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    brand: row.brand,
    category: row.category,
    description: row.description,
    specs: JSON.parse(row.specs || "[]"),
    price: row.price,
    discountPrice: row.discountPrice ?? null,
    images: JSON.parse(row.images || "[]"),
    colors: JSON.parse(row.colors || "[]"),
    sizes: JSON.parse(row.sizes || "[]"),
    stock: row.stock,
    isNew: !!row.isNew,
    isBestSeller: !!row.isBestSeller,
    createdAt: row.createdAt,
  };
}

export function rowToOrder(row: any): Order {
  return {
    id: row.id,
    trackingCode: row.trackingCode,
    firstName: row.firstName,
    lastName: row.lastName,
    phone: row.phone,
    province: row.province,
    city: row.city,
    address: row.address,
    postalCode: row.postalCode,
    notes: row.notes,
    items: JSON.parse(row.items || "[]"),
    subtotal: row.subtotal,
    shippingCost: row.shippingCost,
    total: row.total,
    paymentStatus: row.paymentStatus,
    shippingStatus: row.shippingStatus,
    receiptImage: row.receiptImage ?? null,
    userId: row.userId ?? null,
    createdAt: row.createdAt,
  };
}

export function slugify(name: string) {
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
