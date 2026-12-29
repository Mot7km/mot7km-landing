export interface Mot7kmBackgroundProps {
  /** "fixed" spans the viewport across all routes; "absolute" fills a positioned parent. */
  mode?: "fixed" | "absolute";
  /** Render the pure CSS 80px architectural blueprint grid masked radially. */
  showGrid?: boolean;
  /** Render the single directional top-edge ocean spotlight (DESIGN.md v2). */
  showGlow?: boolean;
  /** Render the subtle 2.5% monochrome film grain preventing gradient banding. */
  showGrain?: boolean;
  /** Optional legacy prop kept for backwards compatibility. */
  cellSize?: number;
  /** Optional legacy prop kept for backwards compatibility. */
  maskBottomFade?: boolean;
  className?: string;
}

export default function Mot7kmBackground({
  mode = "fixed",
  showGrid = true,
  showGlow = true,
  showGrain = true,
  className = "",
}: Mot7kmBackgroundProps) {
  const positionClass =
    mode === "fixed" ? "fixed inset-0 -z-10" : "absolute inset-0 z-0";

  return (
    <div
      aria-hidden="true"
      className={`pointer-events-none overflow-hidden ${positionClass} ${className}`}
      style={{
        background:
          "linear-gradient(180deg, var(--bg-obsidian) 0%, #050A17 55%, var(--bg-void) 100%)",
      }}
    >
      {/* Single restrained directional top-edge ocean spotlight (zero heavy blur filter) */}
      {showGlow && (
        <div
          className="absolute inset-0"
          style={{
            background:
              "radial-gradient(ellipse 75% 42% at 50% -6%, rgba(24, 138, 194, 0.22) 0%, rgba(16, 107, 163, 0.08) 42%, transparent 74%)",
          }}
        />
      )}

      {/* Pure CSS 80px architectural blueprint grid fading softly at the edges */}
      {showGrid && <div className="absolute inset-0 bg-blueprint-radial" />}

      {/* Subtle 2.5% monochrome film grain for studio surface depth */}
      {showGrain && <div className="absolute inset-0 bg-film-grain" />}
    </div>
  );
}
