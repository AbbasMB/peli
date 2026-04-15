import { useState } from "react";
import { ErrorContext } from "./ErrorContextDefinition";
import "../styles/error.css";

export function ErrorProvider({ children }) {
  const [error, setError] = useState(null);

  const showError = (message) => {
    setError(message);
    setTimeout(() => setError(null), 5000);
  };

  const clearError = () => setError(null);

  return (
    <ErrorContext.Provider value={{ error, showError, clearError }}>
      {children}
      {error && (
        <div className="error-notification">
          <button onClick={clearError} className="close-button">
            ×
          </button>
          {error}
        </div>
      )}
    </ErrorContext.Provider>
  );
}
