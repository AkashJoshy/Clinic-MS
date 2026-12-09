import type { NextFunction, Request, Response } from "express";
import { ResponseStatusCode } from "../../../domain/enums/response.enum.ts";
import { RESPONSE_MESSAGE } from "../../../domain/constants/response.constant.ts";
import type { IGetSubscriptionOverviewUseCase } from "../../../application/interfaces/repositories/doctor/subscription/i-get-subscription-overview.usecase.ts";
import type User from "../../../domain/entities/user.entity.ts";
import type { IBuySubscriptionWithWalletUseCase } from "../../../application/interfaces/repositories/doctor/subscription/i-buy-subscription-with-wallet.usecase.ts";
import type { ICancelSubscriptionUseCase } from "../../../application/interfaces/repositories/doctor/subscription/i-cancel-subscription.use-case.ts";
import type { CancelSubscriptionDto, SubscriptionHistoryFilterStatus } from "../../../application/dto/doctor-subscription.dto.ts";
import type { IGetSubscriptionUpgradeOptionsUseCase } from "../../../application/interfaces/repositories/doctor/subscription/i-get-subscription-upgrade-options.usecase.ts";
import type { ICreateSubscriptionRazorpayOrderUseCase } from "../../../application/interfaces/repositories/doctor/subscription/i-create-subscription-razorpay-order.usecase.ts";
import type { IVerifySubscriptionRazorpayPaymentUseCase } from "../../../application/interfaces/repositories/doctor/subscription/i-verify-subscription-razorpay-payment.usecase.ts";
import type { IGetSubscriptionHistoryUseCase } from "../../../application/interfaces/repositories/doctor/subscription/i-get-subscription-history.usecase.ts";

const ALLOWED_HISTORY_STATUSES: SubscriptionHistoryFilterStatus[] = [
  "ALL",
  "PAID",
  "PENDING",
  "FAILED",
  "REFUNDED",
];

export class SubscriptionController {
  constructor(
    private readonly _getSubscriptionUseCase: IGetSubscriptionOverviewUseCase,
    private readonly _buySubscriptionWithWalletUseCase: IBuySubscriptionWithWalletUseCase,
    private readonly _cancelSubscriptionUseCase: ICancelSubscriptionUseCase,
    private readonly _getSubscriptionUpgradeOptionsUseCase: IGetSubscriptionUpgradeOptionsUseCase,
    private readonly _createSubscriptionRazorpayOrderUseCase: ICreateSubscriptionRazorpayOrderUseCase,
    private readonly _verifySubscriptionRazorpayPaymentUseCase: IVerifySubscriptionRazorpayPaymentUseCase,
    private readonly _getSubscriptionHistoryUseCase: IGetSubscriptionHistoryUseCase,
  ) {}

  async getSubscriptionOverview(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const subscriptionPlans = await this._getSubscriptionUseCase.execute(
        (req.user as User)?.id!,
      );

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.FETCHED.replace(
          "Resource",
          "Subscription plans",
        ),
        data: subscriptionPlans,
      });
    } catch (error) {
      next(error);
    }
  }

  async buySubscriptionWithWallet(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { doctorId, planId, paymentMethod, payableAmount } = req.body;

      const createdSubscriptionDetails =
        await this._buySubscriptionWithWalletUseCase.execute({
          planId,
          doctorId,
          paymentMethod,
          payableAmount
        });

      const { currentPlan, planName } = createdSubscriptionDetails;

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.PLAN_PURCHASED(planName),
        data: currentPlan,
      });
    } catch (error) {
      next(error);
    }
  }

  async cancelSubscription(req: Request, res: Response, next: NextFunction) {
    try {
      let subscriptionId = req.params.planId;

      if (Array.isArray(subscriptionId)) {
        subscriptionId = subscriptionId[0];
      }
      const { doctorId, cancellationMessage, cancellationReason } = req.body;

      const subscriptionDetails = await this._cancelSubscriptionUseCase.execute(
        {
          planId: subscriptionId!,
          doctorId,
          cancellationMessage,
          cancellationReason,
        },
      );

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.PLAN_CANCELLED,
        data: subscriptionDetails,
      });
    } catch (error) {
      next(error);
    }
  }

  async getSubscriptionUpgradeOptions(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      let doctorId = req.params.doctorId;

      if (Array.isArray(doctorId)) {
        doctorId = doctorId[0];
      }

      const subscriptionDetails =
        await this._getSubscriptionUpgradeOptionsUseCase.execute(doctorId!);

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.FETCHED.replace("Resource", "wallet options"),
        data: subscriptionDetails,
        silent: true,
      });
    } catch (error) {
      next(error);
    }
  }

  async createSubscriptionRazorpayOrder(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { doctorId, planId } = req.body;

      const result =
        await this._createSubscriptionRazorpayOrderUseCase.execute({
          doctorId,
          planId,
        });

      return res.status(ResponseStatusCode.CREATED).json({
        success: true,
        message: "Subscription order created successfully",
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }

  async verifySubscriptionRazorpayPayment(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const { doctorId, planId, status, orderDetails } = req.body;

      const result =
        await this._verifySubscriptionRazorpayPaymentUseCase.execute({
          doctorId,
          planId,
          status,
          orderDetails,
        });

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.PLAN_PURCHASED(result.planName),
        data: result.currentPlan,
      });
    } catch (error) {
      next(error);
    }
  }

  async getSubscriptionHistory(
    req: Request,
    res: Response,
    next: NextFunction,
  ) {
    try {
      const user = req.user as User;
      const page = req.query.page
        ? Math.max(1, parseInt(req.query.page as string, 10) || 1)
        : 1;
      const limit = req.query.limit
        ? Math.min(50, Math.max(1, parseInt(req.query.limit as string, 10) || 5))
        : 5;
      const search =
        typeof req.query.search === "string" ? req.query.search : undefined;
      const rawStatus =
        typeof req.query.status === "string"
          ? (req.query.status.toUpperCase() as SubscriptionHistoryFilterStatus)
          : "ALL";
      const status = ALLOWED_HISTORY_STATUSES.includes(rawStatus)
        ? rawStatus
        : "ALL";

      const result = await this._getSubscriptionHistoryUseCase.execute({
        userId: user.id!,
        page,
        limit,
        search,
        status,
      });

      return res.status(ResponseStatusCode.OK).json({
        success: true,
        message: RESPONSE_MESSAGE.FETCHED.replace(
          "Resource",
          "Subscription history",
        ),
        data: result,
      });
    } catch (error) {
      next(error);
    }
  }
}
