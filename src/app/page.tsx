import Link from "next/link";
import db from "@/lib/db";
import { rowToProduct } from "@/lib/utils";
import HeroSlider from "@/components/HeroSlider";
import ProductCard from "@/components/ProductCard";

export const dynamic = "force-dynamic";

const CATEGORIES = [
  { name: "مردانه", image: "https://picsum.photos/seed/catmen/600/700" },
  { name: "زنانه", image: "https://picsum.photos/seed/catwomen/600/700" },
  { name: "بچگانه", image: "https://picsum.photos/seed/catkids/600/700" },
  { name: "اکسسوری", image: "https://picsum.photos/seed/cataccessory/600/700" },
];

function Section({ title, href, children }: { title: string; href: string; children: React.ReactNode }) {
  return (
    <section className="container-x py-12">
      <div className="mb-6 flex items-center justify-between">
        <h2 className="text-xl font-extrabold sm:text-2xl">{title}</h2>
        <Link href={href} className="text-sm text-gold hover:underline">
          مشاهده همه ←
        </Link>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">{children}</div>
    </section>
  );
}

export default function HomePage() {
  const newProducts = (db.prepare("SELECT * FROM products WHERE isNew = 1 ORDER BY createdAt DESC LIMIT 8").all() as any[]).map(rowToProduct);
  const bestSellers = (db.prepare("SELECT * FROM products WHERE isBestSeller = 1 ORDER BY createdAt DESC LIMIT 8").all() as any[]).map(rowToProduct);
  const discounts = (db.prepare("SELECT * FROM products WHERE discountPrice IS NOT NULL ORDER BY createdAt DESC LIMIT 8").all() as any[]).map(rowToProduct);

  return (
    <div>
      <div className="container-x pt-4">
        <HeroSlider />
      </div>

      {/* Categories */}
      <section className="container-x py-12">
        <h2 className="mb-6 text-xl font-extrabold sm:text-2xl">دسته‌بندی‌ها</h2>
        <div className="grid grid-cols-2 gap-4 sm:grid-cols-4">
          {CATEGORIES.map((c) => (
            <Link
              key={c.name}
              href={`/products?category=${encodeURIComponent(c.name)}`}
              className="group relative aspect-[4/5] overflow-hidden rounded-2xl"
            >
              <div
                className="absolute inset-0 bg-cover bg-center transition duration-500 group-hover:scale-105"
                style={{ backgroundImage: `url(${c.image})` }}
              />
              <div className="absolute inset-0 bg-black/30" />
              <span className="absolute bottom-4 right-4 text-lg font-extrabold text-white">{c.name}</span>
            </Link>
          ))}
        </div>
      </section>

      {newProducts.length > 0 && (
        <Section title="محصولات جدید" href="/products?tag=new">
          {newProducts.map((p) => <ProductCard key={p.id} product={p} />)}
        </Section>
      )}

      {bestSellers.length > 0 && (
        <Section title="پرفروش‌ترین‌ها" href="/products?tag=bestseller">
          {bestSellers.map((p) => <ProductCard key={p.id} product={p} />)}
        </Section>
      )}

      {discounts.length > 0 && (
        <Section title="تخفیف‌های ویژه" href="/products?tag=discount">
          {discounts.map((p) => <ProductCard key={p.id} product={p} />)}
        </Section>
      )}

      {/* About / trust badges */}
      <section className="container-x grid gap-6 py-12 sm:grid-cols-3">
        <div className="card p-6 text-center">
          <div className="mb-2 text-3xl">🚚</div>
          <h3 className="font-bold">ارسال سریع</h3>
          <p className="mt-1 text-sm text-black/60 dark:text-white/60">ارسال به سراسر کشور طی ۲ تا ۴ روز کاری</p>
        </div>
        <div className="card p-6 text-center">
          <div className="mb-2 text-3xl">↩️</div>
          <h3 className="font-bold">۷ روز ضمانت بازگشت</h3>
          <p className="mt-1 text-sm text-black/60 dark:text-white/60">در صورت عدم رضایت، مرجوعی رایگان</p>
        </div>
        <div className="card p-6 text-center">
          <div className="mb-2 text-3xl">🔒</div>
          <h3 className="font-bold">خرید امن</h3>
          <p className="mt-1 text-sm text-black/60 dark:text-white/60">پرداخت کارت به کارت با پیگیری کامل</p>
        </div>
      </section>
    </div>
  );
}
