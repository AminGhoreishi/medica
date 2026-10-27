export interface DoctorPageParams {
  slug: string;
}

export interface DoctorPageProps {
  params: Promise<DoctorPageParams>;
}

export interface DoctorContainerProps {
  params: Promise<DoctorPageParams>;
}

export interface DoctorSidebarProps {
  className?: string;
}

export interface DoctorMainContentProps {
  slug?: string;
  className?: string;
}

export interface DoctorMainContentProps {
  slug?: string;
  className?: string;
}

