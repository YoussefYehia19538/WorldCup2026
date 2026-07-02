/**
 * SVG bracket connector lines.
 * Renders bracket-style connectors between rounds.
 */
export function BracketConnector({
  width = 40,
  height = 200,
  color = "rgba(255,255,255,0.12)",
  activeColor = "var(--color-neon-blue)",
  hasActive = false,
  side = "left",
}: {
  width?: number;
  height?: number;
  color?: string;
  activeColor?: string;
  hasActive?: boolean;
  side?: "left" | "right";
}) {
  const strokeColor = hasActive ? activeColor : color;
  const glowFilter = hasActive ? "drop-shadow(0 0 3px rgba(0,180,255,0.5))" : "none";

  if (side === "left") {
    return (
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="shrink-0"
        style={{ filter: glowFilter, transition: "filter 0.5s ease" }}
      >
        <path
          d={`M ${width} 0 L ${width * 0.4} 0 L ${width * 0.4} ${height / 2} L 0 ${height / 2}`}
          fill="none"
          stroke={strokeColor}
          strokeWidth={2}
          style={{ transition: "stroke 0.5s ease" }}
        />
        <path
          d={`M ${width} ${height} L ${width * 0.4} ${height} L ${width * 0.4} ${height / 2}`}
          fill="none"
          stroke={strokeColor}
          strokeWidth={2}
          style={{ transition: "stroke 0.5s ease" }}
        />
        {/* Dot at junction */}
        <circle
          cx={0}
          cy={height / 2}
          r={3}
          fill={strokeColor}
          style={{ transition: "fill 0.5s ease" }}
        />
      </svg>
    );
  }

  return (
    <svg
      width={width}
      height={height}
      viewBox={`0 0 ${width} ${height}`}
      className="shrink-0"
      style={{ filter: glowFilter, transition: "filter 0.5s ease" }}
    >
      <path
        d={`M 0 0 L ${width * 0.6} 0 L ${width * 0.6} ${height / 2} L ${width} ${height / 2}`}
        fill="none"
        stroke={strokeColor}
        strokeWidth={2}
        style={{ transition: "stroke 0.5s ease" }}
      />
      <path
        d={`M 0 ${height} L ${width * 0.6} ${height} L ${width * 0.6} ${height / 2}`}
        fill="none"
        stroke={strokeColor}
        strokeWidth={2}
        style={{ transition: "stroke 0.5s ease" }}
      />
      {/* Dot at junction */}
      <circle
        cx={width}
        cy={height / 2}
        r={3}
        fill={strokeColor}
        style={{ transition: "fill 0.5s ease" }}
      />
    </svg>
  );
}
