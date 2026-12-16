import type { UpdateSchedulePayload } from "@/types/doctor/schedule/schedule.requests";
import api from "../../api/interceptors";
import { ENDPOINTS } from "../endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import { handleServiceError } from "../service-error-handler";

export const updateDoctorSchedule = async (
  scheduleData: UpdateSchedulePayload,
) => {
  try {
    const res = await api.put(ENDPOINTS.DOCTOR.UPDATE_SCHEDULE, scheduleData, {
      authRole: ROLE_VALUES.lower.DOCTOR,
    });
    return res.data;
  } catch (error: unknown) {
    handleServiceError(error);
  }
};
