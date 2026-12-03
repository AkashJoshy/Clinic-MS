import { useState, useEffect, useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useQuery } from "@tanstack/react-query";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store";
import { useMutate } from "@/hooks/use-mutate.hook";
import {
  fetchDoctors,
  fetchDoctorById,
  reserveAppointmentToken,
  createAppointmentPaymentOrder,
  verifyAppointmentPayment,
  fetchDoctorClinicBookingOptions,
  fetchDoctorClinicAvailability,
  fetchDoctorClinicAvailabilityByDate,
} from "@/services/patient.service";
import { openRazorpayCheckout } from "@/services/shared.service";
import {
  mapApiDoctorToBookingDoctor,
  mapAvailabilityToUpcomingDates,
} from "@/mappers/patient/doctor.mapper";
import type {
  AppointmentConfirmationData,
  ReservedTokenData,
} from "@/types/patient";
import {
  COMMON_VISIT_REASONS,
  FALLBACK_DOCTORS,
  type BookingDoctor,
  type BookingDoctorClinic,
  type BookingDoctorClinicOptions,
  type DoctorClinicAvailabilityItem,
} from "@/types/booking.types";
import type { Shift } from "@/types/doctor-clinic";
import type { ServiceMode } from "@/types/common";

export const useBookAppointment = () => {
  const navigate = useNavigate();
  const { doctorId } = useParams<{ doctorId?: string }>();
  const { primaryColor } = useAuthStore((state) => state.platform);
  const activePatient = useAuthStore((state) => state.activePatient);
  const patients = useAuthStore((state) => state.patients);

  const [selectedPatientId, setSelectedPatientId] = useState<string | null>(
    activePatient?.patient?.id ?? null,
  );

  const [selectedDoctorId, setSelectedDoctorId] = useState<string | null>(
    doctorId || null,
  );

  const [selectedDoctorClinicId, setSelectedDoctorClinicId] = useState<
    string | null
  >(null);
  const [selectedDoctorClinic, setSelectedDoctorClinic] = useState<
    BookingDoctorClinicOptions[] | null
  >(null);
  const [shifts, setShifts] = useState<Shift[]>([]);

  const [consultationMode, setConsultationMode] = useState<ServiceMode | null>(
    null,
  );

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string | null>(null);
  const [availabilityData, setAvailabilityData] = useState<
    DoctorClinicAvailabilityItem[]
  >([]);

  const [totalTokenCount, setTotalTokenCount] = useState<string>("");
  const [visitReason, setVisitReason] = useState<string>(
    COMMON_VISIT_REASONS[0],
  );
  const [patientNotes, setPatientNotes] = useState<string>("");

  const [reservedToken, setReservedToken] = useState<ReservedTokenData | null>(
    null,
  );
  const [countdownSeconds, setCountdownSeconds] = useState<number>(0);
  const [isTokenExpired, setIsTokenExpired] = useState<boolean>(false);
  const [bookingConfirmation, setBookingConfirmation] =
    useState<AppointmentConfirmationData | null>(null);

  const { data: singleDoctor, isLoading: isSingleDoctorLoading } = useQuery({
    queryKey: ["patient-doctor", doctorId],
    queryFn: async () => {
      try {
        const res = await fetchDoctorById(doctorId!);

        if (res?.data) {
          setTimeout(() => {
            document
              .getElementById("all-available-patients")
              ?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
          }, 100);

          return mapApiDoctorToBookingDoctor(res.data);
        }
      } catch {
        toast.error(
          "This doctor is unavailable. Please explore other available doctors.",
        );
      }

      return null;
    },
    enabled: Boolean(doctorId),
  });

  const { data: previewDoctors = [], isLoading: isPreviewLoading } = useQuery({
    queryKey: ["patient-doctors-preview"],
    queryFn: async () => {
      try {
        const res = await fetchDoctors({ limit: 5 });
        const list = res?.data?.data || res?.data || [];

        if (Array.isArray(list) && list.length > 0) {
          return list.map(mapApiDoctorToBookingDoctor);
        }
      } catch {
        return FALLBACK_DOCTORS;
      }

      return FALLBACK_DOCTORS;
    },
    enabled: !doctorId,
  });

  const isDoctorsLoading = doctorId ? isSingleDoctorLoading : isPreviewLoading;

  const availableDoctors: BookingDoctor[] = useMemo(() => {
    if (doctorId && singleDoctor) {
      return [singleDoctor];
    }

    return previewDoctors;
  }, [doctorId, singleDoctor, previewDoctors]);

  //
  const selectedDoctor: BookingDoctor | null = useMemo(() => {
    if (!selectedDoctorId) return null;

    return (
      availableDoctors.find((doctor) => doctor.id === selectedDoctorId) || null
    );
  }, [selectedDoctorId, availableDoctors]);

  //
  const selectedPatient = useMemo(() => {
    if (selectedPatientId) {
      const found = patients.find((p) => p.patient?.id === selectedPatientId);
      if (found) return found;
    }
    return activePatient;
  }, [patients, selectedPatientId, activePatient]);

  const selectedClinic: BookingDoctorClinic | null = useMemo(() => {
    if (!selectedDoctor || !selectedDoctorClinicId) return null;

    return (
      selectedDoctor.clinics.find(
        (clinic) => clinic.id === selectedDoctorClinicId,
      ) || null
    );
  }, [selectedDoctor, selectedDoctorClinicId]);

  const consultationFee = useMemo(() => {
    if (!selectedDoctor || !consultationMode) return 0;

    if (selectedClinic) {
      if (consultationMode === "ONLINE") {
        return selectedClinic.mode === "ONLINE"
          ? selectedClinic.consultationFee
          : selectedClinic.mode === "BOTH"
            ? selectedClinic.consultationFee
            : selectedDoctor.onlineFee;
      }

      return selectedClinic.consultationFee;
    }

    return consultationMode === "ONLINE"
      ? selectedDoctor.onlineFee
      : selectedDoctor.offlineFee;
  }, [selectedDoctor, selectedClinic, consultationMode]);

  const totalPayableFee = consultationFee;

  const resetReservation = () => {
    setReservedToken(null);
    setIsTokenExpired(false);
  };

  const resetSchedule = () => {
    setSelectedDate(null);
    setSelectedTimeSlot(null);
    setAvailabilityData([]);
    resetReservation();
  };

  const resetFromClinic = () => {
    setSelectedDoctorClinicId(null);
    setSelectedDoctorClinic(null);
    setConsultationMode(null);
    resetSchedule();
  };

  const { mutate: fetchBookingOptions, isPending: isBookingOptions } =
    useMutate(fetchDoctorClinicBookingOptions, {
      onSuccess(data) {
        const options = data?.data;

        if (options) {
          setSelectedDoctorClinic(options);
          
          setTimeout(() => {
            document
              .getElementById("all-available-clinic-options")
              ?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
          }, 100);
        }
      },
    });

  const { mutate: fetchAvailabilityByMode, isPending: isAvailabilityByMode } =
    useMutate(fetchDoctorClinicAvailability, {
      onSuccess(data) {
        const response = data?.data;

        if (response?.availability) {
          setAvailabilityData(response.availability);

           setTimeout(() => {
            document
              .getElementById("all-clinic-slots")
              ?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
          }, 100);
        } else {
          setAvailabilityData([]);
        }
      },
    });

  const { mutate: fetchAvailabilityByDate, isPending: isAvailabilityByDate } =
    useMutate(fetchDoctorClinicAvailabilityByDate, {
      onSuccess(data) {
        const response = data?.data;

        if (response?.shifts) {
          setShifts(response.shifts);
          if (response.slotRules)
            setTotalTokenCount(response.slotRules.maxTokensPerDay);

            setTimeout(() => {
            document
              .getElementById("appointment-consulation-details")
              ?.scrollIntoView({
                behavior: "smooth",
                block: "start",
              });
          }, 100);
        } else {
          setShifts([]);
        }
      },
    });

  const { mutate: executeReserveToken, isPending: isReservingToken } =
    useMutate(reserveAppointmentToken, {
      onSuccess(res) {

        if (res?.data) {
          setReservedToken(res.data);
          setIsTokenExpired(false);

          setCountdownSeconds(res?.data.expirySeconds || 300);
        }
      },
    });

  // Mutation 3: Verify payment
  const { mutate: executeVerifyPayment, isPending: isVerifyingPayment } =
    useMutate(verifyAppointmentPayment, {
      onSuccess(res) {
        const selectedDateObj = upcomingDates.find(
          (date) => date.dateStr === selectedDate,
        );

        setBookingConfirmation({
          appointmentId:
            res?.data?.appointmentId ||
            `APT-${Date.now().toString(36).toUpperCase()}`,
          tokenNumber: reservedToken?.tokenNumber || "TK-001",
          doctorName: selectedDoctor?.name || "Doctor",
          specialization: selectedDoctor?.specialization || "Specialist",
          clinicName:
            selectedClinic?.name || selectedDoctor?.hospital || "Clinic",
          date: selectedDateObj?.formattedFull || selectedDate || "",
          mode: consultationMode || "ONLINE",
          fee: totalPayableFee,
          paymentId: res?.data?.paymentId || `pay_${Date.now()}`,
          status: "CONFIRMED",
          bookingTime: new Date().toLocaleTimeString("en-US", {
            hour: "2-digit",
            minute: "2-digit",
          }),
        });

        toast.success("Appointment successfully booked and confirmed!");
      },
    });

  const { mutate: executeCreateOrder, isPending: isCreatingOrder } = useMutate(
    createAppointmentPaymentOrder,
    {
      onSuccess(res) {
        console.log(`Response: `);
        console.log(res);

        console.log(res?.data);
        
        if (res?.data && reservedToken && selectedDoctor) {
          const orderData = res.data;

          openRazorpayCheckout({
            order: {
              orderId: orderData.orderId,
              amount: orderData.amount,
              currency: orderData.currency || "INR",
            },
            description: `Appointment with ${selectedDoctor.name} at ${
              selectedClinic?.name || selectedDoctor.hospital
            } (${consultationMode})`,
            onSuccess: (paymentResponse) => {
              executeVerifyPayment({
                tokenNumber: reservedToken.tokenNumber,
                doctorId: selectedDoctor.id,
                doctorClinicId: selectedClinic?.id,
                patientId:
                  selectedPatient?.patient?.id! || activePatient?.patient?.id!,
                date: selectedDate || undefined,
                mode: consultationMode || undefined,
                reason: visitReason,
                notes: patientNotes,
                orderDetails: paymentResponse,
                status: "SUCCESS",
              });
            },
            onFailure: (err: any) => {
              toast.error(
                err?.description ||
                  "Payment failed or cancelled. Please try again.",
              );
            },
            onDismiss: () => {
              toast(
                "Payment window closed. Token remains reserved until timer ends.",
                { icon: "ℹ️" },
              );
            },
          });
        }
      },
    },
  );

  useEffect(() => {
    if (!selectedPatientId && activePatient?.patient?.id) {
      setSelectedPatientId(activePatient.patient.id);
    }
  }, [activePatient, selectedPatientId]);

  useEffect(() => {
    if (doctorId && singleDoctor?.id) {
      setSelectedDoctorId(singleDoctor.id);
    }
  }, [doctorId, singleDoctor]);

  useEffect(() => {
    if (!reservedToken || isTokenExpired || bookingConfirmation) return;

    const interval = setInterval(() => {
      const now = Date.now();
      const expiresAt = new Date(reservedToken.expiresAt).getTime();
      const diffInSeconds = Math.max(0, Math.floor((expiresAt - now) / 1000));

      setCountdownSeconds(diffInSeconds);

      if (diffInSeconds <= 0) {
        setIsTokenExpired(true);
        clearInterval(interval);
        toast.error("Token reservation expired. Please reserve again.");
      }
    }, 1000);

    return () => clearInterval(interval);
  }, [reservedToken, isTokenExpired, bookingConfirmation]);

  const handlePatientSelect = (patientId: string) => {
    if (patientId === selectedPatientId) return;

    setSelectedPatientId(patientId);
    resetReservation();
  };

  const handleDoctorSelect = (docId: string) => {
    if (docId === selectedDoctorId) return;

    setSelectedDoctorId(docId);
    resetFromClinic();
  };

  const handleClearDoctor = () => {
    navigate("/patient/book-appointment");

    setSelectedDoctorId(null);
    resetFromClinic();
  };

  const handleClinicSelect = (doctorClinicId: string) => {
    if (doctorClinicId === selectedDoctorClinicId) return;

    setSelectedDoctorClinicId(doctorClinicId);
    setConsultationMode(null);
    resetSchedule();

    fetchBookingOptions(doctorClinicId);
  };

  const handleModeSelect = (mode: ServiceMode) => {
    if (!selectedDoctorClinicId || mode === consultationMode) return;

    setConsultationMode(mode);
    resetSchedule();

    fetchAvailabilityByMode({
      doctorClinicId: selectedDoctorClinicId,
      mode,
    });
  };

  const handleDateSelect = (dateStr: string) => {
    const selectedAvailability = availabilityData.find(
      (item) => item.date === dateStr,
    );

    if (!selectedAvailability?.isAvailable) return;

    setSelectedDate(dateStr);

    if (selectedDoctor && selectedDoctor.timeSlots.length > 0) {
      setSelectedTimeSlot(selectedDoctor.timeSlots[0]);
    }

    if (selectedDoctorClinicId && consultationMode)
      fetchAvailabilityByDate({
        doctorClinicId: selectedDoctorClinicId,
        date: dateStr,
        mode: consultationMode,
      });

    resetReservation();
  };

  const handleTimeSelect = (slot: string) => {
    setSelectedTimeSlot(slot);
    resetReservation();
  };

  const handleReserveToken = () => {
    if (
      !selectedDoctor?.id ||
      !selectedClinic?.id ||
      !consultationMode ||
      !selectedDate ||
      !selectedTimeSlot
    ) {
      toast.error("Please complete all appointment selections.");
      return;
    }

    executeReserveToken({
      doctorId: selectedDoctor.id,
      doctorClinicId: selectedClinic.id,
      date: selectedDate,
      patientId: selectedPatient?.patient?.id || activePatient?.patient.id!,
      mode: consultationMode,
      reason: visitReason,
      notes: patientNotes,
    });
  };

  const handleProceedToPayment = () => {
    if (!reservedToken || isTokenExpired || !selectedDoctor) {
      toast.error(
        "Please reserve an active token before proceeding to payment.",
      );
      return;
    }

    executeCreateOrder({
      tokenNumber: reservedToken.tokenNumber,
      doctorId: selectedDoctor.id,
      doctorClinicId: selectedClinic?.id,
      patientId: selectedPatient?.patient?.id! || activePatient?.patient?.id!,
      date: selectedDate || undefined,
      mode: consultationMode || undefined,
      reason: visitReason,
      notes: patientNotes,
      amount: totalPayableFee,
      currency: "INR",
    });
  };

  const handleCancelReservation = () => {
    resetReservation();
  };

  const handleResetBooking = () => {
    resetReservation();
    setBookingConfirmation(null);
    setPatientNotes("");
    setAvailabilityData([]);
    setSelectedPatientId(activePatient?.patient?.id ?? null);

    if (!doctorId) {
      setSelectedDoctorId(null);
      setSelectedDoctorClinicId(null);
      setSelectedDoctorClinic(null);
      setConsultationMode(null);
      setSelectedDate(null);
      setSelectedTimeSlot(null);
    }
  };

  const upcomingDates = useMemo(
    () => mapAvailabilityToUpcomingDates(availabilityData),
    [availabilityData],
  );

  const handleGoToMyBookings = () => navigate("/patient/my-appointments");

  return {
    primaryColor,
    patients,
    activePatient,
    selectedPatientId,
    selectedPatient,
    upcomingDates,
    availableDoctors,
    isDoctorsLoading,
    isSingleDoctorView: Boolean(doctorId && singleDoctor),
    selectedDoctorId,
    selectedDoctor,
    selectedDoctorClinicId,
    selectedDoctorClinic,
    selectedClinic,
    consultationMode,
    selectedDate,
    selectedTimeSlot,
    availabilityData,
    visitReason,
    patientNotes,
    setVisitReason,
    setPatientNotes,
    consultationFee,
    totalPayableFee,
    reservedToken,
    countdownSeconds,
    isTokenExpired,
    bookingConfirmation,
    isBookingOptions,
    isAvailabilityByMode,
    isReservingToken,
    isCreatingOrder,
    isVerifyingPayment,
    handlePatientSelect,
    handleDoctorSelect,
    handleClearDoctor,
    handleClinicSelect,
    handleModeSelect,
    handleDateSelect,
    handleTimeSelect,
    handleReserveToken,
    handleProceedToPayment,
    handleCancelReservation,
    handleResetBooking,
    handleGoToMyBookings,
    shifts,
    totalTokenCount,
  };
};

