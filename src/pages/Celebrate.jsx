import { useEffect, useState } from "react";
import Confetti from "react-confetti";

export default function Celebrate({ next }) {
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 5000);

    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="page">
      {showConfetti && <Confetti recycle={false} numberOfPieces={350} />}

      <div className="card">
        <div className="emoji">❤️</div>

        <h1>
          Ты согласился??
          <br />
          УРАААААА!!
        </h1>

        <p
          style={{
            marginTop: 30,
            color: "#666",
            fontSize: 24,
            lineHeight: 1.5,
          }}
        >
          Я очень-очень рада ❤️
          <br />
          Уже жду нашу прогулку!
        </p>

        <button className="yesButton" style={{ marginTop: 45 }} onClick={next}>
          ДА ДА ДААА 💖
        </button>
      </div>
    </div>
  );
}
