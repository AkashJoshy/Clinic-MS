import { AddressDetailsService } from "../application/services/shared/address/address-details.service.ts";
import { BulkWriteGenerationService } from "../application/services/bulk-write-generation.service.ts";
import { ClinicDetailsService } from "../application/services/clinic/clinic-details.service.ts";
import { DepartmentDetailsService } from "../application/services/department-details.service.ts";
import { DoctorClinicContextService } from "../application/services/doctor-clinic/doctor-clinic-context.service.ts";
import { DoctorClinicDetailsService } from "../application/services/doctor-clinic/doctor-clinic-details.service.ts";
import { DoctorDetailsService } from "../application/services/doctor/doctor-details.service.ts";
import { DoctorExistsService } from "../application/services/doctor/doctor-exists.service.ts";
import { EmailVerificationService } from "../application/services/shared/user/email-verification.service.ts";
import { WalletTransactionsDetailsService } from "../application/services/wallet/wallet-transactions-details.service.ts";
import { redis } from "../infrastructure/cache/redis.client.ts";
import { AddressRepository } from "../infrastructure/repositories/address.repository.ts";
import { ClinicRepository } from "../infrastructure/repositories/clinic.repository.ts";
import { DepartmentRepository } from "../infrastructure/repositories/department.repository.ts";
import { DoctorClinicRepository } from "../infrastructure/repositories/doctor-clinic.repository.ts";
import { DoctorClinicTokenRepository } from "../infrastructure/repositories/doctor-clinic-token.repository.ts";
import { DoctorClinicTokenSlotRepository } from "../infrastructure/repositories/doctor-clinic-token-slot.repository.ts";
import { AppointmentRepository } from "../infrastructure/repositories/appointment.repository.ts";
import { DoctorReapplicationRepository } from "../infrastructure/repositories/doctor-reapplication.repository.ts";
import { DoctorRepository } from "../infrastructure/repositories/doctor.repository.ts";
import { PatientRepository } from "../infrastructure/repositories/patient.repository.ts";
import { RefreshSessionRepository } from "../infrastructure/repositories/refresh-session.repository.ts";
import { SlotRepository } from "../infrastructure/repositories/slot.repository.ts";
import { SubscriptionPlanRepository } from "../infrastructure/repositories/subscription-plan.repository.ts";
import { UserRepository } from "../infrastructure/repositories/user.repository.ts";
import { WalletTransactionRepository } from "../infrastructure/repositories/wallet-transaction.repository.ts";
import { WalletRepository } from "../infrastructure/repositories/wallet.repository.ts";
import { ArgonHashService } from "../infrastructure/services/argon-hash.service.ts";
import { JWTService } from "../infrastructure/services/jwt.service.ts";
import { NodeMailerService } from "../infrastructure/services/mail/node-mailer.service.ts";
import { RazorpayService } from "../infrastructure/services/razorpay.service.ts";
import { RedisCacheService } from "../infrastructure/services/redis-cache.service.ts";
import { DoctorSubscriptionRepository } from "../infrastructure/repositories/doctor-subscription.repository.ts";
import { SubscriptionChangeCalculationService } from "../application/services/subscription/subscription-change-calculation.service.ts";
import { PlatformSettingsRepository } from "../infrastructure/repositories/platform-settings.repository.ts";
import { KycEncryptionService } from "../application/services/kyc/kyc-encryption.service.ts";
import { KycRepository } from "../infrastructure/repositories/kyc.repository.ts";
import { DoctorSettingsRepository } from "../infrastructure/repositories/doctor-settings.repository.ts";
import { ColorPaletteRepository } from "../infrastructure/repositories/color-palette.repository.ts";
import { DoctorSubscriptionHistoryRepository } from "../infrastructure/repositories/doctor-subscription-history.repository.ts";
import { CreateWalletTransactionService } from "../application/services/wallet/create-wallet-transaction.service.ts";
import { DoctorBasicBookingInfoService } from "../application/services/doctor/doctor-basic-booking-info.service.ts";
import { PaymentRepository } from "../infrastructure/repositories/payment.repository.ts";
import { PaymentCreationService } from "../application/services/payment/payment-creation.service.ts";
import { PaymentSummaryService } from "../application/services/payment/payment-summary.service.ts";
import { AppointmentListService } from "../application/services/shared/appointment/appointment-list.service.ts";

