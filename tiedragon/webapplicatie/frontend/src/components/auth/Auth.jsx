import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Login from "../login/Login";
import Register from "../register/Register";

export default function Auth() {
  const [isRegister, setIsRegister] = useState(false);

  const handleLoginSuccess = (data) => {
    localStorage.setItem("username", data.username); 
    localStorage.setItem("role", data.role);  
    localStorage.setItem("token", data.token);
    
    if (data.role === "admin") {
    window.location.href = "/adminPage";
  } else {
    window.location.href = "/home";
  }
};

  const handleRegisterSuccess = (data) => {
    localStorage.setItem("token", data.token);
    window.location.href = "/home";
  };

  return (
    <div>
      <AnimatePresence mode="wait">
        {!isRegister ? (
          <motion.div
            key="login"
            initial={{ y: -100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 100, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Login
              onLoginSuccess={handleLoginSuccess}
              onRegister={() => setIsRegister(true)}
              onForgotPassword={() => window.location.href = "/forgotpassword"}
            />
          </motion.div>
        ) : (
          <motion.div
            key="register"
            initial={{ y: 100, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -100, opacity: 0 }}
            transition={{ duration: 0.5 }}
          >
            <Register
              onRegisterSuccess={handleRegisterSuccess}
              onBack={() => setIsRegister(false)}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
