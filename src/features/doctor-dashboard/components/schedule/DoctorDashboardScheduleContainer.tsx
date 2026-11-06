"use client";

import { useState } from "react";
import { DoctorDashboardScheduleHeader } from "./DoctorDashboardScheduleHeader";
import { DoctorDashboardScheduleGeneralSettings } from "./DoctorDashboardScheduleGeneralSettings";
import { DoctorDashboardWeeklyScheduleList } from "./DoctorDashboardWeeklyScheduleList";
import { DoctorDashboardScheduleVacations } from "./DoctorDashboardScheduleVacations";
import { DEFAULT_SCHEDULE_DATA } from "../../constants/doctor-dashboard-schedule.constants";
import type {
  DoctorDashboardScheduleContainerProps,
  DayOfWeekId,
  DoctorWeeklyScheduleData,
} from "@/types";

export const DoctorDashboardScheduleContainer = ({
  initialData = DEFAULT_SCHEDULE_DATA,
  className,
}: DoctorDashboardScheduleContainerProps) => {
  const [schedule, setSchedule] = useState<DoctorWeeklyScheduleData>(initialData);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  const handleToggleDay = (dayId: DayOfWeekId) => {
    setSchedule((prev) => ({
      ...prev,
      days: prev.days.map((day) => (day.id === dayId ? { ...day, isActive: !day.isActive } : day)),
    }));
    setIsSaved(false);
  };

  const handleUpdateShift = (
    dayId: DayOfWeekId,
    shiftIndex: number,
    field: "startTime" | "endTime",
    value: string
  ) => {
    setSchedule((prev) => ({
      ...prev,
      days: prev.days.map((day) => {
        if (day.id !== dayId) return day;
        const updatedShifts = day.shifts.map((shift, idx) =>
          idx === shiftIndex ? { ...shift, [field]: value } : shift
        );
        return { ...day, shifts: updatedShifts };
      }),
    }));
    setIsSaved(false);
  };

  const handleChangeDuration = (visitDurationMinutes: number) => {
    setSchedule((prev) => ({
      ...prev,
      generalSettings: { ...prev.generalSettings, visitDurationMinutes },
    }));
    setIsSaved(false);
  };

  const handleChangeMaxPatients = (maxPatientsPerSlot: number) => {
    setSchedule((prev) => ({
      ...prev,
      generalSettings: { ...prev.generalSettings, maxPatientsPerSlot },
    }));
    setIsSaved(false);
  };

  const handleAddVacation = (date: string, reason: string) => {
    setSchedule((prev) => ({
      ...prev,
      vacations: [...prev.vacations, { id: `vac-${Date.now()}`, date, reason }],
    }));
    setIsSaved(false);
  };

  const handleRemoveVacation = (id: string) => {
    setSchedule((prev) => ({
      ...prev,
      vacations: prev.vacations.filter((vac) => vac.id !== id),
    }));
    setIsSaved(false);
  };

  const handleSave = () => {
    setIsSaving(true);
    setTimeout(() => {
      setIsSaving(false);
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }, 600);
  };

  return (
    <div className={`flex flex-col gap-6 ${className ?? ""}`}>
      <DoctorDashboardScheduleHeader isSaving={isSaving} isSaved={isSaved} onSave={handleSave} />

      <DoctorDashboardScheduleGeneralSettings
        settings={schedule.generalSettings}
        onChangeDuration={handleChangeDuration}
        onChangeMaxPatients={handleChangeMaxPatients}
      />

      <DoctorDashboardWeeklyScheduleList
        days={schedule.days}
        onToggleActive={handleToggleDay}
        onUpdateShift={handleUpdateShift}
      />

      <DoctorDashboardScheduleVacations
        vacations={schedule.vacations}
        onAddVacation={handleAddVacation}
        onRemoveVacation={handleRemoveVacation}
      />
    </div>
  );
};
