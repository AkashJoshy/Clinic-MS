import type { ConsulationDetailsSchema } from "@/schemas/doctor/doctor.schema";
import type { FieldErrors, UseFormRegister, UseFormSetValue, UseFormWatch } from "react-hook-form";

export interface ConsultationDetailsProps {
  details: ConsulationDetailsSchema;
  isEditing: boolean;
  primaryColor: string;
  primaryStyle: React.CSSProperties;
  fieldClasses: string;
  errors: FieldErrors<ConsulationDetailsSchema>;
  register: UseFormRegister<ConsulationDetailsSchema>;
  watch: UseFormWatch<ConsulationDetailsSchema>;
  setValue: UseFormSetValue<ConsulationDetailsSchema>;
  consultationTypeIcon: React.ElementType;
  isDark: boolean;
}