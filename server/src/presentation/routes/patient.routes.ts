import { Router } from "express";
import { PATIENT_ENDPOINTS } from "../endpoints/patient.endpoints.ts";
import { authenticateUser } from "../middlewares/authenticate-user.middleware.ts";
import { authorizeUser } from "../middlewares/authorize-user.middleware.ts";
import { profileupload } from "../middlewares/upload.middleware.ts";
import {
  createPatientProfileSchema,
  updatePersonalDetailsSchema,
} from "../schemas/patient/patient.schema.ts";
import { validate } from "../middlewares/validate.middleware.ts";
import {
  updateAddressSchema,
  updatePersonalProfilePictureSchema,
} from "../schemas/shared/shared.schema.ts";
import { validateFile } from "../middlewares/validate-file.middleware.ts";
import { updatePatientEmergencyContactSchema } from "../schemas/patient/profile.schema.ts";
import {
  patientController,
  patientDoctorController,
  patientDoctorClinicController,
  patientAppointmentController,
  patientPaymentController,
} from "../../container/modules/patient.modules.ts";

const router = Router();

// Routes
router.get(
  PATIENT_ENDPOINTS["PROFILES"]["FETCH_ONE"],
  authenticateUser,
  authorizeUser,
  async (req, res, next) => {
    await patientController.getProfiles(req, res, next);
  },
);

router.post(
  PATIENT_ENDPOINTS["PROFILES"]["CREATE_ONE"],
  authenticateUser,
  authorizeUser,
  validate(createPatientProfileSchema),
  async (req, res, next) => {
    await patientController.createProfile(req, res, next);
  },
);

router.patch(
  PATIENT_ENDPOINTS["PROFILES"]["UPDATE_ONE"],
  authenticateUser,
  authorizeUser,
  validate(updatePersonalDetailsSchema),
  async (req, res, next) => {
    await patientController.updateProfile(req, res, next);
  },
);

router.patch(
  PATIENT_ENDPOINTS["PROFILES"]["ADDRESS"]["UPDATE_ONE"],
  authenticateUser,
  authorizeUser,
  validate(updateAddressSchema),
  async (req, res, next) => {
    await patientController.updateAddress(req, res, next);
  },
);

router.patch(
  PATIENT_ENDPOINTS["PROFILES"]["EMERGENCY_CONTACT"]["UPDATE_ONE"],
  authenticateUser,
  authorizeUser,
  validate(updatePatientEmergencyContactSchema),
  async (req, res, next) => {
    await patientController.updateProfileEmergencyContact(req, res, next);
  },
);

router.patch(
  PATIENT_ENDPOINTS["PROFILES"]["PROFILE_PICTURE"]["UPDATE_ONE"],
  authenticateUser,
  authorizeUser,
  profileupload,
  validateFile(updatePersonalProfilePictureSchema),
  async (req, res, next) => {
    await patientController.updateProfilePicture(req, res, next);
  },
);

router.get(
  PATIENT_ENDPOINTS["DOCTORS"]["FETCH_ALL"],
  authenticateUser,
  authorizeUser,
  async (req, res, next) => {
    await patientDoctorController.getAll(req, res, next);
  },
);

router.get(
  PATIENT_ENDPOINTS["DOCTORS"]["BOOKING_INFO"]["FETCH_ONE"],
  authenticateUser,
  authorizeUser,
  async (req, res, next) => {
    await patientDoctorController.getBookingInfo(req, res, next);
  },
);

router.get(
  PATIENT_ENDPOINTS["DOCTOR_CLINICS"]["BOOKING_OPTIONS"],
  authenticateUser,
  authorizeUser,
  async (req, res, next) => {
    await patientDoctorClinicController.getBookingOptions(req, res, next);
  },
);

router.get(
  PATIENT_ENDPOINTS["DOCTOR_CLINICS"]["AVAILABILITY"],
  authenticateUser,
  authorizeUser,
  async (req, res, next) => {
    await patientDoctorClinicController.getAvailability(req, res, next);
  },
);

router.get(
  PATIENT_ENDPOINTS["DOCTOR_CLINICS"]["AVAILABILITY_BY_DATE"],
  authenticateUser,
  authorizeUser,
  async (req, res, next) => {
    await patientDoctorClinicController.getAvailabilityByDate(req, res, next);
  },
);

router.get(
  PATIENT_ENDPOINTS["APPOINTMENTS"]["FETCH_ALL"],
  authenticateUser,
  authorizeUser,
  async (req, res, next) => {
    await patientAppointmentController.getAll(req, res, next);
  },
);

router.get(
  PATIENT_ENDPOINTS["APPOINTMENTS"]["FETCH_ONE"],
  authenticateUser,
  authorizeUser,
  async (req, res, next) => {
    await patientAppointmentController.getOne(req, res, next);
  },
);

router.post(
  PATIENT_ENDPOINTS["APPOINTMENTS"]["RESERVE_TOKEN"],
  authenticateUser,
  authorizeUser,
  async (req, res, next) => {
    await patientAppointmentController.hold(req, res, next);
  },
);

router.post(
  PATIENT_ENDPOINTS["APPOINTMENTS"]["CREATE_ORDER"],
  authenticateUser,
  authorizeUser,
  async (req, res, next) => {
    await patientAppointmentController.createOrder(req, res, next);
  },
);

router.post(
  PATIENT_ENDPOINTS["APPOINTMENTS"]["VERIFY_ORDER"],
  authenticateUser,
  authorizeUser,
  async (req, res, next) => {
    await patientAppointmentController.verifyOrder(req, res, next);
  },
);

router.get(
  PATIENT_ENDPOINTS["PAYMENTS"]["FETCH_ALL"],
  authenticateUser,
  authorizeUser,
  async (req, res, next) => {
    await patientPaymentController.getAll(req, res, next);
  },
);

export default router;