// DB Repo's
export const mongooseUserRepository = new UserRepository();
export const mongoosePatientRepository = new PatientRepository();
export const mongooseAddressRepository = new AddressRepository();
export const mongooseDoctorRepository = new DoctorRepository();
export const mongooseRefreshSessionRepository = new RefreshSessionRepository();
export const mongooseDepartmentRepository = new DepartmentRepository();
export const mongooseClinicRepository = new ClinicRepository();
export const mongooseDoctorClinicRepository = new DoctorClinicRepository();
export const mongooseDoctorClinicTokenRepository =
  new DoctorClinicTokenRepository();
export const mongooseDoctorClinicTokenSlotRepository =
  new DoctorClinicTokenSlotRepository();
export const mongooseAppointmentRepository = new AppointmentRepository();
export const mongooseDoctorReapplicationRepository =
  new DoctorReapplicationRepository();
export const mongooseSlotRepository = new SlotRepository();
export const mongooseWalletRepository = new WalletRepository();
export const mongooseWalletTransactionRepository =
  new WalletTransactionRepository();
export const mongooseSubscriptionPlanRepository =
  new SubscriptionPlanRepository();
export const mongooseDoctorSubscriptionRepository =
  new DoctorSubscriptionRepository();
export const mongoosePlatformSettingsRepository =
  new PlatformSettingsRepository();
export const mongooseKycRepository = new KycRepository();
export const mongooseDoctorSettingsRepository = new DoctorSettingsRepository();
export const mongooseColorPaletteRepository = new ColorPaletteRepository();
export const mongooseDoctorSubscriptionHistoryRepository =
  new DoctorSubscriptionHistoryRepository();
export const mongoosePaymentRepository = new PaymentRepository();

// Services
export const argonHashService = new ArgonHashService();
export const redisService = new RedisCacheService(redis);
export const nodeMailService = new NodeMailerService();
export const jwtService = new JWTService();
export const razorpayService = new RazorpayService();

// UseCase-Service
export const emailVerificationService = new EmailVerificationService(
  nodeMailService,
  redisService,
);

export const addressDetailsService = new AddressDetailsService(
  mongooseAddressRepository,
);

export const clinicDetailsService = new ClinicDetailsService(
  mongooseClinicRepository,
);

export const bulkWriteGenerationService = new BulkWriteGenerationService();

export const doctorClinicDetailsService = new DoctorClinicDetailsService(
  mongooseDoctorClinicRepository,
);

export const departmentDetailsService = new DepartmentDetailsService(
  mongooseDepartmentRepository,
);

export const doctorClinicContextService = new DoctorClinicContextService(
  addressDetailsService,
  clinicDetailsService,
  doctorClinicDetailsService,
);

export const doctorDetailsService = new DoctorDetailsService(
  mongooseUserRepository,
  mongooseDepartmentRepository,
  addressDetailsService,
  departmentDetailsService,
  doctorClinicContextService,
);

export const doctorBasicBookingInfoService = new DoctorBasicBookingInfoService(
  mongooseDepartmentRepository,
  addressDetailsService,
  departmentDetailsService,
  doctorClinicContextService,
);

export const doctorExistsService = new DoctorExistsService(
  mongooseUserRepository,
  mongooseDoctorRepository,
  mongooseDoctorClinicRepository,
  mongooseClinicRepository,
);

export const walletTransactionsDetailsService =
  new WalletTransactionsDetailsService(mongooseWalletTransactionRepository);

export const subscriptionChangeCalculationService =
  new SubscriptionChangeCalculationService();

export const kycEncryptionService = new KycEncryptionService();

export const createWalletTransactionService =
  new CreateWalletTransactionService();

export const paymentCreationService = new PaymentCreationService(
  mongoosePaymentRepository,
);

export const paymentSummaryService = new PaymentSummaryService()

export const appointmentListService = new AppointmentListService(
  mongoosePatientRepository,
  mongooseDoctorRepository,
  mongooseClinicRepository
)