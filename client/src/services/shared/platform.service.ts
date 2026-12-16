import api from "../../api/interceptors";
import { ENDPOINTS } from "../endpoints";

export const fetchPlatformData = async () => {
  try {
    const res = await api.get(ENDPOINTS.COMMON.PLATFORM_DATA, {});

    return res.data;
  } catch (error: any) {
    if (error.response) {
      throw error.response.data;
    }

    throw {
      success: false,
      message: error.message || "Network Error",
    };
  }
};
