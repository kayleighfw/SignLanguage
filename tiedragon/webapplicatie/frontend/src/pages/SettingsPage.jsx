import React, { useState } from "react";
import "./SettingsPage.css";
import Header from "../components/header/Header";

export default function Home() {
  const [selected, setSelected] = useState("Algemeen");

  const renderContent = () => {
    switch (selected) {
      case "Algemeen":
        return <div>Algemene instellingen komen hier.</div>;
      case "Toegankelijkheid":
        return (
          <div>
            <label className="high-contrast-label">
              High contrast mode
              <input
                type="checkbox"
                // checked={highContrast}
                // onChange={() => setHighContrast(!highContrast)}
              />
            </label>
          </div>
        );
      case "Account":
        return <div>Accountinstellingen komen hier.</div>;
      default:
        return null;
    }
  };

  return (
    <>
      <div className="header">
        <Header />
      </div>
      <div className="page">
        <div className="settings-container">
          <div className="settings-title">
            <h1>Instellingen</h1>
          </div>
          <div className="settings-main">
            <div className="settings-list">
              <ul>
                <li 
                  className={selected === "Algemeen" ? "settings-option selected" : "settings-option"}
                  onClick={() => setSelected("Algemeen")}
                >
                  Algemeen
                </li>
                <li
                  className={selected === "Toegankelijkheid" ? "settings-option selected" : "settings-option"}
                  onClick={() => setSelected("Toegankelijkheid")}
                >
                  Toegankelijkheid
                </li>
                <li
                  className={selected === "Account" ? "settings-option selected" : "settings-option"}
                  onClick={() => setSelected("Account")}
                >
                  Account
                </li>
              </ul>
            </div>
            <div className="settings-content">
              {renderContent()}
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
