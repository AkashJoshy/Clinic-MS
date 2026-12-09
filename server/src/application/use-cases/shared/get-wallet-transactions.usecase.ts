import { NotFoundError } from "../../../domain/errors/not-found.error.ts";
import { ValidationError } from "../../../domain/errors/validation.error.ts";
import type { IUserRepository } from "../../../domain/repositories/i-user.repository.ts";
import type { IWalletRepository } from "../../../domain/repositories/i-wallet-repository.ts";
import type { IWalletTransactionRepository } from "../../../domain/repositories/i-wallet-transaction-repository.ts";
import type { WalletOwnerType } from "../../../domain/types/wallet.types.ts";
import type {
  GetWalletTransactionsQueryDto,
  GetWalletTransactionsResponseDto,
  IGetWalletTransactionsUseCase,
} from "../../interfaces/repositories/shared/i-get-wallet-transactions.usecase.ts";

export class GetWalletTransactionsUseCase
  implements IGetWalletTransactionsUseCase
{
  constructor(
    private readonly _userRepository: IUserRepository,
    private readonly _walletRepository: IWalletRepository,
    private readonly _walletTransactionRepository: IWalletTransactionRepository,
  ) {}

  async execute(
    query: GetWalletTransactionsQueryDto,
  ): Promise<GetWalletTransactionsResponseDto> {
    const ownerId = query.ownerId?.trim();
    if (!ownerId) {
      throw new ValidationError("Owner ID is required");
    }

    const user = await this._userRepository.findById(ownerId);
    if (!user || !user.id) {
      throw new NotFoundError("User");
    }

    const ownerType = query.ownerType ?? (user.role as WalletOwnerType);
    const wallet = await this._walletRepository.findByOwner(user.id, ownerType);

    if (!wallet || !wallet.id) {
      throw new NotFoundError("Wallet");
    }

    const page = Math.max(1, query.page ?? 1);
    const limit = Math.min(50, Math.max(1, query.limit ?? 10));

    const filter: Record<string, unknown> = {
      walletId: wallet.id,
    };

    if (query.type && query.type !== "ALL") {
      filter.type = query.type;
    }

    if (query.status && query.status !== "ALL") {
      filter.status = query.status;
    }

    if (query.source && query.source !== "ALL") {
      filter.source = query.source;
    }

    const trimmedSearch = query.search?.trim();
    if (trimmedSearch) {
      const escaped = trimmedSearch.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
      const regex = new RegExp(escaped, "i");
      filter.$or = [{ description: regex }, { referenceId: regex }];
    }

    return this._walletTransactionRepository.paginate(filter, {
      page,
      limit,
      sort: { createdAt: -1 },
    });
  }
}
