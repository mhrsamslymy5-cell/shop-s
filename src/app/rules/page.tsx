export const metadata = { title: "قوانین و مقررات" };

const RULES = [
  "کلیه محصولات دارای ضمانت اصالت کالا هستند.",
  "امکان بازگشت کالا طی ۷ روز از تاریخ دریافت، در صورت سالم بودن بسته‌بندی وجود دارد.",
  "هزینه ارسال برای خریدهای بالای ۲,۰۰۰,۰۰۰ تومان رایگان است.",
  "پرداخت از طریق کارت به کارت انجام و پس از تایید رسید، سفارش ارسال می‌شود.",
  "زمان تحویل سفارش بین ۲ تا ۴ روز کاری از تاریخ تایید پرداخت است.",
  "در صورت هرگونه مغایرت در سفارش، حداکثر تا ۲۴ ساعت پس از دریافت با پشتیبانی تماس بگیرید.",
];

export default function RulesPage() {
  return (
    <div className="container-x max-w-3xl py-14">
      <h1 className="mb-6 text-2xl font-extrabold">قوانین و مقررات</h1>
      <ul className="space-y-3">
        {RULES.map((r, i) => (
          <li key={i} className="flex gap-3 leading-7 text-black/70 dark:text-white/70">
            <span className="text-gold">•</span>
            <span>{r}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}
