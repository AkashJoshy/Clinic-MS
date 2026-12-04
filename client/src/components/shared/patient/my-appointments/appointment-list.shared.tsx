import AppointmentCard from "./appointment-card.shared";
import AppointmentEmptyState from "./appointment-empty-state.shared";
import { AppointmentSkeletonList } from "./appointment-card-skeleton.shared";
import type { Appointment } from "@/types/appointment.types";
import { AnimatePresence, motion } from "framer-motion";

interface AppointmentListProps {
  appointments: Appointment[];
  isLoading: boolean;
  hasActiveFilters: boolean;
  onClearFilters: () => void;
}

const AppointmentList = ({
  appointments,
  isLoading,
  hasActiveFilters,
  onClearFilters,
}: AppointmentListProps) => {
  if (isLoading) {
    return (
      <div className="flex flex-col gap-4">
        {Array.from({ length: 2 }).map((_, index) => (
          <AppointmentSkeletonList key={index} />
        ))}
      </div>
    );
  }

  if (appointments.length === 0) {
    return (
      <AppointmentEmptyState
        hasActiveFilters={hasActiveFilters}
        onClearFilters={onClearFilters}
      />
    );
  }

  return (
    <div className="flex flex-col gap-4">
      {appointments.map((appointment) => (
        <motion.div
          key={appointment.id ?? appointment.appointmentNumber}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.2, ease: "easeOut" }}
        >
          <AppointmentCard appointment={appointment} index={0} />
        </motion.div>
      ))}
    </div>
  );
};

export default AppointmentList;
