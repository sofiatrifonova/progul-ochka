export default function FloatingHearts() {
  const hearts = [];

  for (let i = 0; i < 25; i++) {
    hearts.push(
      <div
        key={i}
        className="heart"
        style={{
          left: Math.random() * 100 + "%",

          animationDelay: Math.random() * 8 + "s",

          animationDuration: 6 + Math.random() * 5 + "s",
        }}
      >
        ❤️
      </div>,
    );
  }

  return hearts;
}
