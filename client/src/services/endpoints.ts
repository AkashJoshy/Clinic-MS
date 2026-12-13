export const ENDPOINTS = {
  AUTH: {
    LOGIN: "/auth/login",
    REGISTER: "/auth/register",
    VERIFY_EMAIL: "/auth/verify-email",
    RESEND_OTP: "/auth/resend-otp",
    ADMIN_LOGIN: "/auth/admin/login",
    DOCTOR_LOGIN: "/auth/doctor/login",
    FORGOT_PASSWORD: "/auth/forgot-password",
    FORGOT_DOCTOR_PASSWORD: "/auth/doctor/forgot-password",
    FORGOT_ADMIN_PASSWORD: "/auth/admin/forgot-password",
    RESET_PASSWORD: "/auth/reset-password",
    RESET_DOCTOR_PASSWORD: "/auth/doctor/reset-password",
    RESET_ADMIN_PASSWORD: "/auth/admin/reset-password",
    CHANGE_DOCTOR_PASSWORD: (userId: string) => `/auth/doctor/${userId}/change-password`,
    REFRESH_TOKEN: "/auth/refresh",
    LOGOUT: "/auth/logout",
    GOOGLE: "/auth/google",
    GOOGLE_CALLBACK: "/auth/google/callback",
  },
  ADMIN: {
    UPDATE_USER_DETAILS: "/admin/profile",
    ADD_DEPARTMENT: "/admin/departments",
    DEPARTMENTS: "/admin/departments",
    DOCTORS: "/admin/doctors",
    PATIENTS: "/admin/patients",
    SUBSCRIPTION: "/admin/subscriptions",
    PLATFORM_SETTINGS: "/admin/platform-settings",
    CREATE_COLOR_PALETTE: "/admin/color-palette",
    GET_ALL_COLOR_PALETTES: "/admin/color-palette",
    DEPARTMENT_DISTRIBUTION: "/admin/dashboard/department-distribution",
    DASHBOARD_STATS: "/admin/dashboard/stats",
    UPDATE_ADDRESS: (ownerId: string) => `/admin/addresses/${ownerId}`,
    EDIT_COLOR_PALETTE: (id: string) => `/admin/color-palette/${id}`,
    TOGGLE_COLOR_PALETTE: (id: string) => `/admin/color-palette/${id}/status`,
    MAKE_DEFAULT_COLOR_PALETTE: (id: string) =>
      `/admin/color-palette/${id}/default`,
    UPDATE_SUBSCRIPTION: (planId: string) => `/admin/subscriptions/${planId}`,
    UPDATE_SUBSCRIPTION_STATUS: (planId: string) =>
      `/admin/subscriptions/${planId}/status`,
    DOCTOR: (doctorId: string) => `/admin/doctors/${doctorId}`,
    UPDATE_DOCTOR: (doctorId: string) => `/admin/doctors/${doctorId}`,
    VERIFY_DOCTOR_DOCUMENT: (doctorId: string) =>
      `/admin/doctors/${doctorId}/verify`,
    APPROVE_DOCTOR: (doctorId: string) => `/admin/doctors/${doctorId}/approve`,
    REJECT_DOCTOR: (doctorId: string) => `/admin/doctors/${doctorId}/reject`,
    DEPARTMENT: (id: string) => `/admin/departments/${id}`,
    UPDATE_CLINIC_STATUS: (clinicId: string) => `/admin/clinics/${clinicId}`,
    VERIFY_CLINIC_DOCUMENT: (clinicId: string) =>
      `/admin/clinic/${clinicId}/verify`,
    PATIENT: (patientId: string) => `/admin/patients/${patientId}`,
  },
  PATIENT: {
    CREATE_PROFILE: `/patient/profiles`,
    DOCTORS: `/patient/doctors`,
    DOCTOR_BOOOKING_INFO: (doctorId: string) => `/patient/doctors/${doctorId}/booking-info`,
    PROFILES: (userId: string) => `/patient/profiles/${userId}`,
    UPDATE_PROFILE: (patientId: string) => `/patient/profiles/${patientId}`,
    UPDATE_PROFILE_PICTURE: () => `/patient/profiles/picture/p`,
    UPDATE_ADDRESS: (onwerId: string) =>
      `/patient/profiles/addressess/${onwerId}`,
    UPDATE_EMERGENCY_CONTACT: (patientId: string) =>
      `/patient/profiles/emergency-contact/${patientId}`,
    RESERVE_TOKEN: `/patient/appointments/reserve-token`,
    CREATE_APPOINTMENT_ORDER: `/patient/appointments/create-order`,
    VERIFY_APPOINTMENT_PAYMENT: `/patient/appointments/verify-order`,
    DOCTOR_CLINIC_BOOKING_OPTIONS: (doctorClinicId: string) =>
      `/patient/doctor-clinics/${doctorClinicId}/booking-options`,
    DOCTOR_CLINIC_AVAILABILITY: (doctorClinicId: string, mode?: string) =>
      `/patient/doctor-clinics/${doctorClinicId}/availability${mode ? `?mode=${mode}` : ""}`,
    DOCTOR_CLINIC_AVAILABILITY_BY_DATE: (
      doctorClinicId: string,
      date: string,
      mode?: string,
    ) =>
      `/patient/doctor-clinics/${doctorClinicId}/availability/${date}${mode ? `?mode=${mode}` : ""}`,
    HOLD_APPOINTMENT: `/patient/appointments/hold`,
    CREATE_APPOINTMENT: `/patient/appointments`,
    APPOINTMENTS: `/patient/appointments`,
    APPOINTMENT_DETAILS: (appointmentId: string) =>
      `/patient/appointments/${appointmentId}`,
    PAYMENTS: `/patient/payments`,
  },
  COMMON: {
    DEPARTMENTS: `/common/departments`,
    PLATFORM_DATA: `/common/platform-data`,
    CREATE_WALLET_TOPUP_ORDER: `/common/wallet/top-up/orders`,
    VERIFY_WALLET_TOPUP_ORDER: `/common/wallet/top-up/orders/verify`,
    GET_WALLET: (ownerId: string) => `/common/wallet/${ownerId}`,
    GET_WALLET_BALANCE: (ownerId: string) =>
      `/common/wallet/${ownerId}/balance`,
    GET_WALLET_TRANSACTIONS: (ownerId: string) =>
      `/common/wallet/${ownerId}/transactions`,
  },
  DOCTOR: {
    REGISTER: `/auth/doctor/register`,
    DASHBOARD_OVERVIEW: `/doctor/dashboard/overview`,
    SUBSCRIPTION_OVERVIEW: `/doctor/subscriptions/overview`,
    SUBSCRIPTION_HISTORY: `/doctor/subscriptions/history`,
    BUY_SUBSCRIPTION_WITH_WALLET: `/doctor/subscriptions/purchase/wallet`,
    BUY_SUBSCRIPTION_WITH_RAZORPAY: `/doctor/subscriptions/purchase/razorpay`,
    VERIFY_SUBSCRIPTION_RAZORPAY: `/doctor/subscriptions/purchase/razorpay/verify`,
    GET_KYC_DETAILS: `/doctor/kyc`,
    UPDATE_PAN_DETAILS: `/doctor/kyc/pan`,
    UPDATE_BANK_DETAILS: `/doctor/kyc/bank`,
    UPDATE_AADHAAR_DETAILS: `/doctor/kyc/aadhaar`,
    UPDATE_PERSONAL_DETAILS: `/doctor/personal-details`,
    GET_DOCTOR_SETTINGS: `/doctor/doctor-settings/`,
    UPDATE_DOCTOR_SETTINGS: `/doctor/doctor-settings/`,
    CALENDAR_SLOTS_BY_DATE: (from: Date, to: Date) =>
      `/doctor/calendar/slots?from=${encodeURIComponent(from.toISOString())}&to=${encodeURIComponent(to.toISOString())}`,
    SUBSCRIPTION_UPGRADE_OPTIONS: (doctorId: string) =>
      `/doctor/subscriptions/${doctorId}/upgrade-options`,
    CANCEL_SUBSCRIPTION: (planId: string) =>
      `/doctor/subscriptions/${planId}/cancel`,
    PROFILE: (userId: string) => `/doctor/profile/${userId}`,
    PROFESSIONAL_DETAILS: (userId: string) =>
      `/doctor/${userId}/professional-details`,
    CONSULTATION_DETAILS: (userId: string) =>
      `/doctor/${userId}/consultation-details`,
    UPDATE_ADDRESS: (onwerId: string) => `/doctor/addressess/${onwerId}`,
    UPDATE_PROFILE_PICTURE: () => `/doctor/profile-picture`,
    REAPPLICATION_DETAILS: (token: string) =>
      `/doctor/reapplications/token/${token}`,
    GENERATE_SLOTS: (doctorClinicId: string) =>
      `/doctor/clinics/${doctorClinicId}/slots/generate`,
    CONFIRM_SLOTS: (doctorClinicId: string) =>
      `/doctor/clinics/${doctorClinicId}/slots/confirm`,
    UPDATE_SCHEDULE: `/doctor/schedule`,
    APPOINTMENTS: `/doctor/appointments`,
    APPOINTMENT_DETAILS: (appointmentId: string) =>
      `/doctor/appointments/${appointmentId}`,
    CONFIRM_APPOINTMENT: (appointmentId: string) =>
      `/doctor/appointments/${appointmentId}/confirm`,
    REJECT_APPOINTMENT: (appointmentId: string) =>
      `/doctor/appointments/${appointmentId}/reject`,
    CANCEL_APPOINTMENT: (appointmentId: string) =>
      `/doctor/appointments/${appointmentId}/cancel`,
  },
};
