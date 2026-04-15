import { useContext } from "react";
import { useNavigate } from "react-router-dom";
import { GamesContext } from "../context/GamesContextDefinition";
import "../styles/games.css";

function ReleasedGames() {
  const { games, loading } = useContext(GamesContext);
  const navigate = useNavigate();

  const today = new Date();
  today.setHours(23, 59, 59, 999);

  const releasedGames = games.filter((game) => {
    if (!game.firstReleaseDate) return false;
    const releaseDate = new Date(
      game.firstReleaseDate[0],
      game.firstReleaseDate[1] - 1,
      game.firstReleaseDate[2]
    );
    return releaseDate <= today;
  });

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="games-container">
      <h1>Udgivne Spil</h1>
      {releasedGames.length === 0 ? (
        <p className="no-games-message">Ingen udgivne spil fundet</p>
      ) : (
        <div className="games-grid">
          {releasedGames.map((game) => (
            <div
              key={game.id}
              onClick={() => {
                console.log("Navigerer til spil:", game.name, "ID:", game.id);
                navigate(`/games/${game.id}`);
              }}
              className="game-card"
            >
              <h3>{game.name}</h3>
              {game.firstReleaseDate && (
                <p>
                  {String(game.firstReleaseDate[2]).padStart(2, "0")}-
                  {String(game.firstReleaseDate[1]).padStart(2, "0")}-
                  {game.firstReleaseDate[0]}
                </p>
              )}
              {game.genres && (
                <p>{game.genres.map((g) => g.name).join(", ")}</p>
              )}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ReleasedGames;
