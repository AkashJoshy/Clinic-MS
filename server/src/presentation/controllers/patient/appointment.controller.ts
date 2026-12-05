import type { NextFunction, Request, Response } from "express";
import { ResponseStatusCode } from "../../../domain/enums/response.enum.ts";
import { RESPONSE_MESSAGE } from "../../../domain/constants/response.constant.ts";
import type { IHoldAppointmentUseCase } from "../../../application/interfaces/repositories/patient/appointment/i-hold-appointment.usecase.ts";
import type { ICreateAppointmentUseCase } from "../../../application/interfaces/repositories/patient/appointment/i-create-appointment.usecase.ts";
import type { ICreateAppointmentOrderUseCase } from "../../../application/interfaces/repositories/patient/appointment/i-create-appointment-order.usecase.ts";
import type { IVerifyAppointmentPaymentUseCase } from "../../../application/interfaces/repositories/patient/appointment/i-verify-appointment-payment.usecase.ts";
import type { IGetPatientAppointmentsUseCase } from "../../../application/interfaces/repositories/patient/appointment/i-get-patient-appointments.usecase.ts";
import type { IGetPatientAppointmentUseCase } from "../../../application/interfaces/repositories/patient/appointment/i-get-patient-appointment.usecase.ts";
import type { PatientAppointmentFilterStatus } from "../../../application/dto/appointment.dto.ts";
import type { SafeUser } from "../../../application/dto/auth.dto.ts";
import { NotFoundError } from "../../../domain/errors/not-found.error.ts";

export class AppointmentController {
  constructor(
    private readonly _holdAppointmentUseCase: IHoldAppointmentUseCase,
    private readonly _createAppointmentOrderUseCase: ICreateAppointmentOrderUseCase,
    private readonly _verifyAppointmentPaymentUseCase: IVerifyAppointmentPaymentUseCase,
    private readonly _getPatientAppointmentsUseCase: IGetPatientAppointmentsUseCase,
    private readonly _getPatientAppointmentByIdUseCase: IGetPatientAppointmentUseCase,
  ) {}

  async getOne(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as SafeUser;
      const rawId = req.params.appointmentId;
      const appointmentId = Array.isArray(rawId) ? rawId[0] : rawId;

      if (!appointmentId) {
        throw new NotFoundError("Appointment");
      }

      const data = await this._getPatientAppointmentByIdUseCase.execute(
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
      console.log(`Req Query: `);
      console.log(req.query);
      const user = req.user as SafeUser;
      const page = req.query.page ? parseInt(req.query.page as string, 10) : 1;
      const limit = req.query.limit
        ? parseInt(req.query.limit as string, 10)
        : 1;
      const search = req.query.search
        ? (req.query.search as string)
        : undefined;
      const status = req.query.status
        ? (req.query.status as PatientAppointmentFilterStatus)
        : undefined;

      const data = await this._getPatientAppointmentsUseCase.execute({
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

  async hold(req: Request, res: Response, next: NextFunction) {
    try {
      const data = req.body;
      const result = await this._holdAppointmentUseCase.execute(data);

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.PATIENT_SLOT_HOLD,
        data: result,
        silent: true,
      });
    } catch (error) {
      return next(error);
    }
  }

  async createOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as SafeUser;
      const {
        doctorId,
        doctorClinicId,
        patientId,
        date,
        tokenNumber,
        mode,
        reason,
        notes,
        amount,
        currency,
      } = req.body;

      const result = await this._createAppointmentOrderUseCase.execute({
        userId: user.id!,
        doctorId,
        doctorClinicId,
        patientId,
        date,
        tokenNumber,
        mode,
        reason,
        notes,
        amount,
        currency,
      });

      return res.status(ResponseStatusCode.CREATED).json({
        success: true,
        message: "Appointment payment order created successfully",
        silent: true,
        data: result,
      });
    } catch (error) {
      return next(error);
    }
  }

  async verifyOrder(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as SafeUser;
      const {
        tokenNumber,
        doctorId,
        doctorClinicId,
        patientId,
        date,
        mode,
        reason,
        notes,
        orderDetails,
        status,
      } = req.body;

      const { razorpay_payment_id, razorpay_order_id, razorpay_signature } =
        orderDetails;

      const result = await this._verifyAppointmentPaymentUseCase.execute({
        userId: user.id!,
        tokenNumber,
        doctorId,
        doctorClinicId,
        patientId,
        date,
        mode,
        reason,
        notes,
        razorpay_payment_id,
        razorpay_order_id,
        razorpay_signature,
        status,
      });

      return res.status(ResponseStatusCode.CREATED).json({
        success: true,
        message:
          status === "SUCCESS"
            ? RESPONSE_MESSAGE.PATIENT_APPOINTMENT_BOOKED
            : "Appointment payment failed",
        silent: true,
        data: result,
      });
    } catch (error) {
      return next(error);
    }
  }
}
