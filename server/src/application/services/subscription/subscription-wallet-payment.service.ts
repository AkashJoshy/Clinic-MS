import {
  walletPaymentMethod,
  walletStatus,
  walletTransactionSource,
} from "../../../domain/enums/user.enums.ts";
import { DatabaseError } from "../../../domain/errors/database.error.ts";
import { InsufficientBalanceError } from "../../../domain/errors/insufficient-balance.error.ts";
import { LockedError } from "../../../domain/errors/locked.error.ts";
import { ResourceError } from "../../../domain/errors/resource.error.ts";
import type { IPaymentRepository } from "../../../domain/repositories/i-payment.repository.ts";
import type { IWalletRepository } from "../../../domain/repositories/i-wallet-repository.ts";
import type { IWalletTransactionRepository } from "../../../domain/repositories/i-wallet-transaction-repository.ts";
import type { ProcessSubscriptionWalletPaymentDto } from "../../dto/doctor-subscription.dto.ts";
import type { IPaymentCreationService } from "../../interfaces/services/payment/i-payment-creation.service.ts";
import type { ISubscriptionWalletPaymentService } from "../../interfaces/services/subscription/i-subscription-wallet-payment.service.ts";
import type { ICreateWalletTransactionService } from "../../interfaces/services/wallet/i-create-wallet-transaction.service.ts";

export class SubscriptionWalletPaymentService implements ISubscriptionWalletPaymentService {
  constructor(
    private readonly _walletRepository: IWalletRepository,
    private readonly _walletTransactionRepository: IWalletTransactionRepository,
    private readonly _createWalletTransactionService: ICreateWalletTransactionService,
    private readonly _paymentCreationService: IPaymentCreationService,
    private readonly _paymentRepository: IPaymentRepository,
  ) {}

  async execute(data: ProcessSubscriptionWalletPaymentDto): Promise<void> {
    const {
      doctor,
      admin,
      doctorWallet,
      adminWallet,
      amount,
      doctorWalletType,
      adminWalletType,
    } = data;

    if (!Number.isSafeInteger(amount) || amount <= 0) {
      throw new ResourceError("Invalid subscription payment amount.");
    }

    const amountInRupees = amount / 100;

    if (doctorWallet.status !== "ACTIVE") {
      throw new LockedError("Doctor wallet is not active.");
    }

    if (adminWallet.status !== "ACTIVE") {
      throw new LockedError("Platform wallet is not active.");
    }

    if (doctorWalletType === "DEBIT") {
      if (doctorWallet.balance < amountInRupees) {
        throw new InsufficientBalanceError();
      }

      doctorWallet.debit(amountInRupees);
      adminWallet.credit(amountInRupees);
    } else {
      if (adminWallet.balance < amountInRupees) {
        throw new ResourceError(
          "Unable to process the subscription purchase at the moment. Please try again later.",
        );
      }

      doctorWallet.credit(amountInRupees);
      adminWallet.debit(amountInRupees);
    }

    const doctorWalletTransaction =
      this._createWalletTransactionService.execute(
        doctorWalletType,
        doctor?.id,
        null,
        doctorWallet?.id,
        doctor.role,
        amountInRupees,
        "INR",
        walletPaymentMethod.WALLET,
        walletTransactionSource.SUBSCRIPTION_PAYMENT,
        walletStatus.COMPLETED,
      );

    const adminWalletTransaction = this._createWalletTransactionService.execute(
      adminWalletType,
      admin.id!,
      null,
      adminWallet.id!,
      admin.role,
      amountInRupees,
      "INR",
      walletPaymentMethod.WALLET,
      walletTransactionSource.SUBSCRIPTION_PAYMENT,
      walletStatus.COMPLETED,
    );

    const [
      updatedDoctorWallet,
      updatedAdminWallet,
      savedDoctorTransaction,
      savedAdminTransaction,
    ] = await Promise.all([
      this._walletRepository.findByIdAndUpdate(doctorWallet.id!, {
        balance: doctorWallet.balance,
      }),
      this._walletRepository.findByIdAndUpdate(adminWallet.id!, {
        balance: adminWallet.balance,
      }),
      this._walletTransactionRepository.save(doctorWalletTransaction),
      this._walletTransactionRepository.save(adminWalletTransaction),
    ]);

    if (
      !updatedDoctorWallet ||
      !updatedAdminWallet ||
      !savedDoctorTransaction?.id ||
      !savedAdminTransaction?.id
    ) {
      throw new DatabaseError(
        "Failed to complete subscription wallet transactions.",
      );
    }

    const newPayment = await this._paymentCreationService.executeSubscription({
      amount: amountInRupees,
      currency: "INR",
      referenceId: savedDoctorTransaction.id,
      userId: doctor.id!,
    });

    if (doctorWalletType === "CREDIT") {
      newPayment.partiallyRefund(newPayment.amount);

      await this._paymentRepository.findByIdAndUpdate(newPayment?.id!, {
        refundedAmount: newPayment.refundedAmount,
        refundedAt: newPayment.refundedAt,
        status: newPayment.status,
      });
    }
  }
}
