import type { BaseEntity } from "./common.types";

export interface DashboardMetric extends BaseEntity {
  label: string;
  value: number | string;
  changeRate?: number;
}

export interface DashboardSummary {
  metrics: DashboardMetric[];
  lastUpdated: string;
}
