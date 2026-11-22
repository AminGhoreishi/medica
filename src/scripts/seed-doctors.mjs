import mongoose from "mongoose";

const MONGODB_URI = process.env.MONGODB_URI || "mongodb://localhost:27017/pezeshkyab";

const NEW_DOCTORS = [
  {
    name: "دکتر سمیه کریمی",
    specialty: "بیماری‌های داخلی",
    specialtySlug: "internal",
    rating: "۴.۹",
    ratingValue: 4.9,
    reviewCount: "۱۸۴",
    reviewCountValue: 184,
    location: "تهران، شهرک غرب، تقاطع بلوار فرحزادی و دادمان",
    firstAvailableDate: "اولین نوبت: فردا",
    imageUrl: "/images/doctor-karimi.jpg",
    slug: "dr-somayeh-karimi",
    medicalCouncilCode: "98451",
    bioSummary: "متخصص بیماری‌های داخلی، گوارش و دیابت، عضو انجمن متخصصین داخلی ایران",
    bioFull:
      "دکتر سمیه کریمی با بیش از ۱۲ سال تجربه تخصصی در تشخیص و درمان دیابت، تیروئید، اختلالات گوارشی و فشار خون بالا. ایشان دارای سابقه درخشان در بیمارستان‌های تخصصی پایتخت می‌باشند.",
    phone: "02188554433",
    address: "تهران، شهرک غرب، تقاطع بلوار فرحزادی و دادمان، ساختمان پزشکان پارس، طبقه ۴",
    visitFee: 350000,
    isVerified: true,
  },
  {
    name: "دکتر زهرا محمدی",
    specialty: "پوست، مو و زیبایی",
    specialtySlug: "dermatology",
    rating: "۴.۸",
    ratingValue: 4.8,
    reviewCount: "۲۴۵",
    reviewCountValue: 245,
    location: "اصفهان، خیابان توحید میانی، مجتمع پزشکی توحید",
    firstAvailableDate: "اولین نوبت: پس‌فردا",
    imageUrl: "/images/doctor-mohammadi.jpg",
    slug: "dr-zahra-mohammadi",
    medicalCouncilCode: "76234",
    bioSummary: "بورد تخصصی پوست، مو، لیزر و زیبایی از دانشگاه علوم پزشکی اصفهان",
    bioFull:
      "دکتر زهرا محمدی دارای فلوشیپ تخصصی درماتولوژی، انجام کلیه خدمات جوان‌سازی، لیزر درمانی و درمان بیماری‌های پوستی و کاشت مو با پیشرفته‌ترین تجهیزات پزشکی روز دنیا.",
    phone: "03136289900",
    address: "اصفهان، خیابان توحید میانی، مجتمع پزشکی توحید، طبقه سوم، واحد ۳۰۲",
    visitFee: 420000,
    isVerified: true,
  },
  {
    name: "دکتر مریم حسینی",
    specialty: "کودکان و اطفال",
    specialtySlug: "pediatrics",
    rating: "۵.۰",
    ratingValue: 5.0,
    reviewCount: "۳۱۲",
    reviewCountValue: 312,
    location: "مشهد، بلوار سجاد، بین بهار و بزرگمهر",
    firstAvailableDate: "اولین نوبت: شنبه",
    imageUrl: "/images/doctor-hero.jpg",
    slug: "dr-maryam-hosseini",
    medicalCouncilCode: "84129",
    bioSummary: "فوق تخصص بیماری‌های نوزادان و کودکان، پایش رشد و تغذیه کودک",
    bioFull:
      "دکتر مریم حسینی متخصص طب کودکان، عضو هیئت علمی دانشگاه، با بیش از ۱۵ سال سابقه طبابت در حوزه درمان بیماری‌های عفونی، گوارشی و تنفسی اطفال و غربالگری نوزادان.",
    phone: "05137651122",
    address: "مشهد، بلوار سجاد، بین بهار و بزرگمهر، ساختمان پزشکان امید، طبقه دوم",
    visitFee: 300000,
    isVerified: true,
  },
  {
    name: "دکتر کامران بهرامی",
    specialty: "مغز و اعصاب",
    specialtySlug: "neurology",
    rating: "۴.۷",
    ratingValue: 4.7,
    reviewCount: "۱۵۶",
    reviewCountValue: 156,
    location: "شیراز، خیابان زند، روبه‌روی بیمارستان فقیهی",
    firstAvailableDate: "اولین نوبت: دوشنبه",
    imageUrl: "/images/booking-steps-doctor.jpg",
    slug: "dr-kamran-bahrami",
    medicalCouncilCode: "63218",
    bioSummary: "بورد تخصصی مغز و اعصاب، درمان میگرن، صرع، سکته مغزی و ام‌اس",
    bioFull:
      "دکتر کامران بهرامی متخصص بیماری‌های مغز و اعصاب، ستون فقرات، نوار مغز و عصب و عضله با جدیدترین متدهای تشخیصی روز دنیا و سابقه درمان هزاران بیمار با سردردهای مزمن و دیسک کمر.",
    phone: "07132338877",
    address: "شیراز، خیابان کریم‌خان زند، روبه‌روی بیمارستان فقیهی، ساختمان پزشکی سلامت، طبقه اول",
    visitFee: 400000,
    isVerified: true,
  },
  {
    name: "دکتر نرگس سلیمانی",
    specialty: "اعصاب و روان (روانپزشکی)",
    specialtySlug: "psychology",
    rating: "۴.۹",
    ratingValue: 4.9,
    reviewCount: "۱۹۸",
    reviewCountValue: 198,
    location: "تبریز، کوی ولیعصر، خیابان قانون",
    firstAvailableDate: "اولین نوبت: یکشنبه",
    imageUrl: "/images/doctor-soleimani.jpg",
    slug: "dr-narges-soleimani",
    medicalCouncilCode: "91542",
    bioSummary: "روانپزشک و روان‌درمانگر، متخصص درمان اضطراب، افسردگی و وسواس",
    bioFull:
      "دکتر نرگس سلیمانی با تخصص در روانپزشکی بالینی، مشاوره فردی، زوج‌درمانی و خانواده‌درمانی، روان‌درمانی تحلیلی و کنترل اختلالات خواب و استرس‌های شغلی.",
    phone: "04133319988",
    address: "تبریز، کوی ولیعصر، خیابان قانون، مجتمع تخصصی ابن‌سینا، واحد ۱۲",
    visitFee: 450000,
    isVerified: true,
  },
];

