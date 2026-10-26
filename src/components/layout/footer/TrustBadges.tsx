export const TrustBadges = () => {
  return (
    <div className="flex items-start justify-center gap-4 sm:gap-6">
      <div className="flex flex-col items-center group cursor-pointer">
        <div className="w-16 h-20 flex flex-col items-center justify-center p-1 rounded-lg transition-transform duration-200 group-hover:scale-105">
          <svg
            className="w-12 h-14 text-white/90 drop-shadow-sm transition-colors group-hover:text-white"
            viewBox="0 0 48 56"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M24 6 C17 14, 11 23, 11 31 C11 39, 17 45, 24 45 C31 45, 37 39, 37 31 C37 23, 31 14, 24 6 Z" />
            <path d="M24 14 C20 19, 16 25, 16 31 C16 36, 19.5 40, 24 40 C28.5 40, 32 36, 32 31 C32 25, 28 19, 24 14 Z" />
            <path d="M24 22 C22 25, 20.5 28, 20.5 31 C20.5 33.5, 22 35.5, 24 35.5 C26 35.5, 27.5 33.5, 27.5 31 C27.5 28, 26 25, 24 22 Z" />
            <path d="M11 31 C6 28, 5 20, 11 15 C16 11, 21 16, 24 22" />
            <path d="M37 31 C42 28, 43 20, 37 15 C32 11, 27 16, 24 22" />
            <circle cx="24" cy="31" r="2" fill="currentColor" />
          </svg>
        </div>
        <div className="flex flex-col items-center text-[9px] text-slate-300/80 leading-tight text-center mt-0.5">
          <span>مرکز توسعه فناوری اطلاعات</span>
          <span className="text-slate-400">و رسانه‌های دیجیتال</span>
        </div>
      </div>

      <div className="flex flex-col items-center group cursor-pointer">
        <div className="w-16 h-20 flex flex-col items-center justify-center p-1 rounded-lg transition-transform duration-200 group-hover:scale-105">
          <svg
            className="w-12 h-14 text-white/90 drop-shadow-sm transition-colors group-hover:text-white"
            viewBox="0 0 48 56"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M24 5 L37 11 V26 C37 36, 29 44, 24 47 C19 44, 11 36, 11 26 V11 L24 5 Z" />
            <path d="M24 12 V38" strokeWidth="2" />
            <circle cx="24" cy="11" r="2.5" fill="currentColor" />
            <path d="M19 19 Q24 23 29 19" />
            <path d="M29 27 Q24 31 19 27" />
            <path d="M17 35 Q24 38 31 35" />
            <path d="M15 20 Q12 28 17 35" strokeWidth="1" strokeDasharray="1 2" />
            <path d="M33 20 Q36 28 31 35" strokeWidth="1" strokeDasharray="1 2" />
          </svg>
        </div>
        <div className="flex flex-col items-center text-[9px] text-slate-300/80 leading-tight text-center mt-0.5">
          <span>وزارت بهداشت، درمان</span>
          <span className="text-slate-400">و آموزش پزشکی</span>
        </div>
      </div>

      <div className="flex flex-col items-center group cursor-pointer">
        <div className="w-16 h-20 flex flex-col items-center justify-center p-1 rounded-lg transition-transform duration-200 group-hover:scale-105">
          <svg
            className="w-12 h-14 text-white/90 drop-shadow-sm transition-colors group-hover:text-white"
            viewBox="0 0 48 56"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.6"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M14 41 C21 44, 33 42, 35 34 C37 26, 29 20, 20 22 C13 23, 10 30, 13 36 C16 41, 25 42, 33 39 C39 37, 41 29, 39 21 C36 12, 27 8, 17 11 C8 14, 5 24, 7 33" />
            <circle cx="34" cy="17" r="1.5" fill="currentColor" />
            <circle cx="38" cy="24" r="1.5" fill="currentColor" />
            <circle cx="38" cy="32" r="1.5" fill="currentColor" />
            <circle cx="33" cy="39" r="1.5" fill="currentColor" />
            <path d="M18 27 L28 27" strokeWidth="1.8" />
          </svg>
        </div>
        <div className="flex flex-col items-center text-[9px] text-slate-300/80 leading-tight text-center mt-0.5">
          <span>مرکز توسعه تجارت</span>
          <span className="text-slate-400">الکترونیکی</span>
        </div>
      </div>
    </div>
  );
};
