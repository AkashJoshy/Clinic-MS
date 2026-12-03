import type { NextFunction, Request, Response } from "express";
import { ResponseStatusCode } from "../../../domain/enums/response.enum.ts";
import { RESPONSE_MESSAGE } from "../../../domain/constants/response.constant.ts";
import { NotFoundError } from "../../../domain/errors/not-found.error.ts";
import type { IGetDoctorClinicBookingOptionsUseCase } from "../../../application/interfaces/repositories/patient/doctor-clinic/i-get-doctor-clinic-booking-options.usecase.ts";
import type { IGetDoctorClinicAvailabilityUseCase } from "../../../application/interfaces/repositories/patient/doctor-clinic/i-get-doctor-clinic-availability.usecase.ts";
import type { IGetDoctorClinicAvailabilityByDateUseCase } from "../../../application/interfaces/repositories/patient/doctor-clinic/i-get-doctor-clinic-availability-by-date.usecase.ts";
import type { ServiceMode } from "../../../domain/types/shared.types.ts";

export class DoctorClinicController {
  constructor(
    private readonly _getBookingOptionsUseCase: IGetDoctorClinicBookingOptionsUseCase,
    private readonly _getAvailabilityUseCase: IGetDoctorClinicAvailabilityUseCase,
    private readonly _getAvailabilityByDateUseCase: IGetDoctorClinicAvailabilityByDateUseCase,
  ) {}

  async getBookingOptions(req: Request, res: Response, next: NextFunction) {
    try {
      let doctorClinicId = req.params.doctorClinicId;
      doctorClinicId = Array.isArray(doctorClinicId)
        ? doctorClinicId[0]
        : doctorClinicId;

      if (!doctorClinicId) {
        throw new NotFoundError("Doctor Clinic");
      }

      const data =
        await this._getBookingOptionsUseCase.execute(doctorClinicId);

      if (!data) {
        throw new NotFoundError("Doctor Clinic");
      }

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.FETCHED.replace(
          "Resource",
          "Doctor clinic booking options",
        ),
        data,
        silent: true
      });
    } catch (error) {
      return next(error);
    }
  }

  async getAvailability(req: Request, res: Response, next: NextFunction) {
    try {
      let doctorClinicId = req.params.doctorClinicId;
      doctorClinicId = Array.isArray(doctorClinicId)
        ? doctorClinicId[0]
        : doctorClinicId;

      if (!doctorClinicId) {
        throw new NotFoundError("Doctor Clinic");
      }

      const mode = req.query.mode as ServiceMode

      const data = await this._getAvailabilityUseCase.execute({
        doctorClinicId,
        mode,
      });

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.FETCHED.replace(
          "Resource",
          "Doctor clinic availability",
        ),
        data,
        silent: true
      });
    } catch (error) {
      return next(error);
    }
  }

  async getAvailabilityByDate(req: Request, res: Response, next: NextFunction) {
    try {
      let doctorClinicId = req.params.doctorClinicId;
      doctorClinicId = Array.isArray(doctorClinicId)
        ? doctorClinicId[0]
        : doctorClinicId;

      let date = req.params.date;
      date = Array.isArray(date) ? date[0] : date;

      if (!doctorClinicId) {
        throw new NotFoundError("Doctor Clinic");
      }

      if (!date) {
        throw new NotFoundError("Date");
      }

      const mode = req.query.mode as string | undefined;

      const data = await this._getAvailabilityByDateUseCase.execute({
        doctorClinicId,
        date,
        mode,
      });

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.FETCHED.replace(
          "Resource",
          "Doctor clinic date availability",
        ),
        data,
      });
    } catch (error) {
      return next(error);
    }
  }
}
