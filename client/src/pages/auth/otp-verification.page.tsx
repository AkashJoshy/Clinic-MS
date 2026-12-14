import OTPForm from "@/components/shared/auth/otp-form.shared";
import { OTP_VERIFICATION_DETAILS } from "@/data/otp.data";
import type { Role } from "@/types/shared/auth.types";
import { useLocation, useNavigate } from "react-router-dom";

const OTPVerification = ({ role }: { role: Role }) => {
  const location = useLocation();
  let backRoute =
    role === "ADMIN" ? "/admin" : role === "DOCTOR" ? "/doctor" : "/login";

  console.log(`Location: `);
  console.log(location);

  return (
    <div className="min-h-screen flex flex-col md:flex-row">
      <OTPForm
        otpDetails={OTP_VERIFICATION_DETAILS}
        otpEmail={location.state.email}
        role={role}
        backRoute={backRoute}
      />
    </div>
  );
};

export default OTPVerification;
