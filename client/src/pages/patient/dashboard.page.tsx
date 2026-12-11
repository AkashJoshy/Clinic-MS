import { Button } from "@/components/ui/button";
import { useAuthToken, useAuthStore } from "../../store/auth/index";
import { Link } from "react-router-dom";
import { BookingConfirmationView } from "@/components/shared/patient/book-appointment";
import type { BookingDoctorClinic } from "@/types/booking.types";
import type { AppointmentConfirmationData } from "@/types/patient";

const Dashboard = () => {
  const token = useAuthToken("patient");
  const { logout } = useAuthStore()

const mockBookingConfirmationViewProps = {
  confirmation: {
    appointmentId: "APT-20261210-001",
    tokenNumber: "TKN-024",
    doctorName: "Dr. Rahul Menon",
    specialization: "Cardiology",
    clinicName: "Health First Medical Centre",
    date: "2026-12-15",
    mode: "OFFLINE",
    fee: 750,
    paymentId: "PAY-20261210-001",
    status: "CONFIRMED",
    bookingTime: "2026-12-10T18:45:00.000Z",
  },

  doctor: {
    id: "doc_001",
    name: "Dr. Rahul Menon",
    qualification: "MBBS, MD (General Medicine), DM (Cardiology)",
    specialization: "Cardiology",
    department: "Cardiology",
    experience: 12,
    rating: 4.8,
    reviewCount: 245,
    hospital: "Health First Medical Centre",
    location: "MG Road, Ernakulam, Kochi, Kerala",
    image: "https://randomuser.me/api/portraits/men/45.jpg",
    about:
      "Dr. Rahul Menon is an experienced cardiologist specializing in preventive cardiology, heart disease management, and cardiovascular health. He is committed to providing personalized patient care using evidence-based treatment approaches.",
    onlineFee: 500,
    offlineFee: 750,
    availableDateIndices: [0, 1, 2, 4, 5],
    timeSlots: [
      "09:00 AM",
      "09:30 AM",
      "10:00 AM",
      "10:30 AM",
      "11:00 AM",
      "02:00 PM",
      "02:30 PM",
      "03:00 PM",
    ],
    clinics: [
      {
        id: "dc_001",
        clinicId: "clinic_001",
        name: "Health First Medical Centre",
        mode: "OFFLINE",
        consultationFee: 750,
        timeZone: "Asia/Kolkata",
        isActive: true,
        status: "ACTIVE",
        address: "MG Road, Ernakulam, Kochi, Kerala",
      },
      {
        id: "dc_002",
        clinicId: "clinic_002",
        name: "City Care Clinic",
        mode: "BOTH",
        consultationFee: 600,
        timeZone: "Asia/Kolkata",
        isActive: true,
        status: "ACTIVE",
        address: "Palarivattom, Kochi, Kerala",
      },
      {
        id: "dc_003",
        name: "Online Consultation",
        mode: "ONLINE",
        consultationFee: 500,
        timeZone: "Asia/Kolkata",
        isActive: true,
        status: "ACTIVE",
      },
    ],
  },

  onBookAnother: () => {
    console.log("Book another appointment");
  },

  onGoToMyBookings: () => {
    console.log("Navigate to my bookings");
  },

  primaryColor: "#1DC465",
};



  return (
    <div>
      <h1>Dashboard</h1>

      <h2>
        <Link to={`/patient/book-appointment/6a6e5129a081e853ef4f98df`}>Doctor Book Appointment Page</Link>
      </h2>

      {token ? <Button onClick={() => {
        logout("patient")
        window.location.href = "/login"
      }}  >LOGOUT</Button> : <Button>LOGIN</Button>}

      <BookingConfirmationView
                  confirmation={mockBookingConfirmationViewProps.confirmation!}
                  doctor={mockBookingConfirmationViewProps.doctor}
                  onBookAnother={mockBookingConfirmationViewProps.onBookAnother}
                  onGoToMyBookings={mockBookingConfirmationViewProps.onGoToMyBookings}
                  primaryColor={mockBookingConfirmationViewProps.primaryColor}
                />

    </div>
  );
};

export default Dashboard;
