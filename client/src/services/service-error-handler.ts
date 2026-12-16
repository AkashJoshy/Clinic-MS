import type { ServiceErrorResponse } from "@/types/shared/common/common.types";
import axios from "axios";

export const handleServiceError = (error: unknown): never => {
  if (axios.isAxiosError<ServiceErrorResponse>(error)) {
    if (error.response) {
      throw error.response.data;
    }

    throw {
      success: false,
      message: error.message || "Network Error",
    } satisfies ServiceErrorResponse;
  }

  throw {
    success: false,
    message: error instanceof Error ? error.message : "Something went wrong",
  } satisfies ServiceErrorResponse;
};
