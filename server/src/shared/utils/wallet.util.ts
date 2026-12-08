import {
  walletType,
  walletTransactionSource,
} from "../../domain/enums/user.enums.ts";
import type { Role } from "../../domain/types/user.types.ts";
import type {
  WalletTransactionSource,
  WalletTransactionType,
} from "../../domain/types/wallet-transaction.types.ts";

export const getWalletTransactionDescription = (
  role: Role,
  transactionType: WalletTransactionType,
  source: WalletTransactionSource,
): string => {
  switch (source) {
    case walletTransactionSource.WALLET_TOPUP:
      return transactionType === walletType.CREDIT
        ? "Money added to your wallet."
        : "Money deducted from your wallet.";

    case walletTransactionSource.APPOINTMENT_PAYMENT:
      return role === "PATIENT"
        ? "Payment deducted from your wallet for appointment booking."
        : "Appointment payment received.";

    case walletTransactionSource.APPOINTMENT_REFUND:
      return transactionType === walletType.CREDIT
        ? "Refund credited to your wallet for appointment cancellation."
        : "Appointment refund processed.";

    case walletTransactionSource.SUBSCRIPTION_PAYMENT:
      if (role === "DOCTOR") {
        return transactionType === walletType.CREDIT
          ? "Subscription upgrade adjustment credited to your wallet."
          : "Payment deducted from your wallet for subscription upgrade.";
      }

      return transactionType === walletType.CREDIT
        ? "Subscription payment received from doctor."
        : "Refund issued to doctor for subscription downgrade.";

    case walletTransactionSource.PAYOUT:
      return transactionType === walletType.CREDIT
        ? "Payout amount credited to your wallet."
        : "Payout amount deducted from your wallet.";

    case walletTransactionSource.ADMIN_ADJUSTMENT:
      return transactionType === walletType.CREDIT
        ? "Amount credited to your wallet by admin."
        : "Amount debited from your wallet by admin.";

    default:
      return "Wallet transaction processed.";
  }
};
