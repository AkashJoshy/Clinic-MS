import { CreateWalletTopupOrderUseCase } from "../../application/use-cases/shared/create-wallet-topup-order.usecase.ts";
import { ExpirePendingWalletTransactionsUseCase } from "../../application/use-cases/shared/expire-pending-wallet-transactions.usecase.ts";
import { GetAllDepartmentsUseCase } from "../../application/use-cases/shared/get-all-departments.usecase.ts";
import { GetPlatformDataUseCase } from "../../application/use-cases/shared/get-platform-data.usecase.ts";
import { GetWalletTransactionsUseCase } from "../../application/use-cases/shared/get-wallet-transactions.usecase.ts";
import { VerifyWalletTopupOrderUseCase } from "../../application/use-cases/shared/verify-wallet-topup-order.usecase.ts";
import { DepartmentController } from "../../presentation/controllers/shared/department.controller.ts";
import { PlatformDataController } from "../../presentation/controllers/shared/platform-data.controller.ts";
import { WalletController } from "../../presentation/controllers/shared/wallet.controller.ts";
import {
  createWalletTransactionService,
  getDoctorWalletBalanceUseCase,
  getDoctorWalletUseCase,
  getPatientWalletUseCase,
  mongooseDepartmentRepository,
  mongoosePaymentRepository,
  mongoosePlatformSettingsRepository,
  mongooseUserRepository,
  mongooseWalletRepository,
  mongooseWalletTransactionRepository,
  paymentCreationService,
  razorpayService,
} from "../index.ts";

// Use-cases
const getAllDepartmentsUseCase = new GetAllDepartmentsUseCase(
  mongooseDepartmentRepository,
);

const createWalletTopupOrderUseCase = new CreateWalletTopupOrderUseCase(
  mongooseUserRepository,
  mongooseWalletRepository,
  mongooseWalletTransactionRepository,
  razorpayService,
  createWalletTransactionService,
  paymentCreationService,
);

const verifyWalletTopupOrderUseCase = new VerifyWalletTopupOrderUseCase(
  mongooseUserRepository,
  mongooseWalletRepository,
  mongooseWalletTransactionRepository,
  mongoosePaymentRepository,
  razorpayService,
);

export const expirePendingWalletTransactionsUseCase =
  new ExpirePendingWalletTransactionsUseCase(
    mongooseWalletTransactionRepository,
  );

export const getPlatformDataUseCase = new GetPlatformDataUseCase(
  mongoosePlatformSettingsRepository,
);

export const getWalletTransactionsUseCase = new GetWalletTransactionsUseCase(
  mongooseUserRepository,
  mongooseWalletRepository,
  mongooseWalletTransactionRepository,
);

// Controllers
export const departmentController = new DepartmentController(
  getAllDepartmentsUseCase,
);

export const patientWalletController = new WalletController(
  getPatientWalletUseCase,
  getDoctorWalletBalanceUseCase,
  createWalletTopupOrderUseCase,
  verifyWalletTopupOrderUseCase,
  getWalletTransactionsUseCase,
);

export const doctorWalletController = new WalletController(
  getDoctorWalletUseCase,
  getDoctorWalletBalanceUseCase,
  createWalletTopupOrderUseCase,
  verifyWalletTopupOrderUseCase,
  getWalletTransactionsUseCase,
);

export const platformDataController = new PlatformDataController(
  getPlatformDataUseCase,
);
