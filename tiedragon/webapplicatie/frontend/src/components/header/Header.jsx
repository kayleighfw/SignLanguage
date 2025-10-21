import { useState, useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import './Header.css';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const profileRef = useRef(null);
  const navigate = useNavigate();
  const toggleMenu = () => setMenuOpen(!menuOpen);
  const handleLogout = () => { alert("Uitloggen..."); setMenuOpen(false); };
  const handleSettings = () => { alert("Naar instellingen..."); setMenuOpen(false); };

  const handleLogout = () => {
    alert("Uitloggen...");
    setMenuOpen(false);
  };

  const handleSettings = () => {
    navigate("/settings")
    setMenuOpen(false);
  };
  
  const handleTranslate = () => {
    navigate("/webcam");
  }

  useEffect(() => {
    function handleClickOutside(event) {
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }
    if (menuOpen) {
      document.addEventListener("mousedown", handleClickOutside);
    } else {
      document.removeEventListener("mousedown", handleClickOutside);
    }
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [menuOpen]);

  return (
    <div className="header">
      <div className="header-left">
        <div className="logoText">TIEDRAGON</div>
      </div>

      <div className="header-center">
        <nav className="navMenu">
          <div className="navItem">OVER ONS</div>
          <div className="navItem" onClick={handleTranslate}>VERTALEN</div>
          <div className="navItem">CONTACT</div>
        </nav>
      </div>

      <div className="header-right">
        <div className="profile" ref={profileRef}>
          <img
            src="/icons/user.png"
            alt="profielfoto"
            className="profilePicture"
            onClick={toggleMenu}
          />
          {menuOpen && (
            <div className="profileMenu">
              <div className="menuItem" onClick={handleSettings}>
                <img src="/icons/settings.svg" alt="instellingen" className="menuIcon" />
                Instellingen
              </div>
              <div className="menuItem" onClick={handleLogout}>
                <img src="/icons/logout.svg" alt="uitloggen" className="menuIcon" />
                Uitloggen
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
