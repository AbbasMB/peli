// EKSAMEN: Q5 (Conditional rendering), Q8 (map(), key, event bubbling)

import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { FavoritesContext } from "../context/FavoritesContextDefinition";
import "../styles/favorites.css";

function Favorites() {
  const { favorites, removeFavorite } = useContext(FavoritesContext);
  const navigate = useNavigate();

  if (favorites.length === 0) {
    return (
      <div className="favorites-container">
        <h1>Mine Favoritter</h1>
        <div className="empty-favorites">
          <p>Du har ingen favoritter endnu</p>
          <button onClick={() => navigate("/games")} className="browse-button">
            Gennemse spil
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="favorites-container">
      <h1>Mine Favoritter ({favorites.length})</h1>
      <div className="favorites-grid">
        {favorites.map((game) => (
          <div
            key={game.id}
            onClick={() => navigate(`/games/${game.id}`)}
            className="favorite-card"
          >
            <button
              onClick={(e) => {
                e.stopPropagation();
                removeFavorite(game.id);
              }}
              className="remove-favorite-button"
              title="Fjern fra favoritter"
            >
              ✕
            </button>
            <h3>{game.name}</h3>
            {game.firstReleaseDate && (
              <p>
                {game.firstReleaseDate[0]}-{game.firstReleaseDate[1]}-
                {game.firstReleaseDate[2]}
              </p>
            )}
            {game.genres && <p>{game.genres.map((g) => g.name).join(", ")}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
