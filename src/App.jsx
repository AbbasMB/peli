// EKSAMEN: Q1 (React Router), Q3 (Context Providers), Q9 (Dynamic routing)

import { Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import Login from "./pages/Login";
import Games from "./pages/Games";
import GameDetails from "./pages/GameDetails";
import Favorites from "./pages/Favorites";
import UpcomingGames from "./pages/UpcomingGames";
import ReleasedGames from "./pages/ReleasedGames";
import { GamesProvider } from "./context/GamesContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { ErrorProvider } from "./context/ErrorContext";
import Register from "./pages/Register";
import Natalia from "./pages/Natalia";
import ProtectedRoute from "./components/ProtectedRoute";

function App() {
  return (
    <GamesProvider>
      <FavoritesProvider>
        <ErrorProvider>
          <Navbar />
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/games" element={<Games />} />
            <Route path="/games/:id" element={<GameDetails />} />
            <Route path="/upcoming" element={<UpcomingGames />} />
            <Route path="/released" element={<ReleasedGames />} />
            <Route
              path="/favorites"
              element={
                <ProtectedRoute>
                  <Favorites />
                </ProtectedRoute>
              }
            />
            <Route path="/login" element={<Login />} />
            <Route path="/register" element={<Register />} />
            <Route path="/natalia" element={<Natalia />} />
          </Routes>
        </ErrorProvider>
      </FavoritesProvider>
    </GamesProvider>
  );
}

export default App;
