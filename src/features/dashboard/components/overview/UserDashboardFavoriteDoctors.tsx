import Image from "next/image";
import Link from "next/link";
import { LuStar, LuMapPin, LuCalendar, LuStethoscope, LuChevronLeft, LuBookmark } from "react-icons/lu";
import type { UserDashboardFavoriteDoctorItem, UserDashboardFavoriteDoctorsProps } from "@/types";

export const UserDashboardFavoriteDoctors = ({
  doctors,
  className,
}: UserDashboardFavoriteDoctorsProps) => {
  return (
    <section className={`bg-white rounded-2xl p-5 sm:p-6 border border-slate-100 shadow-xs ${className ?? ""}`}>
      <div className="flex items-center justify-between pb-4 border-b border-slate-100 mb-4">
        <div>
          <h3 className="text-base font-bold text-slate-800">پزشکان نشان‌شده</h3>
          <p className="text-xs text-slate-400 mt-0.5">پزشکانی که برای دسترسی سریع‌تر ذخیره کرده‌اید</p>
        </div>

        <div className="flex items-center gap-3">
          {doctors.length > 0 && (
            <Link
              href="/dashboard/bookmarks"
              className="text-xs font-bold text-slate-500 hover:text-slate-800 transition-colors"
            >
              مشاهده همه ({doctors.length})
            </Link>
          )}
          <Link
            href="/doctors"
            className="inline-flex items-center gap-1 text-xs font-bold text-[#0096a6] hover:text-[#008394] transition-colors"
          >
            <span>جستجوی بیشتر</span>
            <LuChevronLeft className="w-4 h-4" />
          </Link>
        </div>
      </div>

      {doctors.length === 0 ? (
        <div className="py-10 text-center flex flex-col items-center justify-center">
          <div className="w-12 h-12 rounded-2xl bg-slate-50 text-slate-400 flex items-center justify-center mb-3">
            <LuBookmark className="w-6 h-6" />
          </div>
          <h4 className="text-sm font-bold text-slate-700">پزشکی در لیست نشان‌شده‌ها نیست</h4>
          <p className="text-xs text-slate-400 mt-1 max-w-sm">
            با نشان کردن پزشکان در صفحه جستجو، می‌توانید در مراجعات بعدی سریع‌تر نوبت دریافت کنید.
          </p>
          <Link
            href="/doctors"
            className="mt-4 inline-flex items-center gap-1.5 px-4 py-2 bg-[#0096a6] hover:bg-[#008394] text-white rounded-xl text-xs font-semibold transition-colors"
          >
            <span>جستجوی پزشکان</span>
            <LuChevronLeft className="w-4 h-4" />
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {doctors.map((doctor: UserDashboardFavoriteDoctorItem) => (
            <div
              key={doctor.id}
              className="p-4 rounded-xl border border-slate-100 bg-slate-50/50 hover:bg-white hover:border-cyan-200/80 hover:shadow-xs transition-all flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center gap-3">
                  <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-white border border-slate-200/70 shrink-0">
                    {doctor.avatarUrl ? (
                      <Image
                        src={doctor.avatarUrl}
                        alt={doctor.name}
                        fill
                        className="object-cover"
                        sizes="48px"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-slate-400">
                        <LuStethoscope className="w-6 h-6" />
                      </div>
                    )}
                  </div>

                  <div className="min-w-0">
                    <Link
                      href={`/doctor/${doctor.slug}`}
                      className="text-xs font-bold text-slate-800 hover:text-[#0096a6] transition-colors truncate block"
                    >
                      {doctor.name}
                    </Link>
                    <p className="text-[11px] text-slate-400 truncate mt-0.5">{doctor.specialty}</p>
                  </div>
                </div>

                <div className="flex items-center justify-between mt-3 pt-3 border-t border-slate-100 text-[11px] text-slate-500">
                  <div className="flex items-center gap-1 text-amber-500 font-bold">
                    <LuStar className="w-3.5 h-3.5 fill-amber-400" />
                    <span>{doctor.rating}</span>
                  </div>

                  <div className="flex items-center gap-1 text-slate-400 truncate max-w-[130px]">
                    <LuMapPin className="w-3.5 h-3.5 shrink-0" />
                    <span className="truncate">{doctor.location}</span>
                  </div>
                </div>

                <div className="flex items-center gap-1 mt-2 text-[11px] text-emerald-600 font-medium">
                  <LuCalendar className="w-3.5 h-3.5 shrink-0" />
                  <span>{doctor.nextAvailable}</span>
                </div>
              </div>

              <Link
                href={`/doctor/${doctor.slug}`}
                className="mt-4 inline-flex items-center justify-center w-full py-2 bg-white hover:bg-[#0096a6] hover:text-white border border-slate-200 text-slate-700 rounded-lg text-xs font-semibold transition-colors"
              >
                دریافت نوبت
              </Link>
            </div>
          ))}
        </div>
      )}
    </section>
  );
};
