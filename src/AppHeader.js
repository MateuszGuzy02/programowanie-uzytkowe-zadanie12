const sizes = [
  { name: 'mała', font: 14, icon: 14 },
  { name: 'średnia', font: 18, icon: 22 },
  { name: 'duża', font: 24, icon: 30 },
];

export default function AppHeader({ onFontSizeChange }) {
  return (
    <header>
      <h1>Mateusz Guzy</h1>
      {sizes.map((size) => (
        <button
          key={size.name}
          type="button"
          title={`Czcionka ${size.name}`}
          style={{ fontSize: size.icon }}
          onClick={() => onFontSizeChange(size.font)}
        >
          A
        </button>
      ))}
    </header>
  );
}