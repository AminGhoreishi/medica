import Link from "next/link";
import { LuBookmark, LuSearch } from "react-icons/lu";
import { UserDashboardBookmarkCard } from "./UserDashboardBookmarkCard";
import type { UserDashboardBookmarksListProps } from "@/types";

export const UserDashboardBookmarksList = ({
  doctors,
  className,
}: UserDashboardBookmarksListProps) => {
  if (doctors.length === 0) {
    return (
      <div
        className={`bg-white rounded-2xl p-10 sm:p-14 border border-slate-100 shadow-xs flex flex-col items-center justify-center text-center ${
          className ?? ""
        }`}
      >
        <div className="w-16 h-16 rounded-3xl bg-cyan-50 text-[#0096a6] flex items-center justify-center mb-4 shadow-2xs">
          <LuBookmark className="w-8 h-8 fill-cyan-100" />
        </div>

        <h2 className="text-base sm:text-lg font-bold text-slate-800">
          هنوز هیچ پزشکی را نشان نکرده‌اید
        </h2>

        <p className="text-xs sm:text-sm text-slate-400 font-medium max-w-md mt-1.5 leading-relaxed">
          با کلیک روی آیکون نشان در پروفایل یا کارت هر پزشک، می‌توانید پزشکان مورد نظرتان را برای دسترسی
          سریع در این صفحه ذخیره کنید.
        </p>

        <Link
          href="/doctors"
          className="mt-6 inline-flex items-center gap-2 px-5 py-2.5 bg-[#0096a6] hover:bg-[#008394] text-white text-xs sm:text-sm font-semibold rounded-xl transition-all shadow-xs"
        >
          <LuSearch className="w-4 h-4" />
          <span>مشاهده و جستجوی پزشکان</span>
        </Link>
      </div>
    );
  }

  return (
    <div className={`grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 ${className ?? ""}`}>
      {doctors.map((doctor) => (
        <UserDashboardBookmarkCard key={doctor.id} doctor={doctor} />
      ))}
    </div>
  );
};
