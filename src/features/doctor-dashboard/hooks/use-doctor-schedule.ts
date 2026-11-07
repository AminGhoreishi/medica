"use client";

import { useState, useEffect } from "react";
import { DEFAULT_SCHEDULE_DATA } from "../constants/doctor-dashboard-schedule.constants";
import {
  getDoctorScheduleAction,
  saveDoctorScheduleAction,
} from "../actions/doctor-schedule.actions";
import type { DayOfWeekId, DoctorWeeklyScheduleData } from "@/types";

export const useDoctorSchedule = (initialData: DoctorWeeklyScheduleData = DEFAULT_SCHEDULE_DATA) => {
  const [schedule, setSchedule] = useState<DoctorWeeklyScheduleData>(initialData);
  const [isSaving, setIsSaving] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  useEffect(() => {
    getDoctorScheduleAction().then((res) => {
      if (res.success && res.data) {
        setSchedule(res.data);
      }
    });
  }, []);

  const handleToggleBookingActive = (isBookingActive: boolean) => {
    setSchedule((prev) => ({ ...prev, isBookingActive }));
    setIsSaved(false);
  };

  const handleToggleDay = (dayId: DayOfWeekId) => {
    setSchedule((prev) => ({
      ...prev,
      days: prev.days.map((day) =>
        day.id === dayId
          ? {
              ...day,
              isActive: !day.isActive,
              shifts:
                !day.isActive && day.shifts.length === 0
                  ? [{ startTime: "09:00", endTime: "14:00" }]
                  : day.shifts,
            }
          : day
      ),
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

  const handleAddShift = (dayId: DayOfWeekId) => {
    setSchedule((prev) => ({
      ...prev,
      days: prev.days.map((day) =>
        day.id === dayId
          ? { ...day, shifts: [...day.shifts, { startTime: "16:00", endTime: "20:00" }] }
          : day
      ),
    }));
    setIsSaved(false);
  };

  const handleRemoveShift = (dayId: DayOfWeekId, shiftIndex: number) => {
    setSchedule((prev) => ({
      ...prev,
      days: prev.days.map((day) =>
        day.id === dayId
          ? { ...day, shifts: day.shifts.filter((_, idx) => idx !== shiftIndex) }
          : day
      ),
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

  const handleChangeGap = (gapMinutes: number) => {
    setSchedule((prev) => ({
      ...prev,
      generalSettings: { ...prev.generalSettings, gapMinutes },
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

  const handleSave = async () => {
    setIsSaving(true);
    const result = await saveDoctorScheduleAction(schedule);
    setIsSaving(false);

    if (result.success) {
      setIsSaved(true);
      setTimeout(() => setIsSaved(false), 3000);
    }
  };

  return {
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
  };
};

