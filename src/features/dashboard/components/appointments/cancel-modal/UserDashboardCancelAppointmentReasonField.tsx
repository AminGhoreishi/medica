import type { UserDashboardCancelAppointmentReasonFieldProps } from "@/types";

export const UserDashboardCancelAppointmentReasonField = ({
  reasons,
  selectedReason,
  customReason,
  onSelectedReasonChange,
  onCustomReasonChange,
  className,
}: UserDashboardCancelAppointmentReasonFieldProps) => {
  return (
    <div className={`space-y-1.5 ${className ?? ""}`}>
      <label className="text-xs font-semibold text-slate-700">دلیل لغو نوبت:</label>
      <select
        value={selectedReason}
        onChange={(e) => onSelectedReasonChange(e.target.value)}
        className="w-full h-10 px-3 rounded-xl border border-slate-200 bg-white text-xs text-slate-800 focus:outline-none focus:border-cyan-500"
      >
        {reasons.map((r) => (
          <option key={r} value={r}>
            {r}
          </option>
        ))}
      </select>
      {selectedReason === "علت دیگر" && (
        <input
          type="text"
          placeholder="توضیح مختصر علت لغو..."
          value={customReason}
          onChange={(e) => onCustomReasonChange(e.target.value)}
          className="mt-2 w-full h-9 px-3 rounded-xl border border-slate-200 text-xs"
        />
      )}
    </div>
  );
};