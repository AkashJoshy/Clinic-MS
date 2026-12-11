import { GetAllDoctorsUsecase } from "../../application/use-cases/patient/doctors/get-all-doctors.usecase.ts";
import { CreatePatientProfileUseCase } from "../../application/use-cases/patient/profile/create-patient-profile.usecase.ts";
import { PatientProfilesUseCase } from "../../application/use-cases/patient/profile/patient-profiles.usecase.ts";
import { UpdatePatientAddressUseCase } from "../../application/use-cases/patient/profile/update-patient-address.usecase.ts";
import { UpdatePatientEmergencyContactUseCase } from "../../application/use-cases/patient/profile/update-patient-emergency-contact.usecase.ts";
import { UpdatePatientProfilePictureUseCase } from "../../application/use-cases/patient/profile/update-patient-profile-picture.usecase.ts";
import { UpdatePatientProfileUseCase } from "../../application/use-cases/patient/profile/update-patient-profile.usecase.ts";
import { GetPatientWalletUseCase } from "../../application/use-cases/patient/wallet-management/get-wallet.usecase.ts";
import { WalletController } from "../../presentation/controllers/shared/wallet.controller.ts";
import { DoctorController } from "../../presentation/controllers/patient/doctor.controller.ts";
import { PatientController } from "../../presentation/controllers/patient/patient.controller.ts";
import {
  mongooseAddressRepository,
  mongooseUserRepository,
  mongoosePatientRepository,
  mongooseDoctorRepository,
  doctorDetailsService,
  mongooseDepartmentRepository,
  mongooseWalletRepository,
  walletTransactionsDetailsService,
  doctorBasicBookingInfoService,
  mongooseDoctorClinicRepository,
  mongooseClinicRepository,
  mongooseDoctorClinicTokenRepository,
  mongooseDoctorClinicTokenSlotRepository,
  mongooseAppointmentRepository,
  mongoosePaymentRepository,
  razorpayService,
  paymentSummaryService,
  paymentCreationService,
  appointmentListService,
} from "../index.ts";
import { GetDoctorWalletBalanceUseCase } from "../../application/use-cases/doctor/wallet-management/get-wallet-balance.usecase.ts";
import { GetDoctorBasicBookingInfoUseCase } from "../../application/use-cases/patient/doctors/get-doctor-basic-booking-info.usecase.ts";
import { GetDoctorClinicBookingOptionsUseCase } from "../../application/use-cases/patient/doctor-clinic/get-doctor-clinic-booking-options.usecase.ts";
import { GetDoctorClinicAvailabilityUseCase } from "../../application/use-cases/patient/doctor-clinic/get-doctor-clinic-availability.usecase.ts";
import { GetDoctorClinicAvailabilityByDateUseCase } from "../../application/use-cases/patient/doctor-clinic/get-doctor-clinic-availability-by-date.usecase.ts";
import { HoldAppointmentUseCase } from "../../application/use-cases/patient/appointment/hold-appointment.usecase.ts";
import { CreateAppointmentOrderUseCase } from "../../application/use-cases/patient/appointment/create-appointment-order.usecase.ts";
import { VerifyAppointmentPaymentUseCase } from "../../application/use-cases/patient/appointment/verify-appointment-payment.usecase.ts";
import { GetPatientAppointmentsUseCase } from "../../application/use-cases/patient/appointment/get-patient-appointments.usecase.ts";
import { GetPatientAppointmentUseCase } from "../../application/use-cases/patient/appointment/get-patient-appointment.usecase.ts";
import { DoctorClinicController } from "../../presentation/controllers/patient/doctor-clinic.controller.ts";
import { AppointmentController } from "../../presentation/controllers/patient/appointment.controller.ts";
import { PatientPaymentController } from "../../presentation/controllers/patient/payment.controller.ts";
import { GetPatientPaymentsUseCase } from "../../application/use-cases/patient/payment/get-patient-payments.usecase.ts";
import { GetDoctorClinicAvailabilityService } from "../../application/services/doctor-clinic/get-doctor-clinic-availability.service.ts";

// Service-Usecase
const getDoctorClinicAvailabilityService = new GetDoctorClinicAvailabilityService() 

// Use-cases
const patientProfilesUseCase = new PatientProfilesUseCase(
  mongoosePatientRepository,
  mongooseAddressRepository,
);

const updatePatientProfileUseCase = new UpdatePatientProfileUseCase(
  mongooseUserRepository,
  mongoosePatientRepository,
);

const updatePatientProfilePictureUseCase =
  new UpdatePatientProfilePictureUseCase(
    mongooseUserRepository,
    mongoosePatientRepository,
  );

