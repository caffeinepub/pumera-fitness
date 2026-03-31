interface ActivityRingProps {
  value: number; // 0-100 percentage
  size?: number;
  strokeWidth?: number;
  color?: string;
  trackColor?: string;
  label?: string;
  sublabel?: string;
}

export function ActivityRing({
  value,
  size = 160,
  strokeWidth = 14,
  color = "oklch(0.55 0.22 10)",
  trackColor = "oklch(0.18 0.025 245)",
  label,
  sublabel,
}: ActivityRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const dashOffset = circumference - (value / 100) * circumference;
  const center = size / 2;

  return (
    <div className="relative inline-flex items-center justify-center">
      <svg
        width={size}
        height={size}
        style={{ transform: "rotate(-90deg)" }}
        role="img"
        aria-label={sublabel ?? "Progress ring"}
      >
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={trackColor}
          strokeWidth={strokeWidth}
        />
        <circle
          cx={center}
          cy={center}
          r={radius}
          fill="none"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={dashOffset}
          style={{
            filter: `drop-shadow(0 0 8px ${color})`,
            transition: "stroke-dashoffset 1.5s ease-out",
          }}
        />
      </svg>
      {(label || sublabel) && (
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          {label && (
            <span
              className="font-display font-black text-2xl"
              style={{ color }}
            >
              {label}
            </span>
          )}
          {sublabel && (
            <span
              className="text-xs uppercase tracking-wider mt-1"
              style={{ color: "oklch(0.68 0.025 230)" }}
            >
              {sublabel}
            </span>
          )}
        </div>
      )}
    </div>
  );
}
