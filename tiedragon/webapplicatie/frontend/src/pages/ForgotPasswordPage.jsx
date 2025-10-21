import { useNavigate } from "react-router-dom";
import ForgotPassword from "../components/forgotPassword/ForgotPassword";

export default function ForgotPasswordPage() {
  const navigate = useNavigate();

  const handleSuccess = (data) => {
    // eventueel automatisch inloggen
    localStorage.setItem("token", data.token);
    navigate("/home");
  };

  return (
    <ForgotPassword
      onForgotPasswordSuccess={handleSuccess}
      onBack={() => navigate("/")}
    />
  );
}
