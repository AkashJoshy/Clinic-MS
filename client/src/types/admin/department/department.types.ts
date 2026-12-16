import type {
  EntityStatus,
  ServiceMode,
  UpdateMethods,
} from "../../shared/common/common.types";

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
