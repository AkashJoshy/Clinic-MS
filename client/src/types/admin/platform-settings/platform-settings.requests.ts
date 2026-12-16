import type {
  BusinessSettings,
  SystemSettings,
} from "@/schemas/admin/admin.schema";
import type { GeneralSettingsData } from "./platform-settings.types";

export type UpdatePlatformSettingsPayload =
  | {
      selection: "GENERAL";
      data: GeneralSettingsData;
    }
  | {
      selection: "BUSINESS";
      data: BusinessSettings;
    }
  | {
      selection: "SYSTEM";
      data: SystemSettings;
    };
