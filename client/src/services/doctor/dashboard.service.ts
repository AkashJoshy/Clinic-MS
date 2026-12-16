import api from "../../api/interceptors";
import { ENDPOINTS } from "../endpoints";
import { ROLE_VALUES } from "@/constants/role.constants";
import type { CalendarDateRangePayload } from "@/types/doctor/dashboard/doctor-dashboard.requests";

export const getDashboardOverview = async () => {
  try {
    const res = await api.get(ENDPOINTS.DOCTOR.DASHBOARD_OVERVIEW, {
      authRole: ROLE_VALUES.lower.DOCTOR,
    });
    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message: error.message || "Network Error",
    };
  }
};

export const getCalendarSlotsByDate = async (
  data: CalendarDateRangePayload,
) => {
  try {
    const { from, to } = data;
    const res = await api.get(
      ENDPOINTS.DOCTOR.CALENDAR_SLOTS_BY_DATE(from, to),
      {
        authRole: ROLE_VALUES.lower.DOCTOR,
      },
    );
    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    return {
      success: false,
      message: error.message || "Network Error",
    };
  }
};
