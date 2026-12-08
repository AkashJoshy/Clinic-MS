import { DoctorSubscription } from "../../../../domain/entities/doctor-subscription.entity.ts";

import { LockedError } from "../../../../domain/errors/locked.error.ts";
import { NotFoundError } from "../../../../domain/errors/not-found.error.ts";
import { ResourceError } from "../../../../domain/errors/resource.error.ts";

import type { IDoctorSubscriptionHistoryRepository } from "../../../../domain/repositories/i-doctor-subscription-history.repository.ts";
import type { IDoctorSubscriptionRepository } from "../../../../domain/repositories/i-doctor-subscription.repository.ts";
import type { IDoctorRepository } from "../../../../domain/repositories/i-doctor.repository.ts";
import type { ISubscriptionPlanRepository } from "../../../../domain/repositories/i-subscription-plan.repository.ts";
import type { IUserRepository } from "../../../../domain/repositories/i-user.repository.ts";
import type { IWalletRepository } from "../../../../domain/repositories/i-wallet-repository.ts";

import type {
  BuySubscriptionWithWalletDto,
  BuySubscriptionWithWalletResponseDto,
} from "../../../dto/doctor-subscription.dto.ts";

import type { IBuySubscriptionWithWalletUseCase } from "../../../interfaces/repositories/doctor/subscription/i-buy-subscription-with-wallet.usecase.ts";

import type { ISubscriptionPeriodCalculationService } from "../../../interfaces/services/subscription/i-subscription-period-calculation.service.ts";
import type { ISubscriptionPaymentCalculationService } from "../../../interfaces/services/subscription/i-subscription-payment-calculation.service.ts";
import type { ISubscriptionWalletPaymentService } from "../../../interfaces/services/subscription/i-subscription-wallet-payment.service.ts";

import { DoctorSubscriptionHistoryMapper } from "../../../mappers/doctor/subscription-history.mapper.ts";
import { DoctorSubscriptionMapper } from "../../../mappers/doctor/subscription.mapper.ts";

export class BuySubscriptionWithWallet implements IBuySubscriptionWithWalletUseCase {
  constructor(
    private readonly _userRepository: IUserRepository,
    private readonly _doctorRepository: IDoctorRepository,
    private readonly _subscriptionPlansRepository: ISubscriptionPlanRepository,
    private readonly _doctorSubscriptionRepository: IDoctorSubscriptionRepository,
    private readonly _walletRepository: IWalletRepository,
    private readonly _doctorSubscriptionHistoryRepository: IDoctorSubscriptionHistoryRepository,
    private readonly _subscriptionPeriodCalculationService: ISubscriptionPeriodCalculationService,
    private readonly _subscriptionPaymentCalculationService: ISubscriptionPaymentCalculationService,
    private readonly _subscriptionWalletPaymentService: ISubscriptionWalletPaymentService,
  ) {}  

  async execute(
    data: BuySubscriptionWithWalletDto,
  ): Promise<BuySubscriptionWithWalletResponseDto> {
    const admin = await this._userRepository.findOneBy({
      role: "ADMIN",
    });

    if (!admin || !admin?.id) {
      throw new ResourceError(
        "Unable to process the subscription purchase at the moment. Please try again later.",
      );
    }

    const doctor = await this._doctorRepository.findById(data.doctorId!);

    if (!doctor?.id || !doctor.userId) {
      throw new NotFoundError("Doctor");
    }

    const doctorUser = await this._userRepository.findById(doctor.userId);

    if (!doctorUser || !doctorUser?.id) {
      throw new NotFoundError("Doctor");
    }

    const subscriptionPlan = await this._subscriptionPlansRepository.findById(
      data.planId!,
    );

    if (!subscriptionPlan || !subscriptionPlan?.id) {
      throw new NotFoundError("Subscription Plan");
    }

    const doctorWallet = await this._walletRepository.findByOwner(
      doctor.userId,
      "DOCTOR",
    );

    if (!doctorWallet || !doctorWallet?.id) {
      throw new NotFoundError("Doctor wallet");
    }

    const adminWallet = await this._walletRepository.findByOwner(
      admin.id,
      "ADMIN",
    );

    if (!adminWallet || !adminWallet?.id) {
      throw new ResourceError(
        "Unable to process the subscription purchase at the moment. Please try again later.",
      );
    }

    if (doctorWallet.status === "CLOSED") {
      throw new LockedError("Your wallet is permanently closed.");
    }

    if (doctorWallet.status === "LOCKED") {
      throw new LockedError(
        "Your wallet is temporarily locked. Please contact support for assistance.",
      );
    }

    if (adminWallet.status === "CLOSED") {
      throw new LockedError(
        "The platform wallet is permanently closed. Please try again later.",
      );
    }

    if (adminWallet.status === "LOCKED") {
      throw new LockedError(
        "The platform wallet is temporarily unavailable. Please try again later.",
      );
    }

    const period = this._subscriptionPeriodCalculationService.execute({
      billingCycle: subscriptionPlan.billingCycle,
      startDate: new Date(),
    });

    const currentPlan =
      await this._doctorSubscriptionRepository.findCurrentByDoctorId(doctor.id);

    const payment = this._subscriptionPaymentCalculationService.execute({
      currentPlan,
      subscriptionPlan,
    });
    
    if (payment.amount > 0) {
      if (!payment.doctorWalletType || !payment.adminWalletType) {
        throw new ResourceError(
          "Unable to process the subscription payment at the moment. Please try again later.",
        );
      }

      await this._subscriptionWalletPaymentService.execute({
        doctor: doctorUser,
        admin: admin,
        doctorWallet,
        adminWallet,
        amount: payment.amount,
        doctorWalletType: payment.doctorWalletType,
        adminWalletType: payment.adminWalletType,
      });
    }

    if (currentPlan) {
      currentPlan.replace();

      await this._doctorSubscriptionRepository.findByIdAndUpdate(
        currentPlan.id!,
        {
          status: currentPlan.status,
          autoRenew: currentPlan.autoRenew,
        },
      );
    }

    const newDoctorSubscription = await this._doctorSubscriptionRepository.save(
      DoctorSubscriptionMapper.toActiveDoctorSubscription({
        doctorId: doctor.id,
        startDate: period.startDate,
        endDate: period.endDate,
        paymentMethod: data.paymentMethod,
        subscriptionPlan,
      }),
    );

    await this._doctorSubscriptionHistoryRepository.save(
      DoctorSubscriptionHistoryMapper.toCreatePurchased({
        doctorId: doctor.id,
        subscriptionPlan,
        previousSubscription: currentPlan,
        newSubscription: newDoctorSubscription,
      }),
    );

    return {
      currentPlan: newDoctorSubscription,
      planName: subscriptionPlan.name,
    };
  }
}
