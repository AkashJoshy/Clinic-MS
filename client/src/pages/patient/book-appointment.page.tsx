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
    <main className="min-h-screen bg-gray-50/60 pb-10 font-sans sm:pb-14 lg:pb-16">
      <div className="mx-auto w-full max-w-7xl px-3 py-4 sm:px-5 sm:py-6 lg:px-8">
        {/* Page Header */}
        <header className="mb-5 rounded-xl border border-gray-200 bg-white p-4 shadow-sm sm:mb-6 sm:rounded-2xl sm:p-5 lg:p-6">
          <PatientPageHeader
            icon={CalendarPlus}
            title="Book an Appointment"
            description="Select your specialist, choose clinic & consultation mode, schedule your visit, reserve a token, and complete payment."
            isDark={false}
          />
        </header>

        {/* Booking Content */}
        {bookingConfirmation && selectedDoctor ? (
          <BookingConfirmationView
            confirmation={bookingConfirmation}
            doctor={selectedDoctor}
            onBookAnother={handleResetBooking}
            onGoToMyBookings={handleGoToMyBookings}
            primaryColor={primaryColor}
          />
        ) : (
          <div className="grid grid-cols-1 items-start gap-5 sm:gap-6 lg:grid-cols-12 lg:gap-7 xl:gap-8">
            {/* Left: Booking Steps */}
            <section className="min-w-0 space-y-5 sm:space-y-6 lg:col-span-7 xl:col-span-8">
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
            </section>

            {/* Right: Appointment Summary */}
            <aside className="min-w-0 lg:col-span-5 xl:col-span-4">
              <div className="lg:sticky lg:top-6">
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
                  <div className="rounded-2xl border border-dashed border-gray-200 bg-white/70 p-5 text-center sm:rounded-3xl sm:p-6 lg:p-7">
                    <div className="mx-auto flex size-11 items-center justify-center rounded-xl bg-gray-50 text-gray-400 sm:size-12 sm:rounded-2xl">
                      <CalendarPlus size={22} className="sm:size-6" />
                    </div>

                    <h3 className="mt-3 text-sm font-semibold text-gray-700">
                      Appointment Summary
                    </h3>

                    <p className="mx-auto mt-1 max-w-xs text-xs leading-relaxed text-gray-400 sm:text-sm">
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
            </aside>
          </div>
        )}
      </div>
    </main>
  );
};

export default BookAppointmentPage;
