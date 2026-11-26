const stars = Array.from({ length: 54 }, (_, i) => ({
  x: (Math.sin(i * 127.1 + 5) * 43758.5) % 1,
  y: (Math.sin(i * 311.7 + 1) * 97328.3) % 1,
})).map((s) => ({ x: Math.abs(s.x) * 100, y: Math.abs(s.y) * 100 }));
export function Starfield() {
  return (
    <div className="starfield" aria-hidden="true">
      {stars.map((s, i) => (
        <i
          key={i}
          style={{
            left: `${s.x}%`,
            top: `${s.y}%`,
            animationDelay: `${i % 7}s`,
            opacity: i % 4 === 0 ? 0.65 : 0.25,
          }}
        />
      ))}
    </div>
  );
}
