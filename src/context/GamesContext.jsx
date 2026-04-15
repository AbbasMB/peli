// EKSAMEN: Q3 (State & Context), Q6 (useEffect), Q10 (Hooks), Q11 (Lifting state)

import { useState, useEffect } from "react";
import { gameService } from "../services/gameService";
import { GamesContext } from "./GamesContextDefinition";

export function GamesProvider({ children }) {
  const [games, setGames] = useState([]);
  const [loading, setLoading] = useState(true);
  const [hasFetched, setHasFetched] = useState(false);

  useEffect(() => {
    if (!hasFetched) {
      console.log("Henter spil fra API...");

      const fetchGames = async () => {
        try {
          const data = await gameService.getAllGames();
          console.log("Hentet", data.length, "spil");
          setGames(data);
          setHasFetched(true);
        } catch (error) {
          console.error("Fejl:", error);
        } finally {
          setLoading(false);
        }
      };

      fetchGames();
    }
  }, [hasFetched]);

  return (
    <GamesContext.Provider value={{ games, loading }}>
      {children}
    </GamesContext.Provider>
  );
}
