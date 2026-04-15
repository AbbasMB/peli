import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { authService } from "../services/authService";
import "../styles/login.css";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    if (password.length < 4) {
      setError("Password skal være mindst 4 tegn");
      return;
    }

    try {
      await authService.register(username, password);
      navigate("/games");
      window.location.reload(); // Reload for at hente brugerens favoritter
    } catch {
      setError("Brugernavn er allerede i brug");
    }
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h1>Opret bruger</h1>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Brugernavn</label>
            <input
              type="text"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              placeholder="Vælg et brugernavn"
              required
            />
          </div>

          <div className="form-group">
            <label>Password</label>
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Vælg et password"
              required
            />
          </div>

          {error && <div className="error-message">{error}</div>}

          <button type="submit" className="login-button">
            Opret bruger
          </button>
        </form>

        <p className="register-link">
          Har du allerede en bruger? <Link to="/login">Log ind her</Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
