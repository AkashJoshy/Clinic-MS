import type { BaseStatsResponse } from "./admin.types";
import type { DoctorDetailsCardInfo } from "./doctor/doctor.types";
import type { PatientBasicInfo } from "./patient/patient.types";

export interface DashboardStatsData {
  doctors: DoctorStatsResponse;
  patients: BaseStatsResponse;
  departments: BaseStatsResponse;
  subscriptionPlans: BaseStatsResponse;
}

export interface DashboardStatsProps {
  stats: DashboardStatsData;
  isDark: boolean;
}

export interface DepartmentDistributtonItem {
  id: string;
  name: string;
  count: number;
  percentage: number;
  startingPoint: number;
  endingPoint: number;
  color: string;
}

export interface DepartmentDistributtonData {
  totalDoctors: number;
  departments: DepartmentDistributtonItem[];
}

export interface DepartmentDistributtonChartProps {
  departmentsDetails: DepartmentDistributtonData;
  doctors: DoctorDetailsCardInfo[];
  isDark: boolean;
}

export interface DeptSlice {
  id: string;
  name: string;
  count: number;
  percentage: number;
  color: string;
  startAngle: number;
  endAngle: number;
}

export interface DepartmentDistributionChartProps {
  departmentsDetails: DepartmentDistributtonData;
  isDark: boolean;
}

export type DoctorStatsResponse = {
  total: number;
  approved: number;
  pending: number;
  rejected: number;
};

export interface StatItemProps {
  title: string;
  value: string | number;
  subtitle: string;
  icon: React.ElementType;
  iconColor: string;
  iconBg: string;
  badge?: {
    text: string;
    variant: "success" | "warning" | "info" | "neutral" | "danger";
  };
  linkTo?: string;
  isDark: boolean;
  extraInfo?: React.ReactNode;
}

export interface PlatformGrowthChartProps {
  doctors: DoctorDetailsCardInfo[];
  patients: PatientBasicInfo[];
  isDark: boolean;
}

export type ChartTimeRange = "7D" | "30D" | "6M" | "1Y";

export interface DataPoint {
  label: string;
  fullDate: string;
  doctors: number;
  patients: number;
}

export interface RegisteredDoctorsWidgetProps {
  doctors: DoctorDetailsCardInfo[];
  isDark: boolean;
}

export interface RegisteredPatientsWidgetProps {
  patients: PatientBasicInfo[];
  isDark: boolean;
}
