import { useState } from "react";
import "./ForgotPassword.css"; // eigen CSS

export default function ForgotPassword({ onBack }) {
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState("");
  const [username, setUsername] = useState("");
  const [code, setCode] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const handleSendCode = async () => {
    try {
      const res = await fetch("http://localhost:5188/api/auth/forgot", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) {
        const data = await res.json();
        alert(data.message || "Kan reset code niet versturen");
        return;
      }

      alert("Reset code verstuurd naar je e-mail!");
      setStep(2);
    } catch (err) {
      alert(err.message || "Er is iets misgegaan");
    }
  };

  const handleResetPassword = async () => {
    if (password !== confirmPassword) {
      alert("Wachtwoorden komen niet overeen");
      return;
    }

    try {
      const res = await fetch("http://localhost:5188/api/auth/resetWithCode", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, code, newPassword: password }),
      });

      const data = await res.json();

      if (!res.ok) {
        alert(data.message || "Wachtwoord resetten mislukt");
        return;
      }

      alert(data.message || "Wachtwoord succesvol gereset!");
      onBack();
    } catch (err) {
      alert(err.message || "Er is iets misgegaan");
    }
  };

  return (
    <div className="forgot-container">
      <h1>Wachtwoord vergeten</h1>

      {step === 1 && (
        <>
          <div className="input-group">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="text"
              placeholder="Typ hier..."
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>

          <button className="reset-button" onClick={handleSendCode}>
            Verstuur reset code
          </button>
        </>
      )}

      {step === 2 && (
        <>
          <div className="input-group">
            <label htmlFor="username">Gebruikersnaam</label>
            <input
              id="username"
              type="text"
              placeholder="Typ hier..."
              value={username}
              onChange={(e) => setUsername(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="code">Code uit e-mail</label>
            <input
              id="code"
              type="text"
              placeholder="Typ hier..."
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="password">Nieuw wachtwoord</label>
            <input
              id="password"
              type="password"
              placeholder="Typ hier..."
              value={password}
              onChange={(e) => setPassword(e.target.value)}
            />
          </div>

          <div className="input-group">
            <label htmlFor="confirmPassword">Wachtwoord bevestigen</label>
            <input
              id="confirmPassword"
              type="password"
              placeholder="Typ hier..."
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
            />
          </div>

          <button className="reset-button" onClick={handleResetPassword}>
            Wachtwoord resetten
          </button>
        </>
      )}

      <div className="back-button" onClick={onBack}>
        Terug naar login
      </div>
    </div>
  );
}
