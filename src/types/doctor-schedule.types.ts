import type { Types } from "mongoose";
import type { BaseComponentProps } from "./common.types";

export type DayOfWeekId =
  "saturday" | "sunday" | "monday" | "tuesday" | "wednesday" | "thursday" | "friday";

export interface DoctorScheduleShift {
  startTime: string;
  endTime: string;
}

export interface DoctorDayScheduleItem {
  id: DayOfWeekId;
  dayName: string;
  isActive: boolean;
  shifts: DoctorScheduleShift[];
}

export interface DoctorScheduleGeneralSettings {
  visitDurationMinutes: number;
  gapMinutes: number;
  maxPatientsPerSlot: number;
}

export interface DoctorVacationDayItem {
  id: string;
  date: string;
  reason?: string;
}

export interface DoctorWeeklyScheduleData {
  isBookingActive: boolean;
  generalSettings: DoctorScheduleGeneralSettings;
  days: DoctorDayScheduleItem[];
  vacations: DoctorVacationDayItem[];
}

export interface IDoctorSchedule {
  _id?: Types.ObjectId;
  doctorId: Types.ObjectId;
  generalSettings: DoctorScheduleGeneralSettings;
  days: DoctorDayScheduleItem[];
  vacations: DoctorVacationDayItem[];
  isBookingActive: boolean;
  createdAt?: Date;
  updatedAt?: Date;
}

export interface DoctorDashboardScheduleHeaderProps extends BaseComponentProps {
  isBookingActive: boolean;
  onToggleBookingActive: (active: boolean) => void;
  isSaving: boolean;
  isSaved: boolean;
  onSave: () => void;
}

export interface DoctorDashboardScheduleGeneralSettingsProps extends BaseComponentProps {
  settings: DoctorScheduleGeneralSettings;
  onChangeDuration: (duration: number) => void;
  onChangeGap: (gap: number) => void;
  onChangeMaxPatients: (maxPatients: number) => void;
}

export interface DoctorDashboardScheduleDayRowProps extends BaseComponentProps {
  day: DoctorDayScheduleItem;
  onToggleActive: (dayId: DayOfWeekId) => void;
  onUpdateShift: (
    dayId: DayOfWeekId,
    index: number,
    field: "startTime" | "endTime",
    value: string
  ) => void;
  onAddShift: (dayId: DayOfWeekId) => void;
  onRemoveShift: (dayId: DayOfWeekId, index: number) => void;
}

export interface DoctorDashboardWeeklyScheduleListProps extends BaseComponentProps {
  days: readonly DoctorDayScheduleItem[];
  onToggleActive: (dayId: DayOfWeekId) => void;
  onUpdateShift: (
    dayId: DayOfWeekId,
    index: number,
    field: "startTime" | "endTime",
    value: string
  ) => void;
  onAddShift: (dayId: DayOfWeekId) => void;
  onRemoveShift: (dayId: DayOfWeekId, index: number) => void;
}

export interface DoctorDashboardScheduleVacationsProps extends BaseComponentProps {
  vacations: readonly DoctorVacationDayItem[];
  onAddVacation: (date: string, reason: string) => void;
  onRemoveVacation: (id: string) => void;
}

export interface DoctorDashboardScheduleContainerProps extends BaseComponentProps {
  initialData?: DoctorWeeklyScheduleData;
}

export interface DoctorDashboardScheduleFormProps extends BaseComponentProps {
  initialSchedule: DoctorWeeklyScheduleData;
}
