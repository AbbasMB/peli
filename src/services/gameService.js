// EKSAMEN: Q4 (Error handling), Q5 (Async/await), Q12 (Fetch GET)

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || "http://localhost:7070/api").replace(/\/$/, "");
const API_URL = `${API_BASE_URL}/games`;

export const gameService = {
  getAllGames: async () => {
    try {
      console.log('gameService: Sender GET request til', API_URL);
      const response = await fetch(API_URL);
      
      if (!response.ok) {
        console.log('gameService: HTTP fejl! Status:', response.status);
        throw new Error(`HTTP error! status: ${response.status}`);
      }
      
      const data = await response.json();
      console.log('gameService: Modtaget', data.length, 'spil fra API');
      return data;
    } catch (error) {
      console.error("gameService: Fejl ved hentning af spil:", error);
      throw error;
    }
  },
};
