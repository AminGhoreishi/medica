import { cache } from "react";
import { auth } from "@/auth";
import { connectToDatabase } from "@/lib/db";
import { Doctor } from "@/models/Doctor";
import { DoctorSchedule } from "@/models/DoctorSchedule";
import { Appointment } from "@/models/Appointment";
import { Bookmark } from "@/models/Bookmark";
import {
  DEFAULT_DOCTOR_DATA,
  DEFAULT_DOCTOR_DETAIL,
  DEFAULT_WORKING_DAYS,
  DEFAULT_SIMILAR_DOCTORS,
} from "../constants";
import { toPersianDigits } from "@/utils";
import type { Types } from "mongoose";
import type {
  DoctorDetailResult,
  DoctorWorkingDayItem,
  SimilarDoctorItem,
  IDoctor,
  IDoctorSchedule,
  BookedSlotItem,
} from "@/types";

export const getDoctorWithSchedule = cache(
  async (slug: string): Promise<DoctorDetailResult | null> => {
  if (!slug) {
    return null;
  }

  try {
    await connectToDatabase();

    const doctorDoc = await Doctor.findOne({ slug }).lean<IDoctor & { _id: Types.ObjectId }>();
    if (!doctorDoc) {
      return null;
    }

    const todayStart = new Date();
    todayStart.setHours(0, 0, 0, 0);

    const session = await auth();
    const isUserLoggedIn = Boolean(session?.user?.id);

    const [scheduleDoc, bookedDocs, similarDocs, isBookmarkedDoc] = await Promise.all([
      DoctorSchedule.findOne({
        doctorId: doctorDoc._id,
      }).lean<IDoctorSchedule>(),
      Appointment.find({
        doctorId: doctorDoc._id,
        appointmentDate: { $gte: todayStart },
        status: { $in: ["confirmed", "pending"] },
      })
        .select("jalaliDate timeSlot")
        .lean(),
      Doctor.find({
        specialtySlug: doctorDoc.specialtySlug,
        _id: { $ne: doctorDoc._id },
      })
        .limit(3)
        .lean<(IDoctor & { _id: Types.ObjectId })[]>(),
      isUserLoggedIn
        ? Bookmark.exists({
            userId: session!.user!.id,
            doctorId: doctorDoc._id,
          })
        : Promise.resolve(null),
    ]);

    const isBookmarked = Boolean(isBookmarkedDoc);

    const bookedSlots: BookedSlotItem[] = bookedDocs.map((doc) => ({
      jalaliDate: doc.jalaliDate,
      timeSlot: doc.timeSlot,
    }));

    const workingDays: DoctorWorkingDayItem[] = scheduleDoc?.days?.length
      ? scheduleDoc.days.map((day) => {
          const isActive = day.isActive && day.shifts.length > 0;
          const formattedHours = isActive
            ? day.shifts
                .map((shift) => `${toPersianDigits(shift.startTime)} - ${toPersianDigits(shift.endTime)}`)
                .join(" | ")
            : undefined;

          return {
            id: day.id,
            day: day.dayName,
            status: isActive ? "active" : "holiday",
            hours: formattedHours,
          };
        })
      : [...DEFAULT_WORKING_DAYS];

    const similarDoctors: SimilarDoctorItem[] = similarDocs.length
      ? similarDocs.map((doc) => ({
          id: doc.slug,
          name: doc.name,
          specialty: doc.specialty,
          rating: doc.ratingValue || 5.0,
          reviewsCount: doc.reviewCountValue || 0,
          imageUrl: doc.imageUrl,
          href: `/doctor/${doc.slug}`,
        }))
      : [...DEFAULT_SIMILAR_DOCTORS];

    return {
      doctor: {
        id: doctorDoc._id.toString(),
        name: doctorDoc.name,
        specialty: doctorDoc.specialty,
        subSpecialty: DEFAULT_DOCTOR_DATA.subSpecialty,
        medicalCouncilCode: doctorDoc.medicalCouncilCode || "۱۲۳۴۵",
        imageUrl: doctorDoc.imageUrl,
        isVerified: doctorDoc.isVerified ?? true,
        slug: doctorDoc.slug,
        highlights: DEFAULT_DOCTOR_DATA.highlights,
        services: DEFAULT_DOCTOR_DATA.services,
        bookingHref: "#booking",
        ratingInfo: {
          rating: doctorDoc.ratingValue || 5.0,
          reviewsCount: doctorDoc.reviewCountValue || 0,
        },
        bioSummary: doctorDoc.bioSummary || DEFAULT_DOCTOR_DETAIL.bioSummary,
        bioFull: doctorDoc.bioFull || DEFAULT_DOCTOR_DETAIL.bioFull,
        breadcrumbItems: [
          { label: "خانه", href: "/" },
          { label: "پزشکان", href: "/doctors" },
          { label: doctorDoc.specialty, href: `/doctors?specialty=${doctorDoc.specialtySlug}` },
          { label: doctorDoc.name },
        ],
        workingDays,
        similarDoctors,
        galleryImages: DEFAULT_DOCTOR_DETAIL.galleryImages,
      },
      schedule: scheduleDoc ? JSON.parse(JSON.stringify(scheduleDoc)) : null,
      bookedSlots,
      isBookmarked,
    };
  } catch (error) {
    console.error("Error fetching doctor with schedule:", error);
    return null;
  }
});

