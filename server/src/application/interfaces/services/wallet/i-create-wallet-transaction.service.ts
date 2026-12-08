import type { WalletTransaction } from "../../../../domain/entities/wallet-transaction.entity.ts";
import type { Role } from "../../../../domain/types/user.types.ts";
import type {
  WalletPaymentMethod,
  WalletTransactionSource,
  WalletTransactionType,
} from "../../../../domain/types/wallet-transaction.types.ts";
import type {
  CreateWalletTransactionDto,
  TopupOrderResponseDto,
} from "../../../dto/wallet.dto.ts";

export interface ICreateWalletTransactionService {
  execute(
    transactionType: WalletTransactionType,
    ownerId: string | null,
    orderId: string | null,
    walletId: string | null,
    role: Role,
    amount: number,
    currency: TopupOrderResponseDto["currency"],
    paymentMethod: WalletPaymentMethod,
    source: WalletTransactionSource,
    status: CreateWalletTransactionDto["status"],
  ): WalletTransaction;
}
