import FloatingHearts from "../components/FloatingHearts";
import { useState } from "react";

export default function Finish({ date, time, place }) {
  const [isSent, setIsSent] = useState(false);

  // 👇 ТВОЙ ТОКЕН (хранится в переменной)
  const BOT_TOKEN = "8824334671:AAHbLKmYW80o7OyenbPm1dLobJ9gtmad91o";

  // 👇 ТВОЙ CHAT ID
  const CHAT_ID = "5789031812";

  const sendToTelegram = async () => {
    // Проверяем что отправляем
    console.log("📤 Отправляем в Telegram:");
    console.log("Токен:", BOT_TOKEN);
    console.log("Chat ID:", CHAT_ID);
    console.log("Дата:", date);
    console.log("Время:", time);
    console.log("Место:", place);

    // Формируем сообщение
    const message = `🎉 Новая прогулка!\n\n📅 Дата: ${date}\n⏰ Время: ${time}\n📍 Место: ${place}`;

    try {
      // 👇 ПРАВИЛЬНО: используем переменную BOT_TOKEN
      const url = `https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`;
      console.log("🔗 URL:", url);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          chat_id: CHAT_ID,
          text: message,
        }),
      });

      const data = await response.json();
      console.log("📨 Ответ от Telegram:", data);

      if (response.ok) {
        setIsSent(true);
        alert("✅ Уведомление отправлено! ❤️");
      } else {
        alert(`❌ Ошибка: ${data.description}`);
        console.error("❌ Детали ошибки:", data);
      }
    } catch (error) {
      console.error("❌ Ошибка запроса:", error);
      alert("❌ Ошибка соединения, но я всё запомнила! ❤️");
    }
  };

  return (
    <div className="page">
      <FloatingHearts />

      <div className="card">
        <div className="emoji">💌</div>

        <h1>Ура! ❤️</h1>

        <p className="finishText">
          Тогда договорились!
          <br />
          Уже очень жду нашу прогулку 🥹
        </p>

        <div className="summary">
          <div className="summaryItem">
            <span>📅</span>
            <div>
              <h3>Дата</h3>
              <p>{date}</p>
            </div>
          </div>

          <div className="summaryItem">
            <span>🕒</span>
            <div>
              <h3>Время</h3>
              <p>{time}</p>
            </div>
          </div>

          <div className="summaryItem">
            <span>📍</span>
            <div>
              <h3>Место</h3>
              <p>{place}</p>
            </div>
          </div>
        </div>

        <div className="finalMessage">
          💖
          <br />
          <br />
          <button
            onClick={sendToTelegram}
            disabled={isSent}
            style={{
              background: "#d81b60",
              border: "none",
              padding: "16px 32px",
              borderRadius: "50px",
              fontSize: "20px",
              fontWeight: "bold",
              color: "white",
              cursor: isSent ? "default" : "pointer",
              transition: "0.2s",
              boxShadow: "0 8px 16px rgba(216, 27, 96, 0.3)",
              opacity: isSent ? 0.7 : 1,
            }}
            onMouseOver={(e) => {
              if (!isSent) {
                e.target.style.transform = "scale(1.05)";
              }
            }}
            onMouseOut={(e) => {
              if (!isSent) {
                e.target.style.transform = "scale(1)";
              }
            }}
          >
            {isSent ? "✅ Отправлено!" : "Договорились! 🎉"}
          </button>
          <br />
          <br />
          {isSent && (
            <span style={{ color: "#4a148c", fontWeight: "bold" }}>
              ❤️ Увидимся! Жду с нетерпением!
            </span>
          )}
          {!isSent && <span>Буду очень ждать ❤️</span>}
        </div>
      </div>
    </div>
  );
}
