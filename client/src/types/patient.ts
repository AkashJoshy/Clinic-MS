import type { Dispatch, SetStateAction } from "react";
import type {
  EntityStatus,
  ImageData,
  ServiceMode,
  UpdateMethods,
} from "./common";
import type { Address, User } from "./user";
import type { PatientFormInstance } from "@/hooks/use-patient-form.hook";
import type { RELATIONS } from "@/constants/form-fields.constants";
import type { AdminDoctorInfo, BasicDoctorInfo, Doctor, DoctorStatus } from "./doctor";
import type { Clinic, ClinicStatus } from "./clinic";
import type { Wallet } from "./wallet";
import type { DoctorClinic } from "./doctor-clinic";

export interface Patient {
  id: null | string;
  userId: string;
  displayName: string;
  patientNumber: string;
  imageUrl: ImageData;
  relation: RelationToPatient;
  medicalInformation: MedicalInformation;
  emergencyContact: EmergencyContact;
  dateOfBirth: string;
  gender: Gender;
  createdAt: string;
  updatedAt: string;
}

export interface MedicalInformation {
  bloodGroup: string;
  allergies: string[];
  chronicConditions: string[];
}

export interface EmergencyContact {
  name: string;
  phone: string;
  relationship: RelationToPatient;
}

type BaseProfile = Omit<
  Patient,
  | "id"
  | "patientNumber"
  | "displayName"
  | "medicalInformation"
  | "emergencyContact"
  | "createdAt"
  | "updatedAt"
  | "imageUrl"
>;

export type BaseAddress = Omit<
  Address,
  "createdAt" | "updatedAt" | "ownerType"
>;

export type ProfileDto = BaseProfile & MedicalInformation & { name: string };

export interface LocationDto {
  latitude: number;
  longitude: number;
  radius: number;
}

export interface BookingData {
  departmentId: string | null;
  changeDepartment: (id: string) => void;
  doctorId: string | null;
  changeDoctor: (id: string) => void;
  reason: string;
  date: string;
  time: string;
  notes: string;
}

export type RelationToPatient = (typeof RELATIONS)[number];

export type Gender = "MALE" | "FEMALE" | "OTHERS" | "PREFER NOT TO SAY";

export interface FilterState {
  status: string[];
  dateFilter: "ALL" | "TODAY" | "UPCOMING" | "PAST" | "CUSTOM";
  startDate: string;
  endDate: string;
  doctorName: string;
  clinicName: string;
  department: string;
  consultationMode: "ALL" | "ONLINE" | "OFFLINE" | "BOTH";
  sortBy: "NEWEST" | "OLDEST" | "DATE_ASC" | "DATE_DESC";
}

export interface FilterModalProps {
  isOpen: boolean;
  onClose: () => void;
  filters: FilterState;
  onApplyFilters: (filters: FilterState) => void;
  departments: { id: string; name: string }[];
  doctors: string[];
}

export type PatientProfile = {
  patient: Omit<Patient, "imageUrl"> & {
    imageUrl: Omit<ImageData, "publicId">;
  };
} & {
  address: BaseAddress | null;
};

export type PatientInfo = {
  patient: Omit<Patient, "imageUrl"> & {
    imageUrl: Omit<ImageData, "publicId">;
  };
} & {
  address: BaseAddress | null;
} & {
  user: Pick<
    User,
    | "email"
    | "phone"
    | "createdAt"
    | "isActive"
    | "isBlocked"
    | "isEmailVerified"
  >;
};

export type PatientBasicInfo = {
  patient: Pick<
    Patient,
    | "id"
    | "displayName"
    | "patientNumber"
    | "medicalInformation"
    | "gender"
    | "userId"
    | "createdAt"
  > & {
    imageUrl: Omit<ImageData, "publicId">;
  };
} & {
  user: Pick<User, "email" | "phone" | "isActive" | "isBlocked">;
};

export type FormChangeEvent = React.ChangeEvent<
  HTMLInputElement | HTMLSelectElement
>;
export type FormEvent = React.FormEvent<HTMLElement>;

export type PersonalDetailsProps = {
  handleSave: (prof: PersonalProfile) => boolean;
  handleChange: (e: FormChangeEvent) => void;
  displayClasses: string;
  labelClasses: string;
  inputClasses: string;
  patientProfile: PersonalProfile;
  originalProfile: PersonalProfile;
  setProfile: (pro: PersonalProfile) => void;
  setOriginalProfile: (pro: PersonalProfile) => void;
};

