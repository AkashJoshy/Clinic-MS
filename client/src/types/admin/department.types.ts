import type {
  EntityStatus,
  ServiceMode,
  UpdateMethods,
} from "../shared/common.types";

export interface DepartmentData {
  id: string;
  name: string;
  status: EntityStatus;
  mode: ServiceMode;
}

export type DepartmentDto = {
  id: string;
} & Omit<DepartmentData, "mode" | "name">;

export type SelectedDept = Omit<DepartmentData, "mode">;

export interface DepartmentCardProps {
  department: DepartmentData;
  handleDelete: (data: SelectedDept & { action: UpdateMethods }) => void;
  isDark: boolean;
}

export type GetAllDepartmentsQueryParams = {
  search?: string | undefined;
  sortBy?: string | undefined;
  limit?: number | undefined;
  page?: number | undefined;
};