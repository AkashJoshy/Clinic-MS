import type { WalletTransaction } from "../../../../domain/entities/wallet-transaction.entity.ts";
import type { PaginatedResult } from "../../../../domain/types/shared.types.ts";
import type {
  WalletTransactionSource,
  WalletTransactionStatus,
  WalletTransactionType,
} from "../../../../domain/types/wallet-transaction.types.ts";
import type { WalletOwnerType } from "../../../../domain/types/wallet.types.ts";

export interface GetWalletTransactionsQueryDto {
  ownerId: string;
  ownerType?: WalletOwnerType | undefined;
  page?: number | undefined;
  limit?: number | undefined;
  type?: WalletTransactionType | "ALL" | undefined;
  status?: WalletTransactionStatus | "ALL" | undefined;
  source?: WalletTransactionSource | "ALL" | undefined;
  search?: string | undefined;
}

export type GetWalletTransactionsResponseDto =
  PaginatedResult<WalletTransaction>;

export interface IGetWalletTransactionsUseCase {
  execute(
    query: GetWalletTransactionsQueryDto,
  ): Promise<GetWalletTransactionsResponseDto>;
}
