import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App";
import { GamesProvider } from "./context/GamesContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { ErrorProvider } from "./context/ErrorContext";
import "./styles/globals.css";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <ErrorProvider>
        <GamesProvider>
          <FavoritesProvider>
            <App />
          </FavoritesProvider>
        </GamesProvider>
      </ErrorProvider>
    </BrowserRouter>
  </StrictMode>
);
