import { motion } from "framer-motion";
import DoctorAppointmentCard from "./doctor-appointment-card.shared";
import { DoctorAppointmentSkeletonList } from "./doctor-appointment-card-skeleton.shared";
import DoctorAppointmentEmptyState from "./doctor-appointment-empty-state.shared";
import type { DoctorAppointmentListProps } from "@/types/doctor/appointment/appointment.types";

const DoctorAppointmentList = ({
  appointments,
  isLoading,
  isError,
  hasActiveFilters,
  isDark,
  onClearFilters,
  onRetry,
}: DoctorAppointmentListProps) => {
  if (isLoading) {
    return <DoctorAppointmentSkeletonList isDark={isDark} count={3} />;
  }

  if (isError || appointments.length === 0) {
    return (
      <DoctorAppointmentEmptyState
        hasActiveFilters={hasActiveFilters}
        isError={isError}
        isDark={isDark}
        onClearFilters={onClearFilters}
        onRetry={onRetry}
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {appointments.map((appointment, index) => (
        <motion.div
          key={appointment.id ?? appointment.appointmentNumber}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <DoctorAppointmentCard
            appointment={appointment}
            isDark={isDark}
            index={index}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default DoctorAppointmentList;
