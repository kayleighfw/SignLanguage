import { useState } from "react"; 
import "./Login.css";

export default function Login({ onLoginSuccess, onRegister, onForgotPassword }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:5188/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) throw new Error("Login mislukt");

      const data = await res.json();
      console.log("Login:", data);

      onLoginSuccess?.(data);
    } catch (err) {
      alert(err.message);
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
        <h1>Login</h1>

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
          <label htmlFor="password">Wachtwoord</label>
          <input
            id="password"
            type="password"
            placeholder="Typ hier..."
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <label className="wwVergeten-knop" onClick={onForgotPassword}>
          Wachtwoord vergeten?
        </label>

        <button className="inloggen-knop" onClick={handleLogin}>
          Inloggen
        </button>

        <div className="or-container">
          <span className="or-line"></span>
          <span className="or-text">OF</span>
          <span className="or-line"></span>
        </div>

        <div className="social-login">
          <img 
            src="/icons/google.svg" 
            alt="Login met Chrome" 
            className="chrome-icon"
          />
          <img 
            src="/icons/github.svg" 
            alt="Login met GitHub" 
            className="chrome-icon" 
            style={{ marginLeft: "15px" }} 
          />
        </div>

        <div className="register-row">
          <span className="nieuwe-gebruiker">Nieuwe gebruiker?</span>
          <span
            className="registreren-knop"
            onClick={onRegister}
          >
            Maak een account aan
          </span>
        </div>
      </div>
    </div>
  );
}
