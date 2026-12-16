import type { AppearanceSettings, EditSecuritySettings, NotificationsSettings, ProfileInfoSettings } from "./doctor-settings.types";

export type UpdateDoctorSettingsPayload =
  | {
      section: "PROFILE";
      data: Omit<ProfileInfoSettings, "section">;
    }
  | {
      section: "SECURITY";
      data: EditSecuritySettings;
    }
  | {
      section: "NOTIFICATIONS";
      data: Omit<NotificationsSettings, "section">;
    }
  | {
      section: "APPEARANCE";
      data: Omit<AppearanceSettings, "section">;
    };
