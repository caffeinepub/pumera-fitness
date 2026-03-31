import { Calendar, Flame, Footprints, Route } from "lucide-react";
import { useMemo } from "react";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useGetLogs } from "../hooks/useQueries";

const YEARLY_SAMPLE = [
  { month: "JAN", steps: 248000, distance: 187, calories: 14800 },
  { month: "FEB", steps: 268000, distance: 201, calories: 16200 },
  { month: "MAR", steps: 312000, distance: 234, calories: 18900 },
  { month: "APR", steps: 295000, distance: 221, calories: 17700 },
  { month: "MAY", steps: 340000, distance: 255, calories: 20500 },
  { month: "JUN", steps: 328000, distance: 246, calories: 19700 },
  { month: "JUL", steps: 355000, distance: 266, calories: 21300 },
  { month: "AUG", steps: 380000, distance: 285, calories: 22800 },
  { month: "SEP", steps: 310000, distance: 233, calories: 18600 },
  { month: "OCT", steps: 335000, distance: 251, calories: 20100 },
  { month: "NOV", steps: 272000, distance: 204, calories: 16300 },
  { month: "DEC", steps: 198000, distance: 149, calories: 11900 },
];

const HEATMAP_COLORS = [
  "oklch(0.14 0.025 245)",
  "oklch(0.35 0.10 220)",
  "oklch(0.55 0.15 205)",
  "oklch(0.75 0.17 170)",
  "oklch(0.55 0.22 10)",
  "oklch(0.65 0.28 300)",
];

function getHeatColor(val: number): string {
  if (val === 0) return HEATMAP_COLORS[0];
  if (val < 20) return HEATMAP_COLORS[1];
  if (val < 40) return HEATMAP_COLORS[2];
  if (val < 60) return HEATMAP_COLORS[3];
  if (val < 80) return HEATMAP_COLORS[4];
  return HEATMAP_COLORS[5];
}

const HEATMAP_DATA = Array.from({ length: 52 * 7 }, (_, i) => {
  const seed = Math.sin(i * 127.1 + 311.7) * 43758.5453;
  return Math.abs(seed - Math.floor(seed)) > 0.3
    ? Math.floor(Math.abs(seed - Math.floor(seed)) * 100)
    : 0;
});

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string;
}

function CustomTooltip({ active, payload, label }: TooltipProps) {
  if (!active || !payload?.length) return null;
  return (
    <div
      className="rounded-lg p-3 border text-xs"
      style={{
        background: "oklch(0.14 0.025 245)",
        borderColor: "oklch(0.88 0.15 205 / 20%)",
      }}
    >
      <p
        className="font-display uppercase tracking-widest mb-1"
        style={{ color: "oklch(0.68 0.025 230)" }}
      >
        {label}
      </p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <strong>{p.value.toLocaleString()}</strong>
        </p>
      ))}
    </div>
  );
}

