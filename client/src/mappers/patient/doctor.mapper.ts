import type {
  BookingDoctor,
  BookingDoctorClinic,
  DoctorClinicAvailabilityItem,
  UpcomingBookingDate,
} from "@/types/patient/booking.types";
import type { DoctorBasicBookingInfoResponse } from "@/types/patient/doctor/doctor.types";

export const mapApiDoctorToBookingDoctor = (
  item: DoctorBasicBookingInfoResponse,
): BookingDoctor => {
  const clinics: BookingDoctorClinic[] = (item.doctorClinicDetails ?? [])
    .filter((dc) => dc?.clinic)
    .map((dc) => ({
      id: dc.id,
      clinicId: dc.clinic!.id,
      name: dc.clinic!.name || "Clinic",
      mode: dc.mode,
      consultationFee: dc.consultationFee,
      timeZone: dc.timeZone,
      isActive: dc.isActive,
      status: dc.clinic!.status,
      address: dc.clinicAddress
        ? [dc.clinicAddress.city, dc.clinicAddress.state]
            .filter(Boolean)
            .join(", ")
        : undefined,
    }));

  const onlineClinic = clinics.find(
    (clinic) => clinic.mode === "ONLINE" || clinic.mode === "BOTH",
  );

  const offlineClinic = clinics.find(
    (clinic) => clinic.mode === "OFFLINE" || clinic.mode === "BOTH",
  );

  const onlineFee = onlineClinic?.consultationFee ?? 0;
  const offlineFee = offlineClinic?.consultationFee ?? onlineFee;

  const departmentName = item.departmentDetails?.name;

  return {
    id: item.id,
    name: item.displayName,
    qualification: item.experienceYears
      ? `${item.experienceYears}+ Yrs Experience`
      : "Verified Specialist",
    specialization: departmentName
      ? `${departmentName} Specialist`
      : "General Specialist",
    department: departmentName || "General Medicine",
    experience: item.experienceYears,
    rating: item.averageRating,
    reviewCount: item.totalReviews,
    hospital: clinics[0]?.name || "Clinic",
    location: item.address?.city
      ? [item.address.city, item.address.state].filter(Boolean).join(", ")
      : "Location unavailable",
    image: item.profilePictureUrl,
    about:
      item.bio ||
      `Medical practitioner specializing in ${departmentName || "general medicine"}.`,
    onlineFee,
    offlineFee,
    availableDateIndices: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
    timeSlots: ["09:30 AM", "11:00 AM", "02:30 PM", "04:00 PM", "05:30 PM"],
    clinics,
  };
};

export const mapAvailabilityToUpcomingDates = (
  availability: DoctorClinicAvailabilityItem[],
): UpcomingBookingDate[] => {
  const today = new Date();

  const todayStr = [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");

  const tomorrow = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate() + 1,
  );

  const tomorrowStr = [
    tomorrow.getFullYear(),
    String(tomorrow.getMonth() + 1).padStart(2, "0"),
    String(tomorrow.getDate()).padStart(2, "0"),
  ].join("-");

  return availability.map((item) => {
    const [year, month, day] = item.date.split("-").map(Number);

    const date = new Date(year, month - 1, day);

    return {
      dateStr: item.date,
      dayName: date.toLocaleDateString("en-US", {
        weekday: "short",
      }),
      dayNumber: date.getDate(),
      monthName: date.toLocaleDateString("en-US", {
        month: "short",
      }),
      formattedFull: date.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
        year: "numeric",
      }),
      isToday: item.date === todayStr,
      isTomorrow: item.date === tomorrowStr,
      isAvailable: item.isAvailable,
      shiftsCount: item.shiftsCount,
    };
  });
};
