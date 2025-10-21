import { useEffect, useRef } from "react";
import { useNavigate } from "react-router-dom";
import Header from "../components/header/Header"; 
import "./Home.css";

export default function Home() {
  const navigate = useNavigate();
  const canvasRef = useRef(null);

  useEffect(() => {
    const role = localStorage.getItem("role");
    if (role === "admin") {
      navigate("/adminPage"); 
    }
  }, [navigate]);

  return (
    <div className="home-container">
      <canvas ref={canvasRef} className="bgCanvas"></canvas>
      <Header />

      <div className="top-center-box">
        <div className="welcome-text">
          <h1>Welkom bij TieDragon</h1>
          <p>Vind hier informatie over slechthorenden en de maatschappij. Begin gelijk met vertalen van uw gebaren door 1 klik op de knop hieronder!</p>
          <button 
            className="cta-button"
            onClick={() => navigate("/webcamPage")}
          >
            KLIK HIER OM TE BEGINNEN MET VERTALEN
          </button>
        </div>
      </div>

      <img 
        src="/icons/happydragon.svg" 
        alt="Happy Dragon" 
        className="dragon-image" 
      />

      <div className="bottom-left-label">
        <span>Gebaren talen &gt;</span>
      </div>

      <div className="bottom-left-square">
        <div className="bottom-square-text">
          Nederlandse<br />
          Gebaren<br />
          Taal
        </div>
        <img 
          src="/design/person.svg" 
          alt="Person" 
          className="bottom-square-image" 
        />
      </div>

      <div className="bottom-left-square second-square">
        <div className="bottom-square-text">
          Klik hier<br />
          voor<br />
          meer
        </div>
        <img 
          src="/design/hello.svg" 
          alt="Hello" 
          className="bottom-square-image" 
        />
      </div>

      <div className="faq-text">
        Veelgestelde vragen &gt;
      </div>

      <div className="faq-boxes">
        <div className="faq-box">
          <img src="/icons/search.svg" alt="Search" />
          Wat is het project?
        </div>
        <div className="faq-box">
          <img src="/icons/search.svg" alt="Search" />
          Wat vind ik hier?
        </div>
        <div className="faq-box">
          <img src="/icons/search.svg" alt="Search" />
          Hoe gebruik ik het?
        </div>
      </div>

      <div className="faq-right-squares">
        <div className="faq-square">
          <img src="/icons/girl.svg" alt="Afbeelding 1" className="faq-square-image" />
        </div>
        <div className="faq-square">
          <img src="/icons/homepagedragon.svg" alt="Afbeelding 2" className="faq-square-image" />
        </div>
      </div>

      <div className="faq-thin-boxes">
        <div className="faq-thin-box">
          <p><strong>SDG 10 – Ongelijkheid verminderen:</strong><br/>
          Gelijke toegang tot communicatie voor doven en slechthorenden.</p>
        </div>

        <div className="faq-thin-box">
          <p><strong>SDG 4 – Kwaliteitsonderwijs:</strong><br/>
          De technologie kan ingezet worden in het onderwijs en voor gebarentaaltraining.</p>
        </div>

        <div className="faq-thin-box">
          <p><strong>SDG 9 – Industrie, innovatie en infrastructuur:</strong><br/>
          ICT-oplossingen bieden om communicatie/toegankelijkheid te verbeteren.</p>
        </div>
      </div>

      <svg
        className="home-waves"
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 1440 320"
      >
        <path
          d="M0,224L48,213.3C96,203,192,181,288,154.7C384,128,480,96,576,96C672,96,768,128,864,160C960,192,1056,224,1152,224C1248,224,1344,192,1392,176L1440,160L1440,320L0,320Z"
          fill="rgba(43, 54, 63, 0.3)"
        ></path>
        <path
          d="M0,256L48,240C96,224,192,192,288,160C384,128,480,128,576,144C672,160,768,192,864,192C960,192,1056,160,1152,144C1248,128,1344,128,1392,128L1440,128L1440,320L0,320Z"
          fill="rgba(43, 54, 63, 0.2)"
        ></path>
        <path
          d="M0,288L48,272C96,256,192,224,288,192C384,160,480,160,576,176C672,192,768,224,864,224C960,224,1056,192,1152,176C1248,160,1344,160,1392,160L1440,160L1440,320L0,320Z"
          fill="rgba(43, 54, 63, 0.1)"
        ></path>
      </svg>

    </div>
  );
}
