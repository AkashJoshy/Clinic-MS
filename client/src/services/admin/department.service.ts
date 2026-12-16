import api from "@/api/axios";
import { ENDPOINTS } from "../endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import { handleServiceError } from "../service-error-handler";
import type {
  CreateDepartmentPayload,
  EditDepartmentPayload,
  GetDepartmentsQueryParams,
  UpdateDepartmentPayload,
} from "@/types/admin/department/department.requests";

export const addDepartment = async (payload: CreateDepartmentPayload) => {
  try {
    const res = await api.post(ENDPOINTS.ADMIN.ADD_DEPARTMENT, payload, {
      authRole: ROLE_VALUES.lower.ADMIN,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const updateDepartment = async (payload: UpdateDepartmentPayload) => {
  try {
    const { id, status } = payload;
    const res = await api.patch(
      ENDPOINTS.ADMIN.DEPARTMENT(id),
      {
        status,
      },
      {
        authRole: ROLE_VALUES.lower.ADMIN,
      },
    );
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const getDepartment = async (deptId: string) => {
  try {
    const res = await api.get(ENDPOINTS.ADMIN.DEPARTMENT(deptId), {
      authRole: ROLE_VALUES.lower.ADMIN,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};

export const editDepartment = async (departmentData: EditDepartmentPayload) => {
  try {
    const { id, ...data } = departmentData;
    console.log(id);
    console.log(data);
    const res = await api.put(ENDPOINTS.ADMIN.DEPARTMENT(id!), data, {
      authRole: ROLE_VALUES.lower.ADMIN,
    });
    return res.data;
  } catch (error: unknown) {
    console.log(`Error`)
    console.log(error)
    handleServiceError(error);
  }
};

export const getAllDepartments = async (params?: GetDepartmentsQueryParams) => {
  try {
    const res = await api.get(ENDPOINTS.ADMIN.DEPARTMENTS, {
      params,
      paramsSerializer: {
        indexes: null,
      },
      authRole: ROLE_VALUES.lower.ADMIN,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
