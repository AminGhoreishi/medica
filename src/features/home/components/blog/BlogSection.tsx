import Link from "next/link";
import Image from "next/image";
import { LuArrowLeft } from "react-icons/lu";
import type { BlogPostItem } from "@/types";

const BLOG_POSTS: readonly BlogPostItem[] = [
  {
    id: "blood-pressure",
    title: "چگونه فشار خون خود را کنترل کنیم؟",
    excerpt: "فشار خون بالا یکی از عوامل خطرناک برای سلامت قلب است...",
    category: "سلامت عمومی",
    imageUrl: "/images/blog-blood-pressure.jpg",
    href: "/blog/how-to-control-blood-pressure",
  },
  {
    id: "healthy-food",
    title: "۱۰ ماده غذایی مفید برای قلب",
    excerpt: "مصرف این خوراکی‌ها می‌تواند به کاهش کلسترول و سلامت قلب کمک کند...",
    category: "تغذیه و سبک زندگی",
    imageUrl: "/images/blog-healthy-food.jpg",
    href: "/blog/10-foods-for-healthy-heart",
  },
  {
    id: "pregnancy-care",
    title: "نکات مهم مراقبت‌های دوران بارداری",
    excerpt: "رعایت نکات مراقبتی در دوران بارداری به سلامت مادر و نوزاد کمک می‌کند...",
    category: "سلامت بانوان",
    imageUrl: "/images/blog-pregnancy-care.jpg",
    href: "/blog/pregnancy-care-tips",
  },
  {
    id: "stress-relief",
    title: "راهکارهایی برای کاهش استرس",
    excerpt: "با رعایت چند نکته ساده می‌توانید استرس روزمره را کاهش دهید...",
    category: "روانشناسی",
    imageUrl: "/images/blog-stress-relief.jpg",
    href: "/blog/stress-relief-strategies",
  },
];

export const BlogSection = () => {
  return (
    <section className="w-full py-12 lg:py-16" dir="rtl">
      <div className="container mx-auto">
        <div className="flex flex-col items-start text-right">
          <h2 className="text-2xl sm:text-3xl font-black text-[#163a50] tracking-tight font-morabba">
            جدیدترین مطالب وبلاگ
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 font-medium mt-2">
            با همراه باشید تا از جدیدترین نکات سلامت و در مراقبت‌های پزشکی مطلع شوید.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-10">
          {BLOG_POSTS.map((post) => (
            <Link
              key={post.id}
              href={post.href}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden shadow-xs hover:shadow-xl hover:border-slate-300 transition-all duration-300 flex flex-col justify-between group"
            >
              <div className="relative w-full aspect-[16/10] overflow-hidden bg-slate-100">
                <Image
                  src={post.imageUrl}
                  alt={post.title}
                  fill
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="object-cover object-center group-hover:scale-105 transition-transform duration-500"
                />
                <span className="absolute top-3.5 right-3.5 bg-sky-100/95 backdrop-blur-xs text-[#0284c7] font-semibold text-xs rounded-full px-3 py-1 shadow-xs">
                  {post.category}
                </span>
              </div>

              <div className="p-5 flex flex-col gap-2.5 flex-1 text-right">
                <h3 className="font-bold text-slate-800 text-sm sm:text-base group-hover:text-[#0096a6] transition-colors line-clamp-1">
                  {post.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed line-clamp-2">
                  {post.excerpt}
                </p>

                <div className="pt-3.5 mt-auto border-t border-slate-100 flex items-center text-[#0096a6] text-xs sm:text-sm font-semibold gap-1.5 group-hover:gap-2.5 transition-all">
                  <span>ادامه مطلب</span>
                  <LuArrowLeft className="w-4 h-4" />
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
};
