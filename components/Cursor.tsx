export default function Cursor({ color, className = "", flip = false }: { color: string; className?: string; flip?: boolean }) {
  return (
    <svg
      viewBox="0 0 48 48"
      width="44"
      height="44"
      className={className}
      style={flip ? { transform: "scaleX(-1)" } : undefined}
      fill={color}
      aria-hidden
    >
      {/* paper-plane style pointer */}
      <path d="M44 4 L8 22 L22 26 L26 40 Z" strokeLinejoin="round" stroke={color} strokeWidth="3" />
      {/* motion trail */}
      <path d="M4 30 a10 10 0 0 1 10 10" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" />
      <path d="M4 40 a1 1 0 0 1 2 2" fill="none" stroke={color} strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}
