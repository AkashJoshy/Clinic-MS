import type { NextFunction, Request, Response } from "express";
import { ResponseStatusCode } from "../../../domain/enums/response.enum.ts";
import { RESPONSE_MESSAGE } from "../../../domain/constants/response.constant.ts";
import type { IGetPatientPaymentsUseCase } from "../../../application/interfaces/repositories/patient/payment/i-get-patient-payments.usecase.ts";
import type { PatientPaymentFilterStatus } from "../../../application/dto/payment.dto.ts";
import type { SafeUser } from "../../../application/dto/auth.dto.ts";

const ALLOWED_FILTER_STATUSES: PatientPaymentFilterStatus[] = [
  "ALL",
  "PAID",
  "UNPAID",
];

export class PatientPaymentController {
  constructor(
    private readonly _getPatientPaymentsUseCase: IGetPatientPaymentsUseCase,
  ) {}

  async getAll(req: Request, res: Response, next: NextFunction) {
    try {
      const user = req.user as SafeUser;
      const page = req.query.page
        ? Math.max(1, parseInt(req.query.page as string, 10) || 1)
        : 1;
      const limit = req.query.limit
        ? Math.min(50, Math.max(1, parseInt(req.query.limit as string, 10) || 10))
        : 10;
      const search =
        typeof req.query.search === "string" ? req.query.search : undefined;
      const rawStatus =
        typeof req.query.status === "string"
          ? (req.query.status.toUpperCase() as PatientPaymentFilterStatus)
          : "ALL";
      const status = ALLOWED_FILTER_STATUSES.includes(rawStatus)
        ? rawStatus
        : "ALL";

      const data = await this._getPatientPaymentsUseCase.execute({
        userId: user.id!,
        page,
        limit,
        search,
        status,
      });

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.FETCHED.replace("Resource", "Payments"),
        data,
      });
    } catch (error) {
      return next(error);
    }
  }
}
