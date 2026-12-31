"use client";

import type { StudioTemplateId } from "./shared";

/**
 * Pure geometric miniature wireframes visualizing the exact structural
 * layout of each of Mot7km's 10 production menu templates before clicking.
 * Zero network cost, crisp at 1x–4K DPI, respects active accent color.
 */
export function TemplateWireframeThumb({
  templateId,
  accentColor,
  active,
}: {
  templateId: StudioTemplateId;
  accentColor: string;
  active: boolean;
}) {
  const stroke = active ? accentColor : "rgba(148, 163, 184, 0.36)";
  const muted = active ? "rgba(255,255,255,0.22)" : "rgba(148, 163, 184, 0.16)";
  const soft = active ? "rgba(255,255,255,0.12)" : "rgba(148, 163, 184, 0.09)";

  return (
    <svg
      viewBox="0 0 48 36"
      aria-hidden="true"
      className="w-11 h-8 rounded-lg bg-[#050914] border border-white/[0.10] shrink-0"
    >
      {/* Mini Header Strip */}
      <rect x="3" y="3" width="42" height="5" rx="1.8" fill={soft} />
      <circle cx="6.5" cy="5.5" r="1.4" fill={stroke} />
      <rect x="10" y="4.7" width="12" height="1.6" rx="0.8" fill={muted} />

      {templateId === "free_text" && (
        <>
          <rect x="4" y="11" width="24" height="2" rx="1" fill={muted} />
          <rect x="36" y="11" width="8" height="2" rx="1" fill={stroke} />
          <line x1="4" y1="15.5" x2="44" y2="15.5" stroke={soft} strokeWidth="0.7" />
          <rect x="4" y="18" width="20" height="2" rx="1" fill={muted} />
          <rect x="36" y="18" width="8" height="2" rx="1" fill={stroke} />
          <line x1="4" y1="22.5" x2="44" y2="22.5" stroke={soft} strokeWidth="0.7" />
          <rect x="4" y="25" width="26" height="2" rx="1" fill={muted} />
          <rect x="36" y="25" width="8" height="2" rx="1" fill={stroke} />
          <rect x="4" y="30" width="40" height="3" rx="1.2" fill={soft} />
        </>
      )}

      {templateId === "free_list" && (
        <>
          {[11, 18.5, 26].map((y) => (
            <g key={y}>
              <rect x="4" y={y} width="9" height="5.5" rx="1.4" fill={muted} />
              <rect x="15.5" y={y + 0.8} width="17" height="1.8" rx="0.9" fill={muted} />
              <rect x="15.5" y={y + 3.4} width="9" height="1.4" rx="0.7" fill={stroke} />
              <rect x="38" y={y + 1.4} width="6" height="2.6" rx="1" fill={soft} />
            </g>
          ))}
        </>
      )}

      {templateId === "free_grid" && (
        <>
          {[4, 25.5].map((x) =>
            [11, 22.5].map((y) => (
              <g key={`${x}-${y}`}>
                <rect x={x} y={y} width="18.5" height="9.5" rx="2" fill={soft} />
                <rect x={x + 1.5} y={y + 1.5} width="15.5" height="4" rx="1" fill={muted} />
                <rect x={x + 1.5} y={y + 6.7} width="8" height="1.5" rx="0.7" fill={stroke} />
              </g>
            ))
          )}
        </>
      )}

      {templateId === "classic" && (
        <>
          {/* Promo slider + search + 2-col cards */}
          <rect x="4" y="10" width="40" height="6.5" rx="2" fill={stroke} fillOpacity="0.28" />
          <rect x="6.5" y="12.2" width="16" height="2" rx="1" fill={stroke} />
          <rect x="4" y="18.5" width="11" height="2.2" rx="1.1" fill={stroke} />
          <rect x="17" y="18.5" width="10" height="2.2" rx="1.1" fill={soft} />
          <rect x="29" y="18.5" width="10" height="2.2" rx="1.1" fill={soft} />
          <rect x="4" y="23" width="19" height="10" rx="2" fill={soft} />
          <rect x="25" y="23" width="19" height="10" rx="2" fill={soft} />
          <rect x="6" y="25" width="15" height="4" rx="1" fill={muted} />
          <rect x="27" y="25" width="15" height="4" rx="1" fill={muted} />
        </>
      )}

      {templateId === "qsr" && (
        <>
          {/* Discount badge + dense 2-col QSR grid */}
          <rect x="4" y="10" width="40" height="5" rx="1.8" fill={stroke} fillOpacity="0.25" />
          {[4, 25.5].map((x) =>
            [17, 26].map((y) => (
              <g key={`${x}-${y}`}>
                <rect x={x} y={y} width="18.5" height="7.5" rx="1.8" fill={soft} />
                <rect x={x + 1.5} y={y + 1.5} width="5" height="2" rx="0.8" fill={stroke} />
                <rect x={x + 8} y={y + 1.5} width="9" height="2" rx="0.8" fill={muted} />
                <circle cx={x + 15.8} cy={y + 5.2} r="1.4" fill={stroke} />
              </g>
            ))
          )}
        </>
      )}

      {templateId === "compact" && (
        <>
          {/* Search bar + tight 4-row catalog */}
          <rect x="4" y="10" width="40" height="3.2" rx="1.4" fill={soft} />
          {[15.5, 20.5, 25.5, 30.5].map((y) => (
            <g key={y}>
              <rect x="4" y={y} width="26" height="2.4" rx="1" fill={muted} />
              <rect x="34" y={y} width="10" height="2.4" rx="1" fill={stroke} fillOpacity="0.7" />
            </g>
          ))}
        </>
      )}

      {templateId === "cafe" && (
        <>
          {/* 4-segment Hot / Iced pill bar + S/M/L variant rows */}
          <rect x="4" y="10" width="40" height="4.2" rx="2" fill={soft} />
          <rect x="5" y="10.9" width="11" height="2.4" rx="1.2" fill={stroke} />
          <rect x="18" y="11.3" width="8" height="1.6" rx="0.8" fill={muted} />
          <rect x="28" y="11.3" width="8" height="1.6" rx="0.8" fill={muted} />
          {[16.5, 25].map((y) => (
            <g key={y}>
              <rect x="4" y={y} width="40" height="6.8" rx="1.8" fill={soft} />
              <rect x="6" y={y + 1.4} width="6" height="4" rx="1" fill={muted} />
              <rect x="14" y={y + 1.5} width="14" height="1.6" rx="0.8" fill={muted} />
              <rect x="14" y={y + 4} width="4.5" height="1.5" rx="0.7" fill={stroke} />
              <rect x="20" y={y + 4} width="4.5" height="1.5" rx="0.7" fill={muted} />
              <rect x="26" y={y + 4} width="4.5" height="1.5" rx="0.7" fill={muted} />
            </g>
          ))}
        </>
      )}

      {templateId === "dining" && (
        <>
          {/* Editorial Chef's Pick header + refined wide list */}
          <rect x="14" y="10.5" width="20" height="2" rx="1" fill={stroke} />
          <line x1="8" y1="14.5" x2="40" y2="14.5" stroke={stroke} strokeWidth="0.6" strokeOpacity="0.45" />
          {[17, 25.5].map((y) => (
            <g key={y}>
              <rect x="4" y={y} width="26" height="1.8" rx="0.9" fill={muted} />
              <rect x="4" y={y + 3} width="18" height="1.3" rx="0.65" fill={soft} />
              <rect x="35" y={y} width="9" height="5.5" rx="1.4" fill={muted} />
            </g>
          ))}
        </>
      )}

      {templateId === "bakery" && (
        <>
          {/* Hero Cake Showcase Card + 2 small boxes */}
          <rect x="4" y="10" width="40" height="12.5" rx="2.4" fill={soft} />
          <rect x="6" y="11.8" width="36" height="6" rx="1.4" fill={muted} />
          <rect x="6" y="19.3" width="14" height="1.8" rx="0.9" fill={stroke} />
          <rect x="32" y="19.3" width="10" height="1.8" rx="0.9" fill={stroke} fillOpacity="0.55" />
          <rect x="4" y="24.5" width="19" height="8.5" rx="2" fill={soft} />
          <rect x="25" y="24.5" width="19" height="8.5" rx="2" fill={soft} />
        </>
      )}

      {templateId === "juice" && (
        <>
          {/* Vibrant rounded pill tags + calorie cards */}
          <rect x="4" y="10.2" width="10" height="3" rx="1.5" fill={stroke} />
          <rect x="16" y="10.2" width="11" height="3" rx="1.5" fill={soft} />
          <rect x="29" y="10.2" width="11" height="3" rx="1.5" fill={soft} />
          {[15.5, 24.5].map((y) => (
            <g key={y}>
              <rect x="4" y={y} width="40" height="7.5" rx="2.6" fill={soft} />
              <circle cx="9.5" cy={y + 3.75} r="2.3" fill={stroke} fillOpacity="0.7" />
              <rect x="14" y={y + 1.8} width="16" height="1.8" rx="0.9" fill={muted} />
              <rect x="14" y={y + 4.4} width="9" height="1.4" rx="0.7" fill={stroke} />
              <rect x="35" y={y + 2.4} width="7" height="2.6" rx="1.3" fill={stroke} fillOpacity="0.4" />
            </g>
          ))}
        </>
      )}
    </svg>
  );
}
