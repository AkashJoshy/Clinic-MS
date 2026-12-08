import type { WalletTransaction } from "../../../domain/entities/wallet-transaction.entity.ts";
import {
  walletPaymentMethod,
  walletType,
} from "../../../domain/enums/user.enums.ts";
import type { Role } from "../../../domain/types/user.types.ts";
import type {
  WalletPaymentMethod,
  WalletTransactionSource,
  WalletTransactionType,
} from "../../../domain/types/wallet-transaction.types.ts";
import type { WalletStatus } from "../../../domain/types/wallet.types.ts";
import { getWalletTransactionDescription } from "../../../shared/utils/wallet.util.ts";
import type {
  CreateWalletTransactionDto,
  TopupOrderResponseDto,
} from "../../dto/wallet.dto.ts";
import type { ICreateWalletTransactionService } from "../../interfaces/services/wallet/i-create-wallet-transaction.service.ts";
import { WalletMapper } from "../../mappers/wallet/wallet.mapper.ts";

export class CreateWalletTransactionService implements ICreateWalletTransactionService {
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
  ): WalletTransaction {
    const data = {
      orderId,
      ownerId,
      walletId,
      role,
      amount,
      currency,
      paymentMethod,
      source,
      status,
    };

    return transactionType === walletType.CREDIT
      ? this.creditWallet({
          ...data,
          description: getWalletTransactionDescription(
            role,
            transactionType,
            source,
          ),
        })
      : this.debitWallet({
          ...data,
          description: getWalletTransactionDescription(
            role,
            transactionType,
            source,
          ),
        });
  }

  private creditWallet(data: CreateWalletTransactionDto): WalletTransaction {
    const transaction = WalletMapper.toCreditTransactionEntity(data);

    return WalletMapper.updateTransactionStatus(transaction, data.status);
  }

  private debitWallet(data: CreateWalletTransactionDto): WalletTransaction {
    const transaction = WalletMapper.toDebitTransactionEntity(data);

    return WalletMapper.updateTransactionStatus(transaction, data.status);
  }
}
