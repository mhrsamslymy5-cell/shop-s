import type { Metadata } from "next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";

export const metadata: Metadata = {
  title: {
    default: "فروشگاه لباس شیک | خرید آنلاین پوشاک مردانه، زنانه و بچگانه",
    template: "%s | فروشگاه لباس شیک",
  },
  description:
    "خرید آنلاین انواع لباس مردانه، زنانه و بچگانه با جدیدترین طرح‌ها، ارسال سریع و ضمانت اصالت کالا.",
  keywords: ["فروشگاه لباس", "خرید آنلاین لباس", "پوشاک مردانه", "پوشاک زنانه"],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fa" dir="rtl" suppressHydrationWarning>
      <body className="min-h-screen bg-white text-ink antialiased dark:bg-neutral-950 dark:text-white">
        <Providers>
          <Header />
          <main className="min-h-[60vh]">{children}</main>
          <Footer />
        </Providers>
      </body>
    </html>
  );
}
