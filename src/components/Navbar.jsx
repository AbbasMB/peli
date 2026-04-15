// EKSAMEN: Q1 (React Router Link)

import { Link, useNavigate } from "react-router-dom";
import { authService } from "../services/authService";
import styles from "../styles/Navbar.module.css";

function Navbar() {
  const navigate = useNavigate();
  const isLoggedIn = authService.isAuthenticated();
  const username = authService.getUsername();

  const handleLogout = () => {
    authService.logout();
    navigate("/login");
    window.location.reload();
  };

  return (
    <nav className={styles.nav}>
      <Link to="/" className={styles.logoLink}>
        <img src="/peli.png" alt="Peli Logo" className={styles.logo} />
      </Link>
      <Link to="/">Hjem</Link>
      <Link to="/games">Alle Spil</Link>
      <Link to="/upcoming">Kommende</Link>
      <Link to="/released">Udgivne</Link>
      <Link to="/favorites">Favoritter</Link>
      <Link to="/natalia">Natalia</Link>
      {isLoggedIn ? (
        <a onClick={handleLogout} style={{ cursor: "pointer" }}>
          Log ud ({username})
        </a>
      ) : (
        <Link to="/login">Login</Link>
      )}
    </nav>
  );
}

export default Navbar;
