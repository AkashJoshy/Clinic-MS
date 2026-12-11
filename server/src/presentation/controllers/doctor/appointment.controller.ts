import type { NextFunction, Request, Response } from "express";
import { ResponseStatusCode } from "../../../domain/enums/response.enum.ts";
import { RESPONSE_MESSAGE } from "../../../domain/constants/response.constant.ts";
import type { IGetDoctorAppointmentsUseCase } from "../../../application/interfaces/repositories/doctor/appointment/i-get-doctor-appointments.usecase.ts";
import type { IGetDoctorAppointmentUseCase } from "../../../application/interfaces/repositories/doctor/appointment/i-get-doctor-appointment.usecase.ts";
import type { IConfirmDoctorAppointmentUseCase } from "../../../application/interfaces/repositories/doctor/appointment/i-confirm-doctor-appointment.usecase.ts";
import type { IRejectDoctorAppointmentUseCase } from "../../../application/interfaces/repositories/doctor/appointment/i-reject-doctor-appointment.usecase.ts";
import type { ICancelDoctorAppointmentUseCase } from "../../../application/interfaces/repositories/doctor/appointment/i-cancel-doctor-appointment.usecase.ts";
import type { DoctorAppointmentFilterStatus } from "../../../application/dto/appointment.dto.ts";
import type { SafeUser } from "../../../application/dto/auth.dto.ts";
import { ForbiddenError } from "../../../domain/errors/forbidden.error.ts";
import { NotFoundError } from "../../../domain/errors/not-found.error.ts";

export class DoctorAppointmentController {
  constructor(
    private readonly _getDoctorAppointmentsUseCase: IGetDoctorAppointmentsUseCase,
    private readonly _getDoctorAppointmentByIdUseCase: IGetDoctorAppointmentUseCase,
    private readonly _confirmDoctorAppointmentUseCase: IConfirmDoctorAppointmentUseCase,
    private readonly _rejectDoctorAppointmentUseCase: IRejectDoctorAppointmentUseCase,
    private readonly _cancelDoctorAppointmentUseCase: ICancelDoctorAppointmentUseCase,
  ) {}

  private extractDoctorAndAppointmentId(req: Request): {
    userId: string;
    appointmentId: string;
  } {
    const user = req.user as SafeUser | undefined;
    if (!user?.id || user.role !== "DOCTOR") {
      throw new ForbiddenError("Only doctors can perform this action");
    }

    const rawId = req.params.appointmentId;
    const appointmentId = Array.isArray(rawId) ? rawId[0] : rawId;
    if (!appointmentId) {
      throw new NotFoundError("Appointment");
    }

    return { userId: user.id, appointmentId };
  }

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as SafeUser;
      const rawId = req.params.appointmentId;
      const appointmentId = Array.isArray(rawId) ? rawId[0] : rawId;

      if (!appointmentId) {
        throw new NotFoundError("Appointment");
      }

      const data = await this._getDoctorAppointmentByIdUseCase.execute(
        user.id!,
        appointmentId,
      );

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.FETCHED.replace("Resource", "Appointment"),
        data,
      });
    } catch (error) {
      return next(error);
    }
  }

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as SafeUser;
      const page = req.query.page
        ? parseInt(req.query.page as string, 10)
        : 1;
      const limit = req.query.limit
        ? parseInt(req.query.limit as string, 10)
        : 6;
      const search = req.query.search
        ? (req.query.search as string)
        : undefined;
      const status = req.query.status
        ? (req.query.status as DoctorAppointmentFilterStatus)
        : undefined;

      const data = await this._getDoctorAppointmentsUseCase.execute({
        userId: user.id!,
        page,
        limit,
        search,
        status,
      });

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.FETCHED.replace("Resource", "Appointments"),
        data,
      });
    } catch (error) {
      return next(error);
    }
  }

  async confirm(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, appointmentId } = this.extractDoctorAndAppointmentId(req);

      const data = await this._confirmDoctorAppointmentUseCase.execute(
        userId,
        appointmentId,
      );

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: "Appointment confirmed successfully",
        data,
      });
    } catch (error) {
      return next(error);
    }
  }

  async reject(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, appointmentId } = this.extractDoctorAndAppointmentId(req);
      const reason =
        typeof req.body?.reason === "string" ? req.body.reason : undefined;

      const data = await this._rejectDoctorAppointmentUseCase.execute(
        userId,
        appointmentId,
        reason,
      );

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: "Appointment rejected successfully",
        data,
      });
    } catch (error) {
      return next(error);
    }
  }

  async cancel(req: Request, res: Response, next: NextFunction) {
    try {
      const { userId, appointmentId } = this.extractDoctorAndAppointmentId(req);
      const reason =
        typeof req.body?.reason === "string" ? req.body.reason : undefined;

      const data = await this._cancelDoctorAppointmentUseCase.execute(
        userId,
        appointmentId,
        reason,
      );

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: "Appointment cancelled successfully",
        data,
      });
    } catch (error) {
      return next(error);
    }
  }
}
