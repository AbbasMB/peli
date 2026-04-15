import { useNavigate } from "react-router-dom";
import "../styles/home.css";

function Home() {
  const navigate = useNavigate();

  return (
    <div className="home-container">
      <div className="hero-section">
        <h1 className="hero-title">Velkommen til Peli</h1>
        <p className="hero-subtitle">
          Din ultimative destination for at udforske og samle dine yndlingsspil
        </p>
        <div className="hero-buttons">
          <button className="btn-primary" onClick={() => navigate("/games")}>
            Udforsk Spil
          </button>
        </div>
      </div>

      <div className="features-section">
        <h2>Hvad kan du her?</h2>
        <div className="features-grid">
          <div className="feature-card">
            <div className="feature-icon">🎮</div>
            <h3>Udforsk Spil</h3>
            <p>
              Browse gennem et omfattende bibliotek af spil med detaljerede
              informationer
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">⭐</div>
            <h3>Gem Favoritter</h3>
            <p>
              Opret din egen samling af favoritspil og hold styr på dine
              must-plays
            </p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🔍</div>
            <h3>Detaljer</h3>
            <p>
              Få adgang til udgivelsesdatoer, genrer og meget mere om hvert spil
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Home;
