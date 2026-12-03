import type { ServiceMode } from "./common";
import type {
  DoctorBasicBookingInfoResponse,
  PatientDoctorDetailsCard,
} from "./patient";

export interface BookingDoctorClinic {
  id: string;
  clinicId?: string;
  name: string;
  mode: ServiceMode
  consultationFee: number;
  timeZone?: string;
  isActive?: boolean;
  status?: string;
  address?: string;
}

export interface BookingDoctorClinicOptions {
  id: string | null;
  clinicId: string | null;
  doctorId: string | null
  mode: ServiceMode
  consultationFee: number;
  timeZone: string;
  isActive: boolean;
}

export interface DoctorClinicAvailabilityItem {
  date: string;
  dayOfWeek: string;
  isAvailable: boolean;
  shiftsCount: number;
}

export interface BookingDoctor {
  id: string;
  name: string;
  qualification: string;
  specialization: string;
  department: string;
  experience: number;
  rating: number;
  reviewCount: number;
  hospital: string;
  location: string;
  image: string;
  about: string;
  onlineFee: number;
  offlineFee: number;
  availableDateIndices: number[];
  timeSlots: string[];
  clinics: BookingDoctorClinic[];
}

export interface UpcomingBookingDate {
  dateStr: string;
  dayName: string;
  dayNumber: number;
  monthName: string;
  formattedFull: string;
  isToday: boolean;
  isTomorrow: boolean;
}



export const COMMON_VISIT_REASONS = [
  "General Consultation",
  "Follow-up Review",
  "Routine Health Check",
  "Symptom Assessment",
  "Prescription Refill",
];

export const FALLBACK_DOCTORS: BookingDoctor[] = [
  {
    id: "doc_101",
    name: "Dr. Anjali Menon",
    qualification: "MBBS, MD, DM",
    specialization: "Senior Interventional Cardiologist",
    department: "Cardiology",
    experience: 14,
    rating: 4.9,
    reviewCount: 142,
    hospital: "Metro Heart Institute & Clinic",
    location: "Kochi, Kerala",
    image:
      "https://images.unsplash.com/photo-1559839734-2b71ea197ec2?auto=format&fit=crop&q=80&w=300",
    about:
      "Expert in clinical cardiology, preventative cardiovascular care, hypertension management, and lifestyle heart disease rehabilitation.",
    onlineFee: 500,
    offlineFee: 750,
    availableDateIndices: [0, 1, 2, 4],
    timeSlots: ["09:30 AM", "11:00 AM", "02:30 PM", "04:00 PM", "05:30 PM"],
    clinics: [
      {
        id: "dc_101_1",
        clinicId: "cl_101_1",
        name: "Metro Heart Institute & Clinic",
        mode: "BOTH",
        consultationFee: 750,
        timeZone: "Asia/Kolkata",
        isActive: true,
        address: "MG Road, Kochi, Kerala",
      },
      {
        id: "dc_101_2",
        clinicId: "cl_101_2",
        name: "CareWell Cardiology Center",
        mode: "OFFLINE",
        consultationFee: 600,
        timeZone: "Asia/Kolkata",
        isActive: true,
        address: "Kaloor, Kochi, Kerala",
      },
    ],
  },
  {
    id: "doc_102",
    name: "Dr. Rahul Nair",
    qualification: "MBBS, MD",
    specialization: "Consultant Dermatologist",
    department: "Dermatology",
    experience: 9,
    rating: 4.8,
    reviewCount: 96,
    hospital: "CosmoCare Medical Center",
    location: "Thiruvananthapuram, Kerala",
    image:
      "https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=300",
    about:
      "Specialist in therapeutic dermatology, pediatric skin conditions, acne management, and modern laser skincare treatments.",
    onlineFee: 400,
    offlineFee: 600,
    availableDateIndices: [0, 1, 3, 5],
    timeSlots: ["10:00 AM", "11:30 AM", "03:00 PM", "04:30 PM", "06:00 PM"],
    clinics: [
      {
        id: "dc_102_1",
        clinicId: "cl_102_1",
        name: "CosmoCare Medical Center",
        mode: "BOTH",
        consultationFee: 600,
        timeZone: "Asia/Kolkata",
        isActive: true,
        address: "Pattom, Thiruvananthapuram, Kerala",
      },
      {
        id: "dc_102_2",
        clinicId: "cl_102_2",
        name: "Skin & Aesthetic Speciality Hub",
        mode: "ONLINE",
        consultationFee: 400,
        timeZone: "Asia/Kolkata",
        isActive: true,
        address: "Virtual Clinic, Kerala",
      },
    ],
  },
  {
    id: "doc_103",
    name: "Dr. Priya Krishnan",
    qualification: "MBBS, DM",
    specialization: "Senior Consultant Neurologist",
    department: "Neurology",
    experience: 16,
    rating: 4.95,
    reviewCount: 215,
    hospital: "Amrita Center for Neurosciences",
    location: "Kozhikode, Kerala",
    image:
      "https://images.unsplash.com/photo-1594824813588-e866e41712a8?auto=format&fit=crop&q=80&w=300",
    about:
      "Renowned neurologist with deep expertise in migraines, neuropathies, vertigo assessment, and neurological disease management.",
    onlineFee: 650,
    offlineFee: 900,
    availableDateIndices: [1, 2, 3, 4],
    timeSlots: ["09:00 AM", "10:30 AM", "12:00 PM", "03:30 PM"],
    clinics: [
      {
        id: "dc_103_1",
        clinicId: "cl_103_1",
        name: "Amrita Center for Neurosciences",
        mode: "BOTH",
        consultationFee: 900,
        timeZone: "Asia/Kolkata",
        isActive: true,
        address: "Mavoor Road, Kozhikode, Kerala",
      },
      {
        id: "dc_103_2",
        clinicId: "cl_103_2",
        name: "Apex Neuro Care Clinic",
        mode: "OFFLINE",
        consultationFee: 750,
        timeZone: "Asia/Kolkata",
        isActive: true,
        address: "Palayam, Kozhikode, Kerala",
      },
    ],
  },
];


