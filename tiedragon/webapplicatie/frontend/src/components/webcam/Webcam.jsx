import { useEffect } from "react";
import { useNavigate } from "react-router-dom";
import HandTracker from "../camera/HandTracker";
import TranslationField from "../home/TranslationField";
import Header from "../header/Header";
import "./Webcam.css";

export default function Webcam() {
  const navigate = useNavigate();

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role === "admin") navigate("/adminPage");
  }, [navigate]);

  return (
    <>
      <Header />

      <div className="page">
        <div className="left">
          <div className="webcam-wrapper">
            <img
              src="/design/webcam3.svg"
              alt="Webcam placeholder"
              className="webcam-placeholder"
            />
            <div className="handtracker-overlay">
              <HandTracker />
            </div>
          </div>
        </div>
        <div className="right">
          <TranslationField />
        </div>
      </div>
    </>
  );
}
