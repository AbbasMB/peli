import { useState, useEffect } from "react";

function Natalia() {
  const [clicks, setClicks] = useState(0);
  const [color, setColor] = useState("#ff6b6b");
  const [emoji, setEmoji] = useState("🎮");
  const [joke, setJoke] = useState("");
  const [rotation, setRotation] = useState(0);

  const emojis = [
    "🎮",
    "🎲",
    "🎯",
    "🎪",
    "🎨",
    "🎭",
    "🎸",
    "🎺",
    "🎹",
    "🎤",
    "🎧",
    "🎬",
    "🎥",
    "🎫",
    "🎟️",
    "🎰",
    "🎳",
    "🏆",
    "🥇",
    "🌟",
    "⭐",
    "✨",
    "🎉",
    "🎊",
    "🎈",
    "🎀",
    "🎁",
  ];

  const jokes = [
    "Hvorfor kan spøgelser ikke lyve? Fordi man kan se lige igennem dem! 👻",
    "Hvad siger en snebold i ørken? Mit liv smelter sammen! ☀️",
    "Hvorfor gik bananen til lægen? Den følte sig ikke helt frisk! 🍌",
    "Hvad hedder verdens dårligste detektiv? Sherlock Homeless! 🔍",
    "Hvorfor kan man ikke stole på atomer? De udgør alt! ⚛️",
    "Hvad er forskellen på en gamer og en kartoffel? Kartoffelen går op i rank! 🥔",
  ];

  const colors = [
    "#ff6b6b",
    "#4ecdc4",
    "#45b7d1",
    "#f7b731",
    "#5f27cd",
    "#00d2d3",
    "#ff9ff3",
    "#54a0ff",
    "#48dbfb",
    "#1dd1a1",
  ];

  useEffect(() => {
    const interval = setInterval(() => {
      setRotation((prev) => prev + 1);
    }, 50);
    return () => clearInterval(interval);
  }, []);

  const handleClick = () => {
    setClicks(clicks + 1);
    setColor(colors[Math.floor(Math.random() * colors.length)]);
    setEmoji(emojis[Math.floor(Math.random() * emojis.length)]);

    if (clicks > 0 && clicks % 5 === 0) {
      setJoke(jokes[Math.floor(Math.random() * jokes.length)]);
    }
  };

  const resetAll = () => {
    setClicks(0);
    setJoke("");
    setColor("#ff6b6b");
    setEmoji("🎮");
  };

  return (
    <div
      style={{
        padding: "40px",
        minHeight: "100vh",
        background: `linear-gradient(135deg, ${color}22, #ffffff)`,
        transition: "all 0.5s ease",
      }}
    >
      <div
        style={{
          maxWidth: "800px",
          margin: "0 auto",
          textAlign: "center",
        }}
      >
        <h1
          style={{
            fontSize: "4rem",
            color: color,
            textShadow: "3px 3px 6px rgba(0,0,0,0.1)",
            marginBottom: "30px",
            transition: "color 0.5s ease",
            animation: "bounce 2s infinite",
          }}
        >
          🌈 Natalia's Sjove Side 🌈
        </h1>

        <div
          style={{
            fontSize: "8rem",
            cursor: "pointer",
            transform: `rotate(${rotation % 360}deg)`,
            transition: "transform 0.05s linear",
            display: "inline-block",
            marginBottom: "20px",
          }}
          onClick={handleClick}
        >
          {emoji}
        </div>

        <h2 style={{ color: "#333", marginBottom: "20px" }}>
          Du har klikket {clicks} gange! 🎯
        </h2>

        <div
          style={{
            display: "flex",
            gap: "20px",
            justifyContent: "center",
            marginBottom: "30px",
            flexWrap: "wrap",
          }}
        >
          <button
            onClick={handleClick}
            style={{
              padding: "15px 30px",
              fontSize: "1.2rem",
              backgroundColor: color,
              color: "white",
              border: "none",
              borderRadius: "50px",
              cursor: "pointer",
              boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease",
              fontWeight: "bold",
            }}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.1)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            Klik mig! 🚀
          </button>

          <button
            onClick={resetAll}
            style={{
              padding: "15px 30px",
              fontSize: "1.2rem",
              backgroundColor: "#95a5a6",
              color: "white",
              border: "none",
              borderRadius: "50px",
              cursor: "pointer",
              boxShadow: "0 4px 15px rgba(0,0,0,0.2)",
              transition: "all 0.3s ease",
              fontWeight: "bold",
            }}
            onMouseOver={(e) => (e.target.style.transform = "scale(1.1)")}
            onMouseOut={(e) => (e.target.style.transform = "scale(1)")}
          >
            Reset 🔄
          </button>
        </div>

        {joke && (
          <div
            style={{
              backgroundColor: "white",
              padding: "30px",
              borderRadius: "20px",
              boxShadow: "0 8px 30px rgba(0,0,0,0.1)",
              marginTop: "30px",
              animation: "slideIn 0.5s ease",
            }}
          >
            <h3 style={{ color: color, marginBottom: "15px" }}>
              🎭 Dagens Joke:
            </h3>
            <p style={{ fontSize: "1.3rem", lineHeight: "1.6", color: "#333" }}>
              {joke}
            </p>
          </div>
        )}

        <div
          style={{
            marginTop: "50px",
            padding: "30px",
            backgroundColor: "rgba(255,255,255,0.8)",
            borderRadius: "20px",
            boxShadow: "0 4px 20px rgba(0,0,0,0.1)",
          }}
        >
          <h3 style={{ color: "#333", marginBottom: "15px" }}>
            🎪 Sjove Fakta:
          </h3>
          <ul
            style={{
              listStyle: "none",
              padding: 0,
              fontSize: "1.1rem",
              color: "#555",
              textAlign: "left",
              maxWidth: "600px",
              margin: "0 auto",
            }}
          >
            <li style={{ marginBottom: "10px" }}>
              🎮 Klik på emojien for at ændre den!
            </li>
            <li style={{ marginBottom: "10px" }}>
              🌈 Farven skifter ved hvert klik!
            </li>
            <li style={{ marginBottom: "10px" }}>
              😄 Hvert 5. klik giver en ny joke!
            </li>
            <li style={{ marginBottom: "10px" }}>
              🔄 Emojien roterer hele tiden!
            </li>
            <li>✨ Reset knappen nulstiller alt!</li>
          </ul>
        </div>

        <style>{`
          @keyframes bounce {
            0%, 100% { transform: translateY(0); }
            50% { transform: translateY(-20px); }
          }
          
          @keyframes slideIn {
            from {
              opacity: 0;
              transform: translateY(30px);
            }
            to {
              opacity: 1;
              transform: translateY(0);
            }
          }
        `}</style>
      </div>
    </div>
  );
}

export default Natalia;
