import ForgotPasswordForm from "@/components/shared/auth/forgot-password-form.shared";
import type { Role, RouteRoleProps } from "@/types/shared/auth.types";

const ForgotPasswordPage = ({ role }: { role: Role }) => {
  return (
    <div>
      <ForgotPasswordForm role={role} />
    </div>
  );
};

export default ForgotPasswordPage;