export function YearlyPage() {
  const { data: logs } = useGetLogs();

  const yearlyData = useMemo(() => {
    if (!logs || logs.length === 0) return YEARLY_SAMPLE;
    // Aggregate by month
    const byMonth: Record<
      number,
      { steps: number; distance: number; calories: number }
    > = {};
    for (const log of logs) {
      const date = new Date(Number(log.timestamp) / 1_000_000);
      const m = date.getMonth();
      if (!byMonth[m]) byMonth[m] = { steps: 0, distance: 0, calories: 0 };
      byMonth[m].steps += Number(log.steps);
      byMonth[m].distance += log.distanceKm;
      byMonth[m].calories += Number(log.calories);
    }
    return YEARLY_SAMPLE.map((s, i) =>
      byMonth[i] ? { ...s, ...byMonth[i] } : s,
    );
  }, [logs]);

  const totals = useMemo(
    () => ({
      steps: yearlyData.reduce((s, d) => s + d.steps, 0),
      distance: yearlyData.reduce((s, d) => s + d.distance, 0),
      calories: yearlyData.reduce((s, d) => s + d.calories, 0),
      activeDays: Math.floor(HEATMAP_DATA.filter((v) => v > 0).length),
    }),
    [yearlyData],
  );

  const MONTH_LABELS = [
    "JAN",
    "FEB",
    "MAR",
    "APR",
    "MAY",
    "JUN",
    "JUL",
    "AUG",
    "SEP",
    "OCT",
    "NOV",
    "DEC",
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <p
          className="font-display uppercase tracking-[0.3em] text-xs mb-1"
          style={{ color: "oklch(0.55 0.22 10)" }}
        >
          2026 OVERVIEW
        </p>
        <h1
          className="font-display font-black uppercase text-4xl"
          style={{ color: "oklch(0.95 0.015 230)" }}
        >
          YEARLY SYNOPSIS
        </h1>
      </div>

      {/* Totals */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          {
            label: "TOTAL STEPS",
            value: totals.steps.toLocaleString(),
            icon: <Footprints size={18} />,
            color: "oklch(0.55 0.22 10)",
          },
          {
            label: "TOTAL DISTANCE",
            value: `${totals.distance.toFixed(0)} km`,
            icon: <Route size={18} />,
            color: "oklch(0.92 0.22 145)",
          },
          {
            label: "TOTAL CALORIES",
            value: totals.calories.toLocaleString(),
            icon: <Flame size={18} />,
            color: "oklch(0.65 0.28 300)",
          },
          {
            label: "ACTIVE DAYS",
            value: totals.activeDays.toString(),
            icon: <Calendar size={18} />,
            color: "oklch(0.75 0.18 60)",
          },
        ].map((card) => (
          <div
            key={card.label}
            className="rounded-2xl p-5 border"
            style={{
              background: "oklch(0.14 0.025 245)",
              borderColor: "oklch(0.95 0.015 230 / 8%)",
            }}
            data-ocid={`yearly.stat.card.${card.label}`}
          >
            <div
              className="flex items-center gap-2 mb-2"
              style={{ color: card.color }}
            >
              {card.icon}
              <span
                className="font-display uppercase text-xs tracking-widest"
                style={{ color: "oklch(0.68 0.025 230)" }}
              >
                {card.label}
              </span>
            </div>
            <p
              className="font-mono-data font-bold text-2xl"
              style={{ color: "oklch(0.95 0.015 230)" }}
            >
              {card.value}
            </p>
          </div>
        ))}
      </div>

      {/* Bar Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className="rounded-2xl p-6 border"
          style={{
            background: "oklch(0.14 0.025 245)",
            borderColor: "oklch(0.95 0.015 230 / 8%)",
          }}
          data-ocid="yearly.steps.card"
        >
          <p
            className="font-display font-bold uppercase tracking-widest text-xs mb-4"
            style={{ color: "oklch(0.55 0.22 10)" }}
          >
            MONTHLY STEPS
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={yearlyData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.95 0.015 230 / 5%)"
              />
              <XAxis
                dataKey="month"
                tick={{ fill: "oklch(0.68 0.025 230)", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "oklch(0.68 0.025 230)", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar dataKey="steps" name="Steps" radius={[4, 4, 0, 0]}>
                {yearlyData.map((entry) => (
                  <Cell
                    key={entry.month}
                    fill={`oklch(${0.65 + YEARLY_SAMPLE.indexOf(entry) * 0.018} 0.15 ${195 + YEARLY_SAMPLE.indexOf(entry) * 3})`}
                  />
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div
          className="rounded-2xl p-6 border"
          style={{
            background: "oklch(0.14 0.025 245)",
            borderColor: "oklch(0.95 0.015 230 / 8%)",
          }}
          data-ocid="yearly.distance.card"
        >
          <p
            className="font-display font-bold uppercase tracking-widest text-xs mb-4"
            style={{ color: "oklch(0.92 0.22 145)" }}
          >
            MONTHLY DISTANCE (km)
          </p>
          <ResponsiveContainer width="100%" height={220}>
            <BarChart data={yearlyData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.95 0.015 230 / 5%)"
              />
              <XAxis
                dataKey="month"
                tick={{ fill: "oklch(0.68 0.025 230)", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "oklch(0.68 0.025 230)", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <Tooltip content={<CustomTooltip />} />
              <Bar
                dataKey="distance"
                name="km"
                fill="oklch(0.92 0.22 145)"
                radius={[4, 4, 0, 0]}
                style={{
                  filter: "drop-shadow(0 0 4px oklch(0.92 0.22 145 / 50%))",
                }}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Heatmap */}
      <div
        className="rounded-2xl p-6 border"
        style={{
          background: "oklch(0.14 0.025 245)",
          borderColor: "oklch(0.95 0.015 230 / 8%)",
        }}
        data-ocid="yearly.heatmap.card"
      >
        <p
          className="font-display font-bold uppercase tracking-widest text-xs mb-4"
          style={{ color: "oklch(0.68 0.025 230)" }}
        >
          FITNESS CONSISTENCY — 2026
        </p>
        <div className="flex gap-6 mb-3 overflow-x-auto">
          {MONTH_LABELS.map((m) => (
            <span
              key={m}
              className="font-display text-xs uppercase tracking-widest flex-shrink-0"
              style={{
                color: "oklch(0.68 0.025 230)",
                width: "calc(100% / 12)",
              }}
            >
              {m}
            </span>
          ))}
        </div>
        <div
          className="grid gap-0.5 overflow-hidden"
          style={{ gridTemplateColumns: "repeat(52, 1fr)" }}
        >
          {Array.from({ length: 52 }, (_, w) => w).map((week) => (
            <div key={week} className="flex flex-col gap-0.5">
              {Array.from({ length: 7 }, (_, d) => d).map((day) => {
                const val = HEATMAP_DATA[week * 7 + day];
                return (
                  <div
                    key={day}
                    className="rounded-sm aspect-square"
                    style={{ background: getHeatColor(val), minHeight: "6px" }}
                  />
                );
              })}
            </div>
          ))}
        </div>
        <div className="flex items-center gap-2 mt-3">
          <span className="text-xs" style={{ color: "oklch(0.68 0.025 230)" }}>
            Less
          </span>
          {HEATMAP_COLORS.map((c) => (
            <div
              key={c}
              className="w-3 h-3 rounded-sm"
              style={{ background: c }}
            />
          ))}
          <span className="text-xs" style={{ color: "oklch(0.68 0.025 230)" }}>
            More
          </span>
        </div>
      </div>
    </div>
  );
}
