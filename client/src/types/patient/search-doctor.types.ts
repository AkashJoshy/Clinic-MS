import type { AdminDoctorInfo } from "../admin/doctor.types";
import type { BasicDoctorInfo } from "../doctor/doctor.types";

export type AvailabilityType = "today" | "tomorrow" | "this-week" | "unavailable";

export interface PatientFilterState {
  specializations: string[];
  availability: AvailabilityType[];
  consultationModes: string[];
  gender: "any" | "male" | "female";
  experience: string;
  rating: string;
}

export interface SortState {
  value: "relevance" | "rating" | "experience" | "fee";
}

export interface DoctorSearchBarProps {
  value: string;
  onChange: (value: string) => void;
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

export interface DoctorFilterLayoutProps {
  filters: PatientFilterState;
  hasActiveFilters: boolean;
  onFilterChange: (f: Partial<PatientFilterState>) => void;
  onClearFilters: () => void;
  children: React.ReactNode;
}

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

export interface DoctorFiltersProps {
  filters: PatientFilterState;
  onChange: (filters: Partial<PatientFilterState>) => void;
  onClear: () => void;
}

export interface FilterSectionProps {
  title: string;
  children: React.ReactNode;
}

export interface FilterOptionProps {
  id: string;
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export interface DoctorResultsHeaderProps {
  count: number;
  sort: SortState;
  onSortChange: (value: SortState["value"]) => void;
}

export interface DoctorListProps {
  doctors: PatientDoctorDetailsCard[];
  isLoading: boolean;
  onClearFilters: () => void;
}

export interface DoctorEmptyStateProps {
  onClearFilters: () => void;
}

export interface DoctorCardProps {
  doctorProfile: PatientDoctorDetailsCard;
  index: number;
}

export type DoctorRatingProps = {
  rating: number;
  reviewCount: number;
}

export type DoctorMetaProps = {
  experience: number;
  location: string;
}

export interface ClinicFeesProps {
  clinics: PatientDoctorDetailsCard["doctorClinicDetails"];
}

export interface DoctorClinicScheduleProps {
  clinics: PatientDoctorDetailsCard["doctorClinicDetails"];
}

export interface DoctorPaginationProps {
  currentPage: number;
  totalPages: number;
  onPageChange: (page: number) => void;
}