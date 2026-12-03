import { DAY_MAP } from "../../../../domain/constants/doctor.constants.ts";
import { DoctorClinicToken } from "../../../../domain/entities/doctor-clinic-token.entity.ts";
import { BadRequestError } from "../../../../domain/errors/bad-request.error.ts";
import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import type { IClinicRepository } from "../../../../domain/repositories/i-clinic.repository.ts";
import type { IDoctorClinicTokenRepository } from "../../../../domain/repositories/i-doctor-clinic-token.repository.ts";
import type { IDoctorClinicRepository } from "../../../../domain/repositories/i-doctor-clinic.repository.ts";
import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import type { ServiceMode } from "../../../../domain/types/shared.types.ts";
import type {
  DoctorClinicDateAvailabilityResponseDto,
  GetDoctorClinicAvailabilityByDateDto,
} from "../../../dto/doctor-clinic.dto.ts";
import type { IGetDoctorClinicAvailabilityByDateUseCase } from "../../../interfaces/repositories/patient/doctor-clinic/i-get-doctor-clinic-availability-by-date.usecase.ts";

export class GetDoctorClinicAvailabilityByDateUseCase implements IGetDoctorClinicAvailabilityByDateUseCase {
  constructor(
    private readonly _doctorRepository: IDoctorRepository,
    private readonly _clinicRepository: IClinicRepository,
    private readonly _doctorClinicRepository: IDoctorClinicRepository,
    private readonly _doctorClinicTokenRepository: IDoctorClinicTokenRepository,
  ) {}

  async execute(
    data: GetDoctorClinicAvailabilityByDateDto,
  ): Promise<DoctorClinicDateAvailabilityResponseDto | null> {
    const { doctorClinicId, date, mode } = data;

    if (!doctorClinicId) {
      throw new NotFoundError("Doctor Clinic");
    }

    const doctorClinic =
      await this._doctorClinicRepository.findById(doctorClinicId);

    if (
      !doctorClinic ||
      !doctorClinic.id ||
      !doctorClinic.clinicId ||
      !doctorClinic.doctorId
    ) {
      throw new NotFoundError("Doctor Clinic");
    }

    const doctor = await this._doctorRepository.findById(doctorClinic.doctorId);

    if (!doctor || !doctor.id) {
      throw new NotFoundError("Doctor");
    }

    const clinic = await this._clinicRepository.findById(doctorClinic.clinicId);

    if (!clinic || !clinic.id) {
      throw new NotFoundError("Clinic");
    }

    const targetDate = new Date(date);
    const dayOfWeek = DAY_MAP[targetDate.getDay()] || "MONDAY";

    const blackout = doctorClinic.exceptions.blackouts.find(
      (b) => date >= b.startDate && date <= b.endDate,
    );

    if (blackout) {
      return {
        doctorClinicId: doctorClinic.id,
        date,
        dayOfWeek,
        isAvailable: false,
        reason: blackout.reason || "Doctor unavailable",
        shifts: [],
        breaks: doctorClinic.exceptions.breaks,
        slotRules: doctorClinic.slotRules,
      };
    }

    // Check holiday
    const holiday = doctorClinic.exceptions.holidays.find(
      (h) => date >= h.startDate && date <= h.endDate,
    );
    if (holiday) {
      return {
        doctorClinicId: doctorClinic.id,
        date,
        dayOfWeek,
        isAvailable: false,
        reason: holiday.reason || "Holiday",
        shifts: [],
        breaks: doctorClinic.exceptions.breaks,
        slotRules: doctorClinic.slotRules,
      };
    }

    // Check override
    const override = doctorClinic.exceptions.overrides.find(
      (o) => o.date === date,
    );

    if (override) {
      return {
        doctorClinicId: doctorClinic.id,
        date,
        dayOfWeek,
        isAvailable: true,
        shifts: [
          {
            startTime: override.startTime,
            endTime: override.endTime,
            mode: (mode as ServiceMode) || doctorClinic.mode,
          },
        ],
        breaks: doctorClinic.exceptions.breaks,
        slotRules: doctorClinic.slotRules,
      };
    }

    // Check weekly schedule
    const scheduleDay = doctorClinic.weeklySchedule.find(
      (ws) => ws.dayOfWeek === dayOfWeek,
    );

    const matchingShifts = (scheduleDay?.shifts || []).filter((shift) => {
      if (!mode) return true;
      return shift.mode === mode || shift.mode === "BOTH";
    });

    const tokenDetails = {
      totalTokens: doctorClinic.slotRules.maxTokensPerDay,
      currentTokenNumber: 1
    };

    const doctorClinicTokenDocument =
      await this._doctorClinicTokenRepository.findByDoctorClinicAndDate(doctorClinicId, date)

    if (doctorClinicTokenDocument) {
      if (!doctorClinicTokenDocument.hasAvailableTokens()) {
        throw new BadRequestError(
          `No tokens available for ${doctor.displayName} on the selected date.`,
        );
      }

      tokenDetails.totalTokens = doctorClinicTokenDocument.maxTokenNumber
      tokenDetails.currentTokenNumber = doctorClinicTokenDocument.getNextTokenNumber() ?? 1
    }


    return {
      doctorClinicId: doctorClinic.id,
      date,
      dayOfWeek,
      isAvailable: matchingShifts.length > 0,
      shifts: matchingShifts.map((s) => ({
        startTime: s.startTime,
        endTime: s.endTime,
        mode: s.mode,
      })),
      breaks: doctorClinic.exceptions.breaks,
      slotRules: doctorClinic.slotRules,
      tokenDetails,
    };
  }
}