export interface EmergencyDetailsProps {
  handleSave: (details: EmergencyContactDetails) => boolean;
  handleChange: (e: FormChangeEvent) => void;
  labelClasses: string;
  inputClasses: string;
  displayClasses: string;
  emergencyContact: EmergencyContactDetails;
  originalEmergencyContact: EmergencyContactDetails;
  setEmergencyContact: (det: EmergencyContactDetails) => void;
  setOriginalEmergencyContact: (det: EmergencyContactDetails) => void;
}

export type AddressDetailsProps = {
  handleSave: (addr: ProfileAddress) => boolean;
  handleChange: (e: FormChangeEvent) => void;
  disabledInputClasses: string;
  labelClasses: string;
  inputClasses: string;
  address: ProfileAddress;
  originalAddress: ProfileAddress;
  setAddress: Dispatch<SetStateAction<ProfileAddress>>;
  setOriginalAddress: Dispatch<SetStateAction<ProfileAddress>>;
};

export interface PersonalProfile {
  id: string;
  displayName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  gender: Gender;
  bloodGroup: string;
  allergies: string[];
  chronicConditions: string[];
}

export type EmergencyContactDetails = EmergencyContact & { id: string };

export interface ProfileAddress {
  ownerId: string;
  addressLine: string;
  country: string;
  state: string;
  city: string;
  pincode: string;
}

export type ProfileEmergency = EmergencyContactDetails;

export interface DeletePatientDto {
  id: string;
  method: UpdateMethods;
}

export interface AddProfileProps {
  isSubmit: boolean;
  onClose?: () => void;
  formInstance?: PatientFormInstance;
}

type PatientProfCard = Pick<
  Patient,
  "displayName" | "patientNumber" | "relation"
> & {
  imageUrl: {
    url: string;
  };
};

export type PatientProfileCardProps = {
  patient: PatientProfCard;
  isActive: boolean;
  isBlocked: boolean;
  isEmailVerified: boolean;
  isDark: boolean;
};

export interface PatientContactCardProps {
  email?: string;
  phone?: string;
  createdAt?: Date;
  isDark: boolean;
}

export type PatientPersonalInformation = {
  patient: Pick<
    Patient,
    | "createdAt"
    | "updatedAt"
    | "dateOfBirth"
    | "medicalInformation"
    | "emergencyContact"
    | "gender"
  >;
  address: BaseAddress | null;
  isDark: boolean;
};

export interface PatientListItemProps {
  patientInfo: PatientBasicInfo;
  setPatientInfo: Dispatch<SetStateAction<PatientBasicInfo[]>>;
  isDark: boolean;
}

export type PatientDoctorDetailsCard = {
  doctor: Pick<
    AdminDoctorInfo["doctor"],
    | "averageRating"
    | "displayName"
    | "totalReviews"
    | "profilePicture"
    | "experienceYears"
    | "gender"
    | "status"
    | "id"
  >;
  doctorClinicDetails: (Pick<
    AdminDoctorInfo["doctorClinicDetails"][number],
    | "id"
    | "consultationFee"
    | "isActive"
    | "timeZone"
    | "mode"
    | "weeklySchedule"
  > & {
    clinic: Pick<
      NonNullable<AdminDoctorInfo["doctorClinicDetails"][number]["clinic"]>,
      "name" | "id" | "status"
    > | null;
  })[];
  address: AdminDoctorInfo["address"] | null;
  department: BasicDoctorInfo["department"];
};

export interface DoctorBasicBookingInfoResponse {
  id: string;
  displayName: string;
  experienceYears: number;
  gender: Gender;
  averageRating: number;
  totalReviews: number;
  bio: string | null;
  specialization: string | null;
  status: DoctorStatus;
  profilePictureUrl: string;
  doctorClinicDetails: {
    id: string;
    clinic: {
      id: string;
      status: ClinicStatus;
      name: string;
      about: string | null;
      location: string | null;
    } | null;
    clinicAddress: {
      id: string;
      city: string;
      state: string;
      country: string;
      street: string;
      latitude?: number;
      longitude?: number;
    } | null;
    mode: ServiceMode;
    isActive: boolean;
    timeZone: string;
    consultationFee: number;
  }[];
  address: {
    id: string;
    city: string;
    state: string;
    country: string;
    street: string;
  } | null;
  departmentDetails: {
    id: string;
    name: string;
    status: EntityStatus;
    mode: ServiceMode;
  } | null;
}

