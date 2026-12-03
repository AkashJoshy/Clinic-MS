import { Button } from "@/components/ui/button";
import { useAuthToken, useAuthStore } from "../../store/auth/index";
import { Link } from "react-router-dom";

const Dashboard = () => {
  const token = useAuthToken("patient");
  const { logout } = useAuthStore()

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
    </div>
  );
};

export default Dashboard;
