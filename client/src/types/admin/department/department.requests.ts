import type { DepartmentData } from "./department.types";

export type CreateDepartmentPayload = Omit<DepartmentData, "id">;

export type EditDepartmentPayload = Pick<DepartmentData, "id"> &
  Partial<Omit<DepartmentData, "id">>;

export type UpdateDepartmentPayload = Pick<DepartmentData, "id" | "status">;

export type GetDepartmentsQueryParams = {
  search?: string | undefined;
  sortBy?: string | undefined;
  limit?: number | undefined;
  page?: number | undefined;
};
