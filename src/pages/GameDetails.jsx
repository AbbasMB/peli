// EKSAMEN: Q1 (useParams), Q5 (Conditional rendering), Q7 (Event handling)

import { useContext } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { GamesContext } from "../context/GamesContextDefinition";
import { FavoritesContext } from "../context/FavoritesContextDefinition";
import "../styles/gameDetails.css";

function GameDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { games, loading } = useContext(GamesContext);
  const { isFavorite, addFavorite, removeFavorite } =
    useContext(FavoritesContext);

  const game = games.find((g) => g.id === parseInt(id));

  const handleFavoriteToggle = () => {
    if (isFavorite(game.id)) {
      removeFavorite(game.id);
    } else {
      addFavorite(game);
    }
  };

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  if (!game) {
    return (
      <div className="game-details-container">
        <button onClick={() => navigate("/games")} className="back-button">
          ← Tilbage til alle spil
        </button>
        <div className="error">Spil ikke fundet</div>
      </div>
    );
  }

  return (
    <div className="game-details-container">
      <button onClick={() => navigate("/games")} className="back-button">
        ← Tilbage til alle spil
      </button>

      <div className="game-details">
        <div className="game-header">
          <h1>{game.name}</h1>
          <button
            onClick={handleFavoriteToggle}
            className={`favorite-button ${isFavorite(game.id) ? "active" : ""}`}
          >
            {isFavorite(game.id) ? "★" : "☆"}
            {isFavorite(game.id)
              ? " Fjern fra favoritter"
              : " Tilføj til favoritter"}
          </button>
        </div>

        <div className="game-info">
          {game.genres && game.genres.length > 0 && (
            <div className="info-item">
              <strong>Genres:</strong>
              <div>{game.genres.map((g) => g.name).join(", ")}</div>
            </div>
          )}
          {game.firstReleaseDate && (
            <div className="info-item">
              <strong>Udgivelsesdato:</strong>
              <div>
                {String(game.firstReleaseDate[2]).padStart(2, "0")}/
                {String(game.firstReleaseDate[1]).padStart(2, "0")}/
                {game.firstReleaseDate[0]}
              </div>
            </div>
          )}
          {game.summary && (
            <div className="info-item description">
              <strong>Beskrivelse:</strong>
              <p>{game.summary}</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default GameDetails;