const updatePatientAddressUseCase = new UpdatePatientAddressUseCase(
  mongoosePatientRepository,
  mongooseAddressRepository,
);
const updatePatientEmergencyContactUseCase =
  new UpdatePatientEmergencyContactUseCase(mongoosePatientRepository);

const createPatientProfileUseCase = new CreatePatientProfileUseCase(
  mongoosePatientRepository,
  mongooseAddressRepository,
  mongooseUserRepository,
);
const getAllDoctorsUseCase = new GetAllDoctorsUsecase(
  mongooseDoctorRepository,
  doctorDetailsService,
  mongooseDepartmentRepository,
);

const getDoctorBasicBookingInfoUseCase = new GetDoctorBasicBookingInfoUseCase(
  mongooseDoctorRepository,
  doctorBasicBookingInfoService
);

export const getPatientWalletUseCase = new GetPatientWalletUseCase(
  mongooseWalletRepository,
  mongooseUserRepository,
  mongoosePatientRepository,
  walletTransactionsDetailsService,
);

export const getDoctorWalletBalanceUseCase = new GetDoctorWalletBalanceUseCase(
  mongooseWalletRepository,
  mongooseUserRepository,
  mongooseDoctorRepository,
)

// Controllers
export const patientController = new PatientController(
  patientProfilesUseCase,
  createPatientProfileUseCase,
  updatePatientProfileUseCase,
  updatePatientAddressUseCase,
  updatePatientEmergencyContactUseCase,
  updatePatientProfilePictureUseCase,
);

export const patientDoctorController = new DoctorController(
  getAllDoctorsUseCase,
  getDoctorBasicBookingInfoUseCase,
);

const getDoctorClinicBookingOptionsUseCase =
  new GetDoctorClinicBookingOptionsUseCase(
    mongooseDoctorRepository,
    mongooseClinicRepository,
    mongooseDoctorClinicRepository
  );

const getDoctorClinicAvailabilityUseCase =
  new GetDoctorClinicAvailabilityUseCase(
    mongooseDoctorClinicRepository,
    getDoctorClinicAvailabilityService
  );

const getDoctorClinicAvailabilityByDateUseCase =
  new GetDoctorClinicAvailabilityByDateUseCase(
    mongooseDoctorRepository,
    mongooseClinicRepository,
    mongooseDoctorClinicRepository,
    mongooseDoctorClinicTokenRepository
  );
  
  const holdAppointmentUseCase = new HoldAppointmentUseCase(
    mongoosePatientRepository,
    mongooseDoctorRepository,
    mongooseClinicRepository,
    mongooseDoctorClinicRepository,
    mongooseDoctorClinicTokenRepository,
    mongooseDoctorClinicTokenSlotRepository
);


const createAppointmentOrderUseCase = new CreateAppointmentOrderUseCase(
  mongooseUserRepository,
  mongooseDoctorRepository,
  mongooseDoctorClinicRepository,
  mongooseDoctorClinicTokenRepository,
  mongooseDoctorClinicTokenSlotRepository,
  mongooseAppointmentRepository,
  razorpayService,
  paymentCreationService
);

const verifyAppointmentPaymentUseCase = new VerifyAppointmentPaymentUseCase(
  mongooseUserRepository,
  mongooseAppointmentRepository,
  mongooseDoctorClinicRepository,
  mongooseDoctorClinicTokenRepository,
  mongooseDoctorClinicTokenSlotRepository,
  mongoosePaymentRepository,
  razorpayService,
);

const getPatientAppointmentsUseCase = new GetPatientAppointmentsUseCase(
  mongoosePatientRepository,
  mongooseDoctorRepository,
  mongooseAppointmentRepository,
  appointmentListService
);

const getPatientAppointmentUseCase = new GetPatientAppointmentUseCase(
  mongooseAppointmentRepository,
  mongoosePatientRepository,
  mongooseDoctorRepository,
  mongooseClinicRepository,
  mongooseDoctorClinicTokenSlotRepository,
);

const getPatientPaymentsUseCase = new GetPatientPaymentsUseCase(
  mongoosePaymentRepository,
  mongooseAppointmentRepository,
  paymentSummaryService
);

export const patientDoctorClinicController = new DoctorClinicController(
  getDoctorClinicBookingOptionsUseCase,
  getDoctorClinicAvailabilityUseCase,
  getDoctorClinicAvailabilityByDateUseCase,
);

export const patientAppointmentController = new AppointmentController(
  holdAppointmentUseCase,
  createAppointmentOrderUseCase,
  verifyAppointmentPaymentUseCase,
  getPatientAppointmentsUseCase,
  getPatientAppointmentUseCase,
);

export const patientPaymentController = new PatientPaymentController(
  getPatientPaymentsUseCase,
);

