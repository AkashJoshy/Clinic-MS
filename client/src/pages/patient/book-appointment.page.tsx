import { CalendarPlus } from "lucide-react";
import PatientPageHeader from "@/components/shared/page-header.shared";
import {
  PatientSelectionStep,
  DoctorSelectionStep,
  ClinicSelectionStep,
  ConsultationModeStep,
  DateTimeSelectionStep,
  ConsultationDetailsStep,
  AppointmentSummaryCard,
  BookingConfirmationView,
} from "@/components/shared/patient/book-appointment";
import { useBookAppointment } from "@/hooks/useBookAppointment.hook";

export const BookAppointmentPage = () => {
  const {
    primaryColor,
    patients,
    activePatient,
    selectedPatientId,
    upcomingDates,
    availableDoctors,
    isDoctorsLoading,
    isSingleDoctorView,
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
  } = useBookAppointment();

  return (
    <div className="min-h-screen bg-gray-50/60 pb-16 font-sans">
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="mb-6 rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <PatientPageHeader
            icon={CalendarPlus}
            title="Book an Appointment"
            description="Select your specialist, choose clinic & consultation mode, schedule your visit, reserve a token, and complete payment."
            isDark={false}
          />
        </div>

        {bookingConfirmation && selectedDoctor ? (
          <BookingConfirmationView
            confirmation={bookingConfirmation}
            doctor={selectedDoctor}
            onBookAnother={handleResetBooking}
            onGoToMyBookings={handleGoToMyBookings}
            primaryColor={primaryColor}
          />
        ) : (
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
            <div className="space-y-6 lg:col-span-7 xl:col-span-8">
              <DoctorSelectionStep
                doctors={availableDoctors}
                selectedDoctorId={selectedDoctorId}
                onSelectDoctor={handleDoctorSelect}
                isLoading={isDoctorsLoading}
                primaryColor={primaryColor}
                isSingleDoctorView={isSingleDoctorView}
                onClearDoctor={handleClearDoctor}
              />

              {selectedDoctor && (
                <PatientSelectionStep
                  patients={patients}
                  activePatient={activePatient}
                  selectedPatientId={selectedPatientId}
                  onSelectPatient={handlePatientSelect}
                  primaryColor={primaryColor}
                />
              )}

              {selectedDoctor && (
                <ClinicSelectionStep
                  doctor={selectedDoctor}
                  selectedClinicId={selectedDoctorClinicId}
                  onSelectClinic={handleClinicSelect}
                  primaryColor={primaryColor}
                />
              )}

              {selectedDoctorClinic && selectedClinic && (
                <ConsultationModeStep
                  doctorName={selectedDoctor?.name ?? "Doctor unavailable"}
                  doctorClinic={selectedDoctorClinic}
                  selectedClinic={selectedClinic}
                  mode={consultationMode}
                  onSelectMode={handleModeSelect}
                  primaryColor={primaryColor}
                />
              )}

              {selectedDoctor && selectedClinic && consultationMode && (
                <DateTimeSelectionStep
                  doctor={selectedDoctor}
                  upcomingDates={upcomingDates}
                  availabilityData={availabilityData}
                  isLoading={isAvailabilityByMode}
                  selectedDate={selectedDate}
                  shifts={shifts}
                  totalTokenNumber={totalTokenCount}
                  selectedTimeSlot={selectedTimeSlot}
                  onSelectDate={handleDateSelect}
                  onSelectTimeSlot={handleTimeSelect}
                  primaryColor={primaryColor}
                />
              )}

              {selectedDoctor &&
                selectedClinic &&
                consultationMode &&
                selectedDate && (
                  <ConsultationDetailsStep
                    visitReason={visitReason}
                    patientNotes={patientNotes}
                    onSelectReason={setVisitReason}
                    onChangeNotes={setPatientNotes}
                    primaryColor={primaryColor}
                  />
                )}
            </div>

            <div className="lg:col-span-5 xl:col-span-4">
              {selectedDoctor &&
              selectedClinic &&
              consultationMode &&
              selectedDate ? (
                <AppointmentSummaryCard
                  doctor={selectedDoctor}
                  selectedClinic={selectedClinic}
                  consultationMode={consultationMode}
                  selectedDate={selectedDate}
                  visitReason={visitReason}
                  upcomingDates={upcomingDates}
                  consultationFee={consultationFee}
                  totalPayableFee={totalPayableFee}
                  reservedToken={reservedToken}
                  isTokenExpired={isTokenExpired}
                  countdownSeconds={countdownSeconds}
                  isReservingToken={isReservingToken}
                  isCreatingOrder={isCreatingOrder}
                  isVerifyingPayment={isVerifyingPayment}
                  onReserveToken={handleReserveToken}
                  onProceedToPayment={handleProceedToPayment}
                  onCancelReservation={handleCancelReservation}
                  primaryColor={primaryColor}
                />
              ) : (
                <div className="sticky top-6 rounded-3xl border border-dashed border-gray-200 bg-white/60 p-6 text-center text-gray-400">
                  <div className="mx-auto flex size-12 items-center justify-center rounded-2xl bg-gray-50 text-gray-400">
                    <CalendarPlus size={24} />
                  </div>

                  <h3 className="mt-3 text-sm font-semibold text-gray-700">
                    Appointment Summary
                  </h3>

                  <p className="mt-1 text-xs text-gray-400">
                    {!selectedDoctor
                      ? "Select a doctor to begin your booking."
                      : !selectedClinic
                        ? "Choose a clinic location for this specialist."
                        : !consultationMode
                          ? "Choose an online or in-clinic consultation mode."
                          : "Select an appointment date and time slot to view fee breakdown and reserve your token."}
                  </p>
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default BookAppointmentPage;
