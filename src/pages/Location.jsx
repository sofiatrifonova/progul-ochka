export default function Location({ place, setPlace, next }) {
  const places = [
    {
      emoji: "🛒",
      title: "До Ярче",
      subtitle: "Если захочется кофе с булочкой 😋",
    },
    {
      emoji: "🌊",
      title: "Набережная",
      subtitle: "Погулять и посмотреть на реку ✨",
    },
    {
      emoji: "🌳",
      title: "Заельцовский парк",
      subtitle: "Гулять среди деревьев 🌿",
    },
    {
      emoji: "🏒",
      title: "Сибирь-Арена",
      subtitle: "Посмотреть на уточек ❤️",
    },
  ];

  return (
    <div className="page">
      <div className="card">
        <div className="emoji">📍</div>

        <h1>Осталось выбрать место 🌸</h1>

        <div className="locationGrid">
          {places.map((item) => (
            <div
              key={item.title}
              className={`locationCard ${
                place === item.title ? "selectedLocation" : ""
              }`}
              onClick={() => setPlace(item.title)}
            >
              <div className="locationEmoji">{item.emoji}</div>

              <h3>{item.title}</h3>

              <p>{item.subtitle}</p>
            </div>
          ))}
        </div>

        <button
          className="yesButton"
          style={{
            marginTop: 40,
            opacity: place ? 1 : 0.5,
          }}
          disabled={!place}
          onClick={next}
        >
          Продолжить ❤️
        </button>
      </div>
    </div>
  );
}
