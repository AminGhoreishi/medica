export interface DoctorPageParams {
  slug: string;
}

export interface DoctorPageProps {
  params: Promise<DoctorPageParams>;
}

