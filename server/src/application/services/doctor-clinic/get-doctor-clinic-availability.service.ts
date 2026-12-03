import type { IGetDoctorClinicAvailabilityService } from "../../interfaces/services/doctor-clinic/i-get-doctor-clinic-availability.service.ts";
import type { DoctorClinic } from "../../../domain/entities/doctor-clinic.entity.ts";
import type { ServiceMode } from "../../../domain/types/shared.types.ts";
import { DAY_MAP, DAYS } from "../../../domain/constants/doctor.constants.ts";
import type { DateAvailabilityItem } from "../../../domain/types/doctor-clinic.types.ts";

export class GetDoctorClinicAvailabilityService implements IGetDoctorClinicAvailabilityService {
  executeOne(
    doctorClinic: DoctorClinic,
    date: string,
    mode: ServiceMode,
  ): DateAvailabilityItem {
    const selectedDate = new Date(`${date}T00:00:00`);
    const dayOfWeek = DAYS[selectedDate.getDay()]!;

    const blackout = doctorClinic.exceptions.blackouts.find(
      (b) => date >= b.startDate && date <= b.endDate,
    );

    if (blackout) {
      return {
        date,
        dayOfWeek,
        isAvailable: false,
        shiftsCount: 0,
      };
    }

    const holiday = doctorClinic.exceptions.holidays.find(
      (h) => date >= h.startDate && date <= h.endDate,
    );

    if (holiday) {
      return {
        date,
        dayOfWeek,
        isAvailable: false,
        shiftsCount: 0,
      };
    }

    const weeklySchedule = doctorClinic.weeklySchedule.find(
      (ws) => ws.dayOfWeek === dayOfWeek,
    );

    const matchingShifts = (weeklySchedule?.shifts || []).filter((shift) => {
      if (!mode) return true;

      return shift.mode === mode || shift.mode === "BOTH";
    });

    return {
      date,
      dayOfWeek,
      isAvailable: matchingShifts.length > 0,
      shiftsCount: matchingShifts.length,
    };
  }

  executeMany(
    doctorClinic: DoctorClinic,
    mode: ServiceMode,
  ): DateAvailabilityItem[] {
    const availability: DateAvailabilityItem[] = [];
    const today = new Date();

    for (let i = 0; i < 30; i++) {
      const d = new Date(today);
      d.setDate(today.getDate() + i);
      const dateStr = d.toISOString().split("T")[0]!;

      const dayOfWeek = DAY_MAP[d.getDay()]!;

      const weeklySchedule = doctorClinic.weeklySchedule.find(
        (ws) => ws.dayOfWeek === dayOfWeek,
      );

      const blackout = doctorClinic.exceptions.blackouts.find(
        (b) => dateStr >= b.startDate && dateStr <= b.endDate,
      );

      if (blackout) {
        continue;
      }

      const holiday = doctorClinic.exceptions.holidays.find(
        (h) => dateStr >= h.startDate && dateStr <= h.endDate,
      );

      if (holiday) {
        continue;
      }

      //   // Check overrides
      //   const override = doctorClinic.exceptions.overrides.find(
      //     (o) => o.date === dateStr,
      //   );
      //   if (override) {
      //     availability.push({
      //       date: dateStr,
      //       dayOfWeek,
      //       isAvailable: true,
      //       shiftsCount: 1,
      //     });
      //     continue;
      //   }

      //   // Check weekly schedule

      const matchingShifts = (weeklySchedule?.shifts || []).filter((shift) => {
        if (!mode) return true;
        return shift.mode === mode || shift.mode === "BOTH";
      });

      availability.push({
        date: dateStr,
        dayOfWeek,
        isAvailable: matchingShifts.length > 0,
        shiftsCount: matchingShifts.length,
      });
    }

    return availability;
  }
}