const DEFAULT_SCHEDULE_DAYS = [
  {
    id: "saturday",
    dayName: "شنبه",
    isActive: true,
    shifts: [{ startTime: "۰۹:۰۰", endTime: "۱۳:۰۰" }, { startTime: "۱۶:۰۰", endTime: "۲۰:۰۰" }],
  },
  {
    id: "sunday",
    dayName: "یک‌شنبه",
    isActive: true,
    shifts: [{ startTime: "۰۹:۰۰", endTime: "۱۳:۰۰" }, { startTime: "۱۶:۰۰", endTime: "۲۰:۰۰" }],
  },
  {
    id: "monday",
    dayName: "دوشنبه",
    isActive: true,
    shifts: [{ startTime: "۰۹:۰۰", endTime: "۱۳:۰۰" }, { startTime: "۱۶:۰۰", endTime: "۲۰:۰۰" }],
  },
  {
    id: "tuesday",
    dayName: "سه‌شنبه",
    isActive: true,
    shifts: [{ startTime: "۰۹:۰۰", endTime: "۱۳:۰۰" }, { startTime: "۱۶:۰۰", endTime: "۲۰:۰۰" }],
  },
  {
    id: "wednesday",
    dayName: "چهارشنبه",
    isActive: true,
    shifts: [{ startTime: "۰۹:۰۰", endTime: "۱۴:۰۰" }],
  },
  {
    id: "thursday",
    dayName: "پنج‌شنبه",
    isActive: false,
    shifts: [],
  },
  {
    id: "friday",
    dayName: "جمعه",
    isActive: false,
    shifts: [],
  },
];

async function seedDoctors() {
  try {
    await mongoose.connect(MONGODB_URI);
    console.log("Connected to MongoDB:", MONGODB_URI);

    const doctorsCollection = mongoose.connection.db.collection("doctors");
    const schedulesCollection = mongoose.connection.db.collection("doctorschedules");

    let count = 0;
    for (const docData of NEW_DOCTORS) {
      const now = new Date();
      await doctorsCollection.updateOne(
        { slug: docData.slug },
        {
          $set: {
            ...docData,
            updatedAt: now,
          },
          $setOnInsert: {
            createdAt: now,
          },
        },
        { upsert: true }
      );

      const doctorDoc = await doctorsCollection.findOne({ slug: docData.slug });
      if (doctorDoc) {
        await schedulesCollection.updateOne(
          { doctorId: doctorDoc._id },
          {
            $set: {
              doctorId: doctorDoc._id,
              generalSettings: {
                visitDurationMinutes: 20,
                gapMinutes: 5,
                maxPatientsPerSlot: 1,
              },
              days: DEFAULT_SCHEDULE_DAYS,
              vacations: [],
              isBookingActive: true,
              updatedAt: now,
            },
            $setOnInsert: {
              createdAt: now,
            },
          },
          { upsert: true }
        );
      }

      count++;
      console.log(`Seeded doctor: ${docData.name} (${docData.specialty})`);
    }

    const totalDoctors = await doctorsCollection.countDocuments();
    console.log(`Successfully added/updated ${count} doctors. Total doctors in DB: ${totalDoctors}`);

    await mongoose.disconnect();
    process.exit(0);
  } catch (err) {
    console.error("Error seeding doctors:", err);
    process.exit(1);
  }
}

seedDoctors();
