import { CHRISTMAS_THEME_ENABLED } from "@/lib/christmas-theme";

export function SeasonalSnow({ count = 18 }: { count?: number }) {
  if (!CHRISTMAS_THEME_ENABLED) return null;

  return (
    <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden" aria-hidden="true">
      {Array.from({ length: count }, (_, index) => (
        <span
          key={index}
          className="christmas-snowflake"
          style={{
            left: `${(index * 37) % 100}%`,
            animationDelay: `${-index * 0.8}s`,
            animationDuration: `${9 + (index % 5)}s`,
            opacity: 0.16 + (index % 4) * 0.09,
            transform: `scale(${0.45 + (index % 4) * 0.16})`
          }}
        >
          ✦
        </span>
      ))}
    </div>
  );
}
