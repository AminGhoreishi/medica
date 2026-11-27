# پزشک‌یاب (Pezeshkyab)

سامانه جامع جستجوی پزشکان، تخصص‌ها و نوبت‌دهی آنلاین پزشکی با پشتیبانی از تقویم جلالی، احراز هویت چندنقشی (بیمار، پزشک، مدیر) و معماری ماژولار بر پایه **Next.js 16 (App Router)**.

---

## امکانات کلیدی

### بخش عمومی و نوبت‌دهی
- **صفحه اصلی و جستجوی سریع:** دسترسی به پزشکان برتر، تخصص‌های پزشکی، مراحل رزرو نوبت و سوالات متداول.
- **لیست پزشکان (`/doctors`) و تخصص‌ها (`/specialties`):** جستجو، فیلتر بر اساس تخصص و صفحه‌بندی URL-driven.
- **پروفایل پزشک و رزرو نوبت (`/doctor/[slug]`):** تقویم جلالی پویا بر اساس برنامه کاری پزشک، نمایش اسلات‌های آزاد، ثبت نوبت و سیستم ثبت نظر و امتیازدهی.
- **درباره ما (`/about`) و تماس با ما (`/contact`):** فرم تماس با اعتبارسنجی Zod و ذخیره پیام‌ها در دیتابیس.

### پنل کاربری بیمار (`/dashboard`)
- **پیشخوان کاربری:** خلاصه وضعیت نوبت‌ها و مراجعات.
- **مدیریت نوبت‌ها (`/dashboard/appointments`):** مشاهده نوبت‌های پیش‌رو و گذشته همراه با امکان درخواست لغو.
- **پزشکان ذخیره‌شده (`/dashboard/bookmarks`):** مدیریت پزشکان نشان‌شده.
- **درخواست عضویت به عنوان پزشک (`/dashboard/become-doctor`):** ثبت درخواست با کد نظام پزشکی برای ارتقای حساب به پزشک.
- **پروفایل و امنیت (`/dashboard/profile`):** ویرایش اطلاعات فردی و تغییر رمز عبور.

### پنل پزشک (`/doctor-dashboard`)
- **پیشخوان پزشک:** آمار مالی، خلاصه نوبت‌ها و وضعیت پروفایل.
- **مدیریت نوبت‌ها (`/doctor-dashboard/appointment`):** تایید، تکمیل، لغو یا ثبت نوبت جدید توسط پزشک.
- **برنامه کاری (`/doctor-dashboard/schedule`):** تنظیم روزهای کاری، شیفت‌ها، مدت زمان ویزیت، فاصله بین نوبت‌ها و روزهای مرخصی.
- **پروفایل حرفه‌ای (`/doctor-dashboard/profile`):** ویرایش اطلاعات مطب، تخصص و تعرفه ویزیت.

### پنل مدیریت (`/admin`)
- **پیشخوان آمار (`/admin`):** نمایش لحظه‌ای آمار کاربران، پزشکان، نوبت‌ها به تفکیک وضعیت و آخرین فعالیت‌ها.
- **بررسی درخواست‌های پزشکان (`/admin/doctor-applications`):** تایید یا رد درخواست‌های عضویت پزشکان (با ارتقای خودکار نقش کاربر و ایجاد پروفایل پزشک).
- **مدیریت پزشکان (`/admin/doctors`):** فعال‌سازی یا تعلیق پزشکان.
- **مدیریت کاربران (`/admin/users`):** فیلتر بر اساس نقش، تغییر سطح دسترسی و مدیریت حساب‌ها.
- **مدیریت نوبت‌ها (`/admin/appointments`):** نظارت بر کل نوبت‌های سامانه، فیلتر وضعیت و تایید/تکمیل/لغو نوبت‌ها.

---

## تکنولوژی‌ها و ابزارها

- **Framework:** Next.js 16 (`App Router`, `Turbopack`, `Cache Components`)
- **UI & Styling:** React 19, TypeScript, Tailwind CSS v4, Radix UI, `react-icons`
- **Database & ODM:** MongoDB, Mongoose
- **Authentication:** NextAuth v5 (`Credentials` + `Google OAuth`) + Role-Based Route Protection (`src/proxy.ts`)
- **Forms & Validation:** React Hook Form, Zod
- **Data Fetching:** Server Components (`Promise.all` + `Suspense`) و SWR
- **Localization:** تقویم جلالی (`jalaali-js`)، راست‌به‌چپ کامل (`dir="rtl"`) و اعداد فارسی

---

## ساختار معماری پروژه

```text
src/
├── app/                # مسیرهای App Router، صفحات، APIها و Error Boundaryها
├── components/         # کامپوننت‌های مشترک UI و Layout (Header, Footer, ErrorView)
├── features/           # ماژول‌های دامنه‌ای (admin, auth, contact, dashboard, doctor, doctors, home, ...)
├── hooks/              # هوک‌های مشترک
├── lib/                # اتصال دیتابیس، فونت‌ها، Rate Limiter و توابع کمکی
├── models/             # مدل‌ها و اسکیماهای Mongoose
├── scripts/            # اسکریپت‌های Seed برای تخصص‌ها و پزشکان
├── services/           # کلاینت پایه API
├── types/              # تایپ‌های متمرکز TypeScript
├── utils/              # توابع تاریخ جلالی، فرمت‌دهی، جستجو و صفحه‌بندی
└── proxy.ts            # میدلور محافظت از مسیرها بر اساس نقش کاربر
```

---

## راه‌اندازی و اجرا

### ۱. پیش‌نیازها
- Node.js 20+
- `pnpm`
- MongoDB (لوکال یا Atlas)

### ۲. نصب وابستگی‌ها

```bash
pnpm install
```

### ۳. تنظیم متغیرهای محیطی
فایل `.env.example` را به `.env.local` کپی کرده و مقادیر را تکمیل کنید:

```bash
cp .env.example .env.local
```

متغیرهای مورد نیاز:

| متغیر | توضیح |
| :--- | :--- |
| `MONGODB_URI` | رشته اتصال به دیتابیس MongoDB |
| `AUTH_SECRET` | کلید رمزنگاری NextAuth |
| `NEXTAUTH_URL` | آدرس پایه برنامه (در لوکال: `http://localhost:3000`) |
| `NEXT_PUBLIC_API_URL` | آدرس پایه API (در لوکال: `http://localhost:3000/api`) |
| `GOOGLE_CLIENT_ID` | شناسه کلاینت گوگل (اختیاری) |
| `GOOGLE_CLIENT_SECRET` | کلید مخفی گوگل (اختیاری) |
| `NEXT_PUBLIC_ENABLE_GOOGLE_AUTH` | فعال‌سازی ورود با گوگل (`true` یا `false`) |

### ۴. مقداردهی اولیه دیتابیس (Seed)

```bash
pnpm seed:specialties
pnpm seed:doctors
```

### ۵. اجرای محیط توسعه

```bash
pnpm dev
```

برنامه روی [http://localhost:3000](http://localhost:3000) در دسترس خواهد بود.

---

## اسکریپت‌های موجود

```bash
pnpm dev              # اجرای سرور توسعه
pnpm build            # ساخت نسخه تولیدی
pnpm start            # اجرای نسخه تولیدی
pnpm lint             # بررسی کیفیت کد با ESLint
pnpm format           # فرمت‌دهی کدها با Prettier
pnpm seed:specialties # درج لیست تخصص‌های اولیه در دیتابیس
pnpm seed:doctors     # درج لیست پزشکان نمونه در دیتابیس
```
