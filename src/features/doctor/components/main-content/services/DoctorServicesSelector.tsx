"use client";

import { useState } from "react";
import { DoctorServicesHeader } from "./DoctorServicesHeader";
import { DoctorServiceCard } from "./DoctorServiceCard";
import { DEFAULT_DOCTOR_DATA } from "../../../constants";
import type { DoctorServicesSelectorProps } from "@/types";

export const DoctorServicesSelector = ({
  services = DEFAULT_DOCTOR_DATA.services,
  selectedId: controlledSelectedId,
  onSelectService,
  doctorName,
  className,
}: DoctorServicesSelectorProps) => {
  const [internalSelectedId, setInternalSelectedId] = useState<string>(
    controlledSelectedId ?? services[0]?.id ?? "psychology"
  );

  const activeId = controlledSelectedId ?? internalSelectedId;

  const handleSelect = (id: string) => {
    setInternalSelectedId(id);
    onSelectService?.(id);
  };

  const subtitle = doctorName
    ? `خدمات قابل ارائه توسط ${doctorName}`
    : "خدمات قابل ارائه توسط دکتر مهدوی";

  return (
    <div className={`flex flex-col gap-3.5 ${className ?? ""}`}>
      <DoctorServicesHeader subtitle={subtitle} />
      <div
        className="grid grid-cols-1 sm:grid-cols-3 gap-3.5"
        role="radiogroup"
        aria-label="انتخاب خدمات"
      >
        {services.map((service) => (
          <DoctorServiceCard
            key={service.id}
            service={service}
            isSelected={service.id === activeId}
            onSelect={handleSelect}
          />
        ))}
      </div>
    </div>
  );
};
