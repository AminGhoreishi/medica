import type { DoctorPageProps } from "@/types";

export default async function DoctorPage({ params }: DoctorPageProps) {
  const { slug } = await params;

  return <div>{slug}</div>;
}