export type GetAllPatientsQueryParams = {
  search?: string | undefined;
  gender?: Gender | undefined;
  status?: "ACTIVE" | "INACTIVE" | undefined;
  sortBy?: string | undefined;
  limit?: number | undefined;
  page?: number | undefined;
};

export type GetPatientDoctorsQueryParams = {
  search?: string | undefined;
  gender?: string | undefined;
  specializations?: string[] | undefined;
  consultationModes?: string[] | undefined;
  experience?: string | undefined;
  rating?: string | number | undefined;
  sort?: string | undefined;
  limit?: number | undefined;
  page?: number | undefined;
};


export interface ReserveAppointmentTokenDto {
  doctorId: string;
  doctorClinicId: string;
  date: string;
  patientId: string;
  mode: ServiceMode;
  reason?: string;
  notes?: string;
}

export interface ReservedTokenData {
  tokenNumber: string;
  expiresAt: string;
  expirySeconds: number;
  fee: number;
  mode: ServiceMode;
  doctorClinicId: string;
  patientId: string;
  doctorName?: string;
  patientName?: string;
}

export interface CreateAppointmentPaymentOrderDto {
  tokenNumber: string | number;
  doctorId: string;
  doctorClinicId?: string;
  patientId?: string;
  date?: string;
  mode?: ServiceMode;
  reason?: string;
  notes?: string;
  amount: number;
  currency: Wallet["currency"];
}

export interface AppointmentPaymentOrderData {
  orderId: string;
  amount: number;
  currency: string;
  status: string;
}

export interface VerifyAppointmentPaymentDto {
  tokenNumber: string | number;
  doctorId: string;
  doctorClinicId?: string;
  patientId?: string;
  date?: string;
  mode?: ServiceMode;
  reason?: string;
  notes?: string;
  orderDetails: {
    razorpay_payment_id: string;
    razorpay_order_id: string;
    razorpay_signature: string;
  };
  status: "SUCCESS" | "FAILED";
}

export interface AppointmentConfirmationData {
  appointmentId: string;
  tokenNumber: string;
  doctorName: string;
  specialization: string;
  clinicName?: string;
  date: string;
  mode: ServiceMode;
  fee: number;
  paymentId: string;
  status: AppointmentStatus
  bookingTime: string;
}

export type PatientAppointmentFilterStatus =
  | "ALL"
  | "PENDING"
  | "EXPIRED"
  | "CANCELLED";

export interface GetPatientAppointmentsQueryParams {
  search?: string | undefined;
  status?: PatientAppointmentFilterStatus | undefined;
  limit?: number | undefined;
  page?: number | undefined;
}

export type AppointmentStatus =
  | "PENDING"
  | "CONFIRMED"
  | "COMPLETED"
  | "CANCELLED"
  | "NO_SHOW"
  | "EXPIRED";

export type AppointmentPaymentStatus =
  | "PENDING"
  | "PAID"
  | "FAILED"
  | "REFUNDED";

export type AppointmentPaymentSource =
  | "WALLET"
  | "RAZORPAY"
  | "BANK_TRANSFER"
  | "SYSTEM";

export interface PatientAppointmentDetails {
  id: string | null;
  appointmentNumber: string;
  patientId: Patient["id"];
  doctorId: Doctor["id"];
  clinicId: Clinic["id"];
  doctorClinicId: DoctorClinic["id"];
  doctorClinicTokenId: string | null;
  doctorClinicTokenSlotId: string | null;
  tokenNumber: number;
  date: string;
  mode: ServiceMode;
  consultationFee: number;
  currency: string;
  status: AppointmentStatus;
  paymentStatus: AppointmentPaymentStatus;
  paymentSource: AppointmentPaymentSource;
  orderId: string | null;
  paymentId: string | null;
  reason: string | null;
  notes: string | null;
  cancelledAt: string | Date | null;
  cancellationReason: string | null;
  completedAt: string | Date | null;
  createdAt: string | Date | null;
  updatedAt: string | Date | null;
  doctorName?: string;
  doctorSpecialization?: string;
  doctorProfilePicture?: string;
  doctorExperienceYears?: number;
  doctorAverageRating?: number;
  doctorTotalReviews?: number;
  doctorGender?: string;
  clinicName?: string;
  clinicAbout?: string;
  clinicAltPhone?: string | null;
  patientName?: string;
  patientNumber?: string;
  patientGender?: string;
  patientRelation?: string;
  slotHeldUntil?: string | Date | null;
  timeSlot?: string;
}
