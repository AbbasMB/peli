// EKSAMEN: Q5 (Conditional rendering), Q8 (map() & key attribute)

import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { GamesContext } from "../context/GamesContextDefinition";
import "../styles/games.css";

function Games() {
  const { games, loading } = useContext(GamesContext);
  const navigate = useNavigate();

  if (loading) {
    return <div className="loading">Loader...</div>;
  }

  return (
    <div className="games-container">
      <h1>Alle Spil</h1>
      <div className="games-grid">
        {games.map((game) => (
          <div
            key={game.id}
            onClick={() => navigate(`/games/${game.id}`)}
            className="game-card"
          >
            <h3>{game.name}</h3>
            {game.firstReleaseDate && (
              <p>
                {game.firstReleaseDate[2]}-{game.firstReleaseDate[1]}-
                {game.firstReleaseDate[0]}
              </p>
            )}
            {game.genres && <p>{game.genres.map((g) => g.name).join(", ")}</p>}
          </div>
        ))}
      </div>
    </div>
  );
}

export default Games;
