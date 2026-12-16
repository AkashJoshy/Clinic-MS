import type {
  AppointmentActivityLogProps,
  PatientAppointmentDetails,
} from "@/types/patient/appointment/patient-appointment.types";

export interface AppointmentRoadmapProps {
  appointment: PatientAppointmentDetails;
}

export interface AppointmentRoadmapComponentProps extends AppointmentRoadmapProps {
  isDark: boolean;
}

export interface AppointmentCardProps {
  appointment: PatientAppointmentDetails;
  index?: number;
}

export interface AppointmentSchedulePatientCardProps extends AppointmentCardProps {
  isDark: boolean;
}

export interface AppointmentPatientCardProps extends AppointmentSchedulePatientCardProps {}

export interface AppointmentDoctorClinicCardComponentProps extends AppointmentSchedulePatientCardProps {}

export interface AppointmentPaymentCardProps extends AppointmentSchedulePatientCardProps {}

export interface AppointmentActivityLogComponentProps extends AppointmentActivityLogProps {
  isDark: boolean;
}
