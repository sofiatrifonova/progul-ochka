import { useState } from "react";
import FloatingHearts from "../components/FloatingHearts";

export default function Start({ next }) {
  const texts = [
    "Нет 🙈",
    "Ты уверен? 🥺",
    "Ну пожалуйста 👉👈",
    "Подумай ещё 😌",
    "Не получится 😜",
  ];

  const [textIndex, setTextIndex] = useState(0);

  const [position, setPosition] = useState({
    top: "65%",
    left: "58%",
  });

  function moveButton() {
    const top = Math.random() * 75 + 5;
    const left = Math.random() * 80 + 5;

    setPosition({
      top: `${top}%`,
      left: `${left}%`,
    });

    setTextIndex((prev) => {
      if (prev < texts.length - 1) {
        return prev + 1;
      }
      return prev;
    });
  }

  return (
    <div className="page">
      <FloatingHearts />

      <div className="card">
        <div className="emoji">💖</div>

        <h1>
          Ты хочешь пойти
          <br />
          со мной на прогулку?
        </h1>

        <div className="buttons">
          <button className="yesButton" onClick={next}>
            Да ❤️
          </button>

          <button
            className="noButton"
            style={position}
            onMouseEnter={moveButton}
          >
            {texts[textIndex]}
          </button>
        </div>
      </div>
    </div>
  );
}
