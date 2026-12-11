import { DoctorClinicTokenSlot } from "../../../../domain/entities/doctor-clinic-token-slot.entity.ts";
import { DoctorClinicToken } from "../../../../domain/entities/doctor-clinic-token.entity.ts";
import { BadRequestError } from "../../../../domain/errors/bad-request.error.ts";
import { DatabaseError } from "../../../../domain/errors/database.error.ts";
import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import type { IClinicRepository } from "../../../../domain/repositories/i-clinic.repository.ts";
import type { IDoctorClinicTokenSlotRepository } from "../../../../domain/repositories/i-doctor-clinic-token-slot.repository.ts";
import type { IDoctorClinicTokenRepository } from "../../../../domain/repositories/i-doctor-clinic-token.repository.ts";
import type { IDoctorClinicRepository } from "../../../../domain/repositories/i-doctor-clinic.repository.ts";
import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import type { IPatientRepository } from "../../../../domain/repositories/i-patient.repository.ts";
import type {
  HoldAppointmentDto,
  HoldAppointmentResponseDto,
} from "../../../dto/appointment.dto.ts";
import type { IHoldAppointmentUseCase } from "../../../interfaces/repositories/patient/appointment/i-hold-appointment.usecase.ts";

export class HoldAppointmentUseCase implements IHoldAppointmentUseCase {
  constructor(
    private readonly _patientRepository: IPatientRepository,
    private readonly _doctorRepository: IDoctorRepository,
    private readonly _clinicRepository: IClinicRepository,
    private readonly _doctorClinicRepository: IDoctorClinicRepository,
    private readonly _doctorClinicTokenRepository: IDoctorClinicTokenRepository,
    private readonly _doctorClinicTokenSlotRepository: IDoctorClinicTokenSlotRepository,
  ) {}

  async execute(
    data: HoldAppointmentDto,
  ): Promise<HoldAppointmentResponseDto | null> {
    const { doctorClinicId, doctorId, patientId, date, mode, notes, reason } =
      data;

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

    const doctor = await this._doctorRepository.findById(doctorId);

    if (!doctor || !doctor.id) {
      throw new NotFoundError("Doctor");
    }

    const clinic = await this._clinicRepository.findById(doctorClinic.clinicId);

    if (!clinic || !clinic.id) {
      throw new NotFoundError("Clinic");
    }

    const patient = await this._patientRepository.findById(patientId);

    if (!patient) {
      throw new NotFoundError("Patient");
    }

    console.log("Name: ", patient.displayName);

    const doctorClinicToken =
      await this._doctorClinicTokenRepository.findOrCreate(
        DoctorClinicToken.create({
          id: null,
          clinicId: doctorClinic.clinicId,
          doctorClinicId,
          doctorId,
          date,
          maxTokenNumber: doctorClinic.slotRules.maxTokensPerDay,
        }),
      );

    if (!doctorClinicToken || !doctorClinicToken.id) {
      throw new NotFoundError("Appointment tokens");
    }

    if (!doctorClinicToken.hasAvailableTokens()) {
      throw new BadRequestError(
        `No tokens available for ${doctor.displayName} on the selected date.`,
      );
    }

    // const isSlotLimitPerPatient = await this._doctorClinicTokenSlotRepository.isPatientLimit(patientId)

    // if (!isSlotLimitPerPatient) {
    //   throw new BadRequestError("Patient Cant book more than twice")
    // }

    const tokenSlot = DoctorClinicTokenSlot.create({
      appointmentId: null,
      doctorClinicTokenId: doctorClinicToken.id,
      id: null,
      tokenNumber: doctorClinicToken.getNextTokenNumber()!,
      patientId,
      paymentId: null,
      heldUntil: new Date(Date.now() + 5 * 60 * 1000),
      status: "HELD",
    });

    const reserveToken = await this._doctorClinicTokenSlotRepository.holdSlot(
      tokenSlot.doctorClinicTokenId,
      tokenSlot.tokenNumber,
      tokenSlot.patientId!,
      tokenSlot.heldUntil!,
    );

    if (!reserveToken) {
      throw new BadRequestError(
        "Reserved token got changed, please check another token for the day",
      );
    }

    const isTokenIncremented = await this._doctorClinicTokenRepository.incrementTokenNumber(doctorClinicToken.id)

    if (!isTokenIncremented) {
      throw new DatabaseError()
    }

    const expiresAt = reserveToken.heldUntil!;
    const expirySeconds = Math.max(
      0,
      Math.ceil((expiresAt.getTime() - Date.now()) / 1000),
    );

    return {
      tokenNumber: reserveToken.tokenNumber,
      date,
      patientId,
      doctorClinicId,
      patientName: patient.displayName,
      expiresAt: reserveToken.heldUntil!,
      expirySeconds: expirySeconds,
      fee: doctorClinic.consultationFee,
    }

  }
}
