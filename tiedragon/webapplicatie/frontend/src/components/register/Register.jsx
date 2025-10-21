import { useState } from "react";
import "./Register.css";

export default function Register({ onRegisterSuccess, onBack }) {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState(""); 
  const [error, setError] = useState("");
  const [passwordStrength, setPasswordStrength] = useState("");
  const [strengthValue, setStrengthValue] = useState(0);

  const checkPasswordStrength = (pwd) => {
    if (!pwd) {
      setStrengthValue(0);
      return "";
    }
    let strength = 0;
    if (pwd.length >= 8) strength++;
    if (/[A-Z]/.test(pwd)) strength++;
    if (/[0-9]/.test(pwd)) strength++;
    if (/[\W]/.test(pwd)) strength++;

    const value = (strength / 4) * 100;
    setStrengthValue(value);

    if (strength <= 1) return "Zwak";
    if (strength === 2) return "Gemiddeld";
    if (strength >= 3) return "Sterk";
  };

  const handleRegister = async () => {
    if (password !== confirmPassword) {
      setError("Wachtwoorden komen niet overeen");
      return;
    }

    try {
      const res = await fetch("http://localhost:5188/api/auth/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, email, password, confirmPassword }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Registratie mislukt");
        return;
      }

      alert(data.message || "User registered");
      onRegisterSuccess?.(data);
    } catch (err) {
      alert(err.message || "Er is iets misgegaan");
    }
  };

  return (
    <div className="login-page">
      <h1 className="side-text">Tiedragon.</h1>

      <div className="side-image-wrapper">
        <img src="/icons/dragon.svg" alt="Illustratie" className="side-image" />
      </div>

      <div className="login-container">
        <img src="/icons/logo.svg" alt="Tiedragon Logo" className="small-logo" />
        <h1>Registreer</h1>

        <div className="input-group">
          <label htmlFor="username">Gebruikersnaam</label>
          <input
            id="username"
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>

        <div className="input-group">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            type="text"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="input-group-row">
          <div className="input-group">
            <label htmlFor="password">Wachtwoord</label>
            <input
              id="password"
              type="password" 
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setPasswordStrength(checkPasswordStrength(e.target.value));
              }}
            />
            {password && (
              <div className="password-strength-container">
                <div
                  className="password-strength-bar flowing shimmer"
                  style={{
                    width: `${strengthValue}%`,
                    background: passwordStrength === "Zwak"
                      ? "linear-gradient(270deg, #ff4d4d, #ff6666, #ff4d4d)"
                      : passwordStrength === "Gemiddeld"
                      ? "linear-gradient(270deg, #ffa500, #ffb84d, #ffa500)"
                      : "linear-gradient(270deg, #00c853, #4dff88, #00c853)"
                  }}
                />
                <span className="password-strength-text">{passwordStrength}</span>
              </div>
            )}
          </div>

          <div className="input-group">
            <label htmlFor="confirmPassword">Herhaal Wachtwoord</label>
            <input
              id="confirmPassword"
              type="password" 
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>
        </div>

        {error && <div className="error-message">{error}</div>}

        <button className="inloggen-knop" onClick={handleRegister}>
          Registreren
        </button>

        <div className="register-row">
          <span className="nieuwe-gebruiker">Al een account?</span>
          <span className="registreren-knop" onClick={onBack}>
            Terug naar login
          </span>
        </div>
      </div>
    </div>
  );
}
