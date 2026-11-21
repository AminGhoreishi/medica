import { connectToDatabase } from "@/lib/db";
import { DoctorApplication } from "@/models/DoctorApplication";
import type {
  AdminDoctorApplicationsData,
  AdminDoctorApplicationsFilterStatus,
  AdminDoctorApplicationItem,
  IDoctorApplication,
} from "@/types";

export const getAdminDoctorApplications = async (
  filter: AdminDoctorApplicationsFilterStatus = "all",
  page: number = 1,
  limit: number = 10
): Promise<AdminDoctorApplicationsData> => {
  await connectToDatabase();

  const query = filter === "all" ? {} : { status: filter };
  const skip = (page - 1) * limit;

  const [itemsDocs, allCount, pendingCount, approvedCount, rejectedCount] =
    await Promise.all([
      DoctorApplication.find(query)
        .sort({ createdAt: -1 })
        .skip(skip)
        .limit(limit)
        .lean<IDoctorApplication[]>(),
      DoctorApplication.countDocuments({}),
      DoctorApplication.countDocuments({ status: "pending" }),
      DoctorApplication.countDocuments({ status: "approved" }),
      DoctorApplication.countDocuments({ status: "rejected" }),
    ]);

  const totalFiltered =
    filter === "all"
      ? allCount
      : filter === "pending"
      ? pendingCount
      : filter === "approved"
      ? approvedCount
      : rejectedCount;

  const totalPages = Math.ceil(totalFiltered / limit) || 1;

  const items: AdminDoctorApplicationItem[] = itemsDocs.map((doc) => ({
    id: doc._id.toString(),
    userId: doc.userId.toString(),
    fullName: doc.fullName,
    medicalCouncilCode: doc.medicalCouncilCode,
    specialty: doc.specialty,
    specialtySlug: doc.specialtySlug,
    phone: doc.phone,
    address: doc.address,
    visitFee: doc.visitFee,
    bioSummary: doc.bioSummary,
    status: doc.status,
    rejectionReason: doc.rejectionReason,
    createdAt: doc.createdAt
      ? new Date(doc.createdAt).toISOString()
      : new Date().toISOString(),
  }));

  return {
    items,
    counts: {
      all: allCount,
      pending: pendingCount,
      approved: approvedCount,
      rejected: rejectedCount,
    },
    pagination: {
      page,
      limit,
      totalItems: totalFiltered,
      totalPages,
    },
  };
};