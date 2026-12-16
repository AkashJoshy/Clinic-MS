import type { SubscriptionPlan } from "@/types/admin/subscription-plan/subscription-plan.types";

export const INITIAL_SUBSCRIPTIONS: SubscriptionPlan[] = [
  {
    id: "sub-basic-001",
    name: "Basic Solo Practice",
    tagline: "Essential tools for independent doctors",
    description:
      "Ideal for solo practitioners starting digital consultations, managing schedule slots, and electronic prescriptions.",
    price: 1499,
    currency: "INR",
    billingCycle: "MONTHLY",
    status: "ACTIVE",
    isPopular: false,
    badgeText: "Starter",
    colorTheme: "blue",
    activeSubscribersCount: 28,
    features: [
      {
        id: "f-1",
        name: "Up to 150 Patient Consultations / month",
        isIncluded: true,
      },
      {
        id: "f-2",
        name: "Standard Digital Prescription Generator",
        isIncluded: true,
      },
      {
        id: "f-3",
        name: "Schedule & Appointment Slot Management",
        isIncluded: true,
      },
      { id: "f-4", name: "Email Notifications & Reminders", isIncluded: true },
      {
        id: "f-5",
        name: "Basic Patient History & Vitals Record",
        isIncluded: true,
      },
      { id: "f-6", name: "Custom Clinic Branding", isIncluded: false },
      { id: "f-7", name: "Automated WhatsApp Alerts", isIncluded: false },
    ],
    createdAt: "2026-01-10",
  },
  {
    id: "sub-pro-002",
    name: "Professional Practice",
    tagline: "High-volume doctors seeking automation",
    description:
      "All-in-one suite with unlimited consultations, tele-health video calls, automated WhatsApp reminders, and payout analytics.",
    price: 3999,
    currency: "INR",
    billingCycle: "MONTHLY",
    status: "ACTIVE",
    isPopular: true,
    badgeText: "Most Popular",
    colorTheme: "emerald",
    activeSubscribersCount: 84,
    features: [
      {
        id: "f-201",
        name: "Unlimited Patient Consultations",
        isIncluded: true,
      },
      {
        id: "f-202",
        name: "Integrated HD Video Teleconsultations",
        isIncluded: true,
      },
      {
        id: "f-203",
        name: "Automated WhatsApp & SMS Reminders",
        isIncluded: true,
      },
      {
        id: "f-204",
        name: "Advanced EMR & Lab Report Archival",
        isIncluded: true,
      },
      {
        id: "f-205",
        name: "Revenue & Payout Analytics Dashboard",
        isIncluded: true,
      },
      { id: "f-206", name: "Priority 24/7 Support Hotline", isIncluded: true },
      { id: "f-207", name: "Multi-branch Management", isIncluded: false },
    ],
    createdAt: "2026-01-15",
  },
  {
    id: "sub-clinic-003",
    name: "Multi-Specialty Clinic",
    tagline: "Collaborative clinics with multiple physicians",
    description:
      "Empower your hospital or clinic team with multi-doctor profiles, shared reception desks, and branded prescription templates.",
    price: 8499,
    currency: "INR",
    billingCycle: "MONTHLY",
    status: "ACTIVE",
    isPopular: false,
    badgeText: "Best for Clinics",
    colorTheme: "purple",
    activeSubscribersCount: 19,
    features: [
      {
        id: "f-301",
        name: "Includes all Professional Practice features",
        isIncluded: true,
      },
      {
        id: "f-302",
        name: "Up to 6 Doctor Seats under One Clinic",
        isIncluded: true,
      },
      {
        id: "f-303",
        name: "Receptionist & Nurse Staff Access Roles",
        isIncluded: true,
      },
      {
        id: "f-304",
        name: "Custom Clinic Branding on Prescriptions & Invoices",
        isIncluded: true,
      },
      {
        id: "f-305",
        name: "Centralized Pharmacy & Billing Reports",
        isIncluded: true,
      },
      {
        id: "f-306",
        name: "Audit Logs & Compliance Export (NABH/HIPAA)",
        isIncluded: true,
      },
      {
        id: "f-307",
        name: "Dedicated Clinic Success Manager",
        isIncluded: true,
      },
    ],
    createdAt: "2026-02-01",
  },
  {
    id: "sub-enterprise-004",
    name: "Hospital Network Pro",
    tagline: "Custom enterprise healthcare networks",
    description:
      "Enterprise-grade infrastructure for hospital chains, multi-location clinics, and health maintenance organizations.",
    price: 19999,
    currency: "INR",
    billingCycle: "MONTHLY",
    status: "INACTIVE",
    isPopular: false,
    badgeText: "Enterprise",
    colorTheme: "amber",
    activeSubscribersCount: 4,
    features: [
      {
        id: "f-401",
        name: "Unlimited Doctor Seats & Clinic Branches",
        isIncluded: true,
      },
      {
        id: "f-402",
        name: "Custom Hospital ERP / HIS Bidirectional Sync",
        isIncluded: true,
      },
      {
        id: "f-403",
        name: "Dedicated Private Cloud Database",
        isIncluded: true,
      },
      { id: "f-404", name: "99.95% Guaranteed Uptime SLA", isIncluded: true },
      {
        id: "f-405",
        name: "White-label Patient Mobile Application",
        isIncluded: true,
      },
      {
        id: "f-406",
        name: "24/7 Dedicated Technical Account Executive",
        isIncluded: true,
      },
    ],
    createdAt: "2026-02-10",
  },
];
