const PROFILES_BASE = "/profiles";
const DOCTORS_BASE = "/doctors";
const DOCTOR_CLINICS_BASE = "/doctor-clinics";
const APPOINTMENTS_BASE = "/appointments";
const PAYMENTS_BASE = "/payments";
const SLOTS_BASE = "/slot";

export const PATIENT_ENDPOINTS = {
  PROFILES: {
    BASE: PROFILES_BASE,
    CREATE_ONE: PROFILES_BASE,
    FETCH_ONE: `${PROFILES_BASE}/:userId`,
    UPDATE_ONE: `${PROFILES_BASE}/:patientId`,
    ADDRESS: {
      UPDATE_ONE: `${PROFILES_BASE}/addresses/:ownerId`,
    },
    EMERGENCY_CONTACT: {
      UPDATE_ONE: `${PROFILES_BASE}/emergency-contact/:patientId`,
    },
    PROFILE_PICTURE: {
      UPDATE_ONE: `${PROFILES_BASE}/picture/p`,
    },
  },
  DOCTORS: {
    BASE: DOCTORS_BASE,
    FETCH_ALL: DOCTORS_BASE,
    FETCH_ONE: `${DOCTORS_BASE}/:doctorId`,
    FETCH_NEARBY: `${DOCTORS_BASE}/nearby`,
    BOOKING_INFO: {
      FETCH_ONE: `${DOCTORS_BASE}/:doctorId/booking-info`
    },
    SLOTS: {
      FETCH_ALL: `${DOCTORS_BASE}/:doctorClinicId/slots`,
      BOOK_ONE: `${DOCTORS_BASE}/:doctorClinicId/slots/:slotId`,
    },
  },
  DOCTOR_CLINICS: {
    BASE: DOCTOR_CLINICS_BASE,
    BOOKING_OPTIONS: `${DOCTOR_CLINICS_BASE}/:doctorClinicId/booking-options`,
    AVAILABILITY: `${DOCTOR_CLINICS_BASE}/:doctorClinicId/availability`,
    AVAILABILITY_BY_DATE: `${DOCTOR_CLINICS_BASE}/:doctorClinicId/availability/:date`,
  },
  APPOINTMENTS: {
    BASE: APPOINTMENTS_BASE,
    FETCH_ALL: APPOINTMENTS_BASE,
    FETCH_ONE: `${APPOINTMENTS_BASE}/:appointmentId`,
    RESERVE_TOKEN: `${APPOINTMENTS_BASE}/reserve-token`,
    CREATE_ORDER: `${APPOINTMENTS_BASE}/create-order`,
    VERIFY_ORDER: `${APPOINTMENTS_BASE}/verify-order`,
    CREATE: APPOINTMENTS_BASE,
  },
  PAYMENTS: {
    BASE: PAYMENTS_BASE,
    FETCH_ALL: PAYMENTS_BASE,
  },
  SLOTS: {
    HOLD_ONE: `${SLOTS_BASE}/:slotId/held`,
  },
};