"use client";

import { DoctorDashboardScheduleHeader } from "./DoctorDashboardScheduleHeader";
import { DoctorDashboardScheduleGeneralSettings } from "./DoctorDashboardScheduleGeneralSettings";
import { DoctorDashboardWeeklyScheduleList } from "./DoctorDashboardWeeklyScheduleList";
import { DoctorDashboardScheduleVacations } from "./DoctorDashboardScheduleVacations";
import { useDoctorSchedule } from "../../hooks/use-doctor-schedule";
import type { DoctorDashboardScheduleFormProps } from "@/types";

export const DoctorDashboardScheduleForm = ({
  initialSchedule,
  className,
}: DoctorDashboardScheduleFormProps) => {
  const {
    schedule,
    isSaving,
    isSaved,
    handleToggleBookingActive,
    handleToggleDay,
    handleUpdateShift,
    handleAddShift,
    handleRemoveShift,
    handleChangeDuration,
    handleChangeGap,
    handleChangeMaxPatients,
    handleAddVacation,
    handleRemoveVacation,
    handleSave,
  } = useDoctorSchedule(initialSchedule);

  return (
    <div className={`flex flex-col gap-6 ${className ?? ""}`}>
      <DoctorDashboardScheduleHeader
        isBookingActive={schedule.isBookingActive}
        onToggleBookingActive={handleToggleBookingActive}
        isSaving={isSaving}
        isSaved={isSaved}
        onSave={handleSave}
      />

      <DoctorDashboardScheduleGeneralSettings
        settings={schedule.generalSettings}
        onChangeDuration={handleChangeDuration}
        onChangeGap={handleChangeGap}
        onChangeMaxPatients={handleChangeMaxPatients}
      />

      <DoctorDashboardWeeklyScheduleList
        days={schedule.days}
        onToggleActive={handleToggleDay}
        onUpdateShift={handleUpdateShift}
        onAddShift={handleAddShift}
        onRemoveShift={handleRemoveShift}
      />

      <DoctorDashboardScheduleVacations
        vacations={schedule.vacations}
        onAddVacation={handleAddVacation}
        onRemoveVacation={handleRemoveVacation}
      />
    </div>
  );
};

