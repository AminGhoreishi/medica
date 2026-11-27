import type { DoctorSidebarServicesProps } from "@/types";

export const DoctorSidebarServices = ({ services }: DoctorSidebarServicesProps) => {
  if (!services || services.length === 0) {
    return null;
  }

  return (
    <div className="flex flex-col gap-2.5 pt-4 border-t border-slate-100">
      <h3 className="text-xs sm:text-sm font-bold text-slate-800">خدمات</h3>
      <div className="flex flex-col gap-2">
        {services.map((service) => (
          <div key={service.id} className="flex items-center justify-between text-xs py-0.5">
            <span className="text-slate-600 font-medium">{service.title}</span>
            <span className="text-slate-800 font-bold font-dana ss02">{service.price}</span>
          </div>
        ))}
      </div>
    </div>
  );
};
