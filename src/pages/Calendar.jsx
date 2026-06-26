import { useState } from "react";

export default function Calendar({ date, time, setDate, setTime, next }) {
  const dates = ["26 июня ☀️", "27 июня 🌸", "28 июня 🌇"];

  const times = ["17:00", "18:00", "19:00", "20:00"];

  const canContinue = date !== "" && time !== "";

  return (
    <div className="page">
      <div className="card">
        <div className="emoji">📅</div>

        <h1>Когда пойдем? 🌸</h1>

        <div className="choiceGrid">
          {dates.map((item) => (
            <button
              key={item}
              className={`choiceButton ${date === item ? "selected" : ""}`}
              onClick={() => setDate(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <h2 style={{ marginTop: 45, color: "#ff4d88" }}>Во сколько? 🕒</h2>

        <div className="choiceGrid">
          {times.map((item) => (
            <button
              key={item}
              className={`choiceButton ${time === item ? "selected" : ""}`}
              onClick={() => setTime(item)}
            >
              {item}
            </button>
          ))}
        </div>

        <button
          className="yesButton"
          style={{
            marginTop: 45,
            opacity: canContinue ? 1 : 0.5,
          }}
          disabled={!canContinue}
          onClick={next}
        >
          Продолжить ❤️
        </button>
      </div>
    </div>
  );
}
