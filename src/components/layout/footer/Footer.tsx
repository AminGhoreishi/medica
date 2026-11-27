import Link from "next/link";
import { FaInstagram, FaTelegram, FaLinkedinIn } from "react-icons/fa6";
import { SiAparat } from "react-icons/si";
import { TrustBadges } from "./TrustBadges";
import type { FooterLinkItem, SocialLinkItem } from "@/types";

const SPECIALTY_LINKS: readonly FooterLinkItem[] = [
  { label: "قلب و عروق", href: "/doctors?specialty=cardiology" },
  { label: "مغز و اعصاب", href: "/doctors?specialty=neurology" },
  { label: "زنان و زایمان", href: "/doctors?specialty=gynecology" },
  { label: "کودکان", href: "/doctors?specialty=pediatrics" },
  { label: "پوست و مو", href: "/doctors?specialty=dermatology" },
];

const QUICK_LINKS: readonly FooterLinkItem[] = [
  { label: "صفحه اصلی", href: "/" },
  { label: "پزشکان", href: "/doctors" },
  { label: "مراکز درمانی", href: "/medical-centers" },
  { label: "وبلاگ", href: "/blog" },
  { label: "تماس با ما", href: "/contact" },
];

const SOCIAL_LINKS: readonly SocialLinkItem[] = [
  { label: "آپارات", href: "https://aparat.com", platform: "aparat" },
  { label: "لینکدین", href: "https://linkedin.com", platform: "linkedin" },
  { label: "تلگرام", href: "https://t.me", platform: "telegram" },
  { label: "اینستاگرام", href: "https://instagram.com", platform: "instagram" },
];

const renderSocialIcon = (platform: SocialLinkItem["platform"]) => {
  if (platform === "aparat") {
    return <SiAparat className="w-4 h-4" />;
  }
  if (platform === "linkedin") {
    return <FaLinkedinIn className="w-4 h-4" />;
  }
  if (platform === "telegram") {
    return <FaTelegram className="w-4 h-4" />;
  }
  return <FaInstagram className="w-4 h-4" />;
};

export const Footer = () => {
  return (
    <footer className="w-full bg-[#0d233a] text-slate-300 pt-16 pb-12 font-dana" dir="rtl">
      <div className="container mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8 items-start">
          <div className="lg:col-span-4 flex flex-col items-start text-right gap-4">
            <h3 className="text-white text-base sm:text-lg font-bold">درباره ما</h3>
            <p className="text-xs sm:text-sm text-slate-300/80 leading-relaxed max-w-sm">
              پزشک‌یاب با هدف تسهیل دسترسی به خدمات پزشکی با کیفیت، در سراسر کشور راه‌اندازی شده
              است. ما به سلامت شما اهمیت می‌دهیم.
            </p>

            <div className="flex items-center gap-3 pt-2">
              {SOCIAL_LINKS.map((social) => (
                <a
                  key={social.platform}
                  href={social.href}
                  aria-label={social.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-9 h-9 rounded-full border border-white/25 flex items-center justify-center text-slate-300 hover:text-white hover:border-[#0096a6] hover:bg-[#0096a6] transition-all cursor-pointer"
                >
                  {renderSocialIcon(social.platform)}
                </a>
              ))}
            </div>

            <p className="text-xs text-slate-400 mt-2">
              © ۱۴۰۳ – کلیه حقوق مادی و معنوی محفوظ است.
            </p>
          </div>
          <div className="lg:col-span-4 grid grid-cols-2 gap-8">
            <div className="flex flex-col items-start text-right gap-4">
              <h3 className="text-white text-base sm:text-lg font-bold">تخصص‌ها</h3>
              <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-slate-300/80">
                {SPECIALTY_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col items-start text-right gap-4">
              <h3 className="text-white text-base sm:text-lg font-bold">لینک‌های سریع</h3>
              <ul className="flex flex-col gap-2.5 text-xs sm:text-sm text-slate-300/80">
                {QUICK_LINKS.map((link) => (
                  <li key={link.href}>
                    <Link href={link.href} className="hover:text-white transition-colors">
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-4 flex flex-col items-center text-center gap-4">
            <h3 className="text-white text-base sm:text-lg font-bold">نماد اعتماد الکترونیک</h3>
            <TrustBadges />
            <div className="flex flex-col items-center gap-1 text-xs text-slate-300/80 pt-1">
              <span>دارای مجوز رسمی از وزارت بهداشت</span>
              <span className="text-slate-400">کد نظام پزشکی: ۱۴۳۵۵۲۸۹</span>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};
