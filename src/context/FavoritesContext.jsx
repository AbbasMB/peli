// EKSAMEN: Q1 (Higher-order functions), Q6 (localStorage), Q10 (Spread operator)
// EKSAMEN: Q7 (DOM manipulation - se eksempler nedenfor)

import { useState, useEffect } from "react";
import { FavoritesContext } from "./FavoritesContextDefinition";
import { authService } from "../services/authService";

export function FavoritesProvider({ children }) {
  const [favorites, setFavorites] = useState([]);

  useEffect(() => {
    if (!authService.isAuthenticated()) {
      setFavorites([]);
      return;
    }
  

    const username = authService.getUsername();
    const saved = localStorage.getItem(`favorites_${username}`);
    const parsed = saved ? JSON.parse(saved) : [];
    setFavorites(parsed);
  }, []);

  useEffect(() => {
    if (!authService.isAuthenticated()) return;

    const username = authService.getUsername();
    localStorage.setItem(`favorites_${username}`, JSON.stringify(favorites));

    // EKSAMEN Q7: DOM Manipulation eksempel
    // document.title = `Mine Spil (${favorites.length})`;

    // Eksempel 2: Finder et element med id og ændrer indholdet
    // const badge = document.getElementById('fav-count');
    // if (badge) {
    //   badge.textContent = favorites.length;
    // }

  }, [favorites]);

  const addFavorite = (game) => {
    if (!authService.isAuthenticated()) {
      alert("Du skal være logget ind");
      return false;
    }

    setFavorites((prev) => {
      if (prev.some((fav) => fav.id === game.id)) {
        return prev;
      }
      return [...prev, game];
    });
    return true;
  };

  const removeFavorite = (gameId) => {
    if (!authService.isAuthenticated()) return false
    setFavorites((prev) => prev.filter((game) => game.id !== gameId));
    return true;
  };

  const isFavorite = (gameId) => {
    if (!authService.isAuthenticated()) return false;
    return favorites.some((game) => game.id === gameId);
  };

  return (
    <FavoritesContext.Provider
      value={{ favorites, addFavorite, removeFavorite, isFavorite }}
    >
      {children}
    </FavoritesContext.Provider>
  );
}
