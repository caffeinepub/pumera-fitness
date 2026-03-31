import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Flame, Footprints, Route, TrendingUp } from "lucide-react";
import { useMemo, useState } from "react";
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useGetGoals, useGetLogs } from "../hooks/useQueries";

const MONTHS = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December",
];

const SAMPLE_DAILY: Record<
  string,
  Array<{
    day: number;
    steps: number;
    distance: number;
    calories: number;
    pace: number;
  }>
> = {
  May: Array.from({ length: 31 }, (_, i) => ({
    day: i + 1,
    steps: Math.floor(7000 + Math.sin(i * 0.7) * 3000 + Math.random() * 2000),
    distance: Number.parseFloat(
      (4 + Math.sin(i * 0.7) * 2 + Math.random()).toFixed(1),
    ),
    calories: Math.floor(300 + Math.sin(i * 0.7) * 150 + Math.random() * 100),
    pace: Number.parseFloat((5.0 + Math.sin(i * 0.3) * 0.5).toFixed(1)),
  })),
  April: Array.from({ length: 30 }, (_, i) => ({
    day: i + 1,
    steps: Math.floor(6500 + Math.sin(i * 0.6) * 2500 + Math.random() * 2000),
    distance: Number.parseFloat(
      (3.8 + Math.sin(i * 0.6) * 1.8 + Math.random()).toFixed(1),
    ),
    calories: Math.floor(280 + Math.sin(i * 0.6) * 140 + Math.random() * 100),
    pace: Number.parseFloat((5.2 + Math.sin(i * 0.4) * 0.4).toFixed(1)),
  })),
};

const currentMonth = MONTHS[new Date().getMonth()];

interface TooltipProps {
  active?: boolean;
  payload?: Array<{ value: number; name: string; color: string }>;
  label?: string | number;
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
        Day {label}
      </p>
      {payload.map((p) => (
        <p key={p.name} style={{ color: p.color }}>
          {p.name}: <strong>{p.value}</strong>
        </p>
      ))}
    </div>
  );
}

export function MonthlyPage() {
  const [selectedMonth, setSelectedMonth] = useState(currentMonth);
  const { data: logs } = useGetLogs();
  const { data: goals } = useGetGoals();

  const dailyData = useMemo(() => {
    if (logs && logs.length > 0) {
      return logs.slice(0, 30).map((log, i) => ({
        day: i + 1,
        steps: Number(log.steps),
        distance: log.distanceKm,
        calories: Number(log.calories),
        pace: 5.2,
      }));
    }
    return SAMPLE_DAILY[selectedMonth] || SAMPLE_DAILY.May;
  }, [logs, selectedMonth]);

  const totals = useMemo(
    () => ({
      steps: dailyData.reduce((s, d) => s + d.steps, 0),
      distance: Number.parseFloat(
        dailyData.reduce((s, d) => s + d.distance, 0).toFixed(1),
      ),
      calories: dailyData.reduce((s, d) => s + d.calories, 0),
      avgSteps: Math.round(
        dailyData.reduce((s, d) => s + d.steps, 0) / dailyData.length,
      ),
    }),
    [dailyData],
  );

  const goalTargets = goals
    ? {
        steps: Number(goals.targetSteps),
        calories: Number(goals.targetCalories),
        distance: goals.targetDistance,
      }
    : { steps: 10000, calories: 600, distance: 8 };

  const statCards = [
    {
      label: "TOTAL STEPS",
      value: totals.steps.toLocaleString(),
      icon: <Footprints size={18} />,
      color: "oklch(0.55 0.22 10)",
      pct: Math.min(
        100,
        Math.round((totals.avgSteps / goalTargets.steps) * 100),
      ),
    },
    {
      label: "TOTAL DISTANCE",
      value: `${totals.distance} km`,
      icon: <Route size={18} />,
      color: "oklch(0.92 0.22 145)",
      pct: Math.min(
        100,
        Math.round((totals.distance / (goalTargets.distance * 30)) * 100),
      ),
    },
    {
      label: "TOTAL CALORIES",
      value: `${totals.calories.toLocaleString()} kcal`,
      icon: <Flame size={18} />,
      color: "oklch(0.65 0.28 300)",
      pct: Math.min(
        100,
        Math.round((totals.calories / (goalTargets.calories * 30)) * 100),
      ),
    },
    {
      label: "AVG DAILY STEPS",
      value: totals.avgSteps.toLocaleString(),
      icon: <TrendingUp size={18} />,
      color: "oklch(0.75 0.18 60)",
      pct: Math.min(
        100,
        Math.round((totals.avgSteps / goalTargets.steps) * 100),
      ),
    },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div className="flex items-center justify-between flex-wrap gap-4">
        <div>
          <p
            className="font-display uppercase tracking-[0.3em] text-xs mb-1"
            style={{ color: "oklch(0.55 0.22 10)" }}
          >
            FITNESS TRACKING
          </p>
          <h1
            className="font-display font-black uppercase text-4xl"
            style={{ color: "oklch(0.95 0.015 230)" }}
          >
            MONTHLY REPORT
          </h1>
        </div>
        <Select value={selectedMonth} onValueChange={setSelectedMonth}>
          <SelectTrigger
            data-ocid="monthly.month.select"
            className="w-48 border font-display font-semibold uppercase tracking-wider text-sm"
            style={{
              background: "oklch(0.14 0.025 245)",
              borderColor: "oklch(0.88 0.15 205 / 20%)",
              color: "oklch(0.95 0.015 230)",
            }}
          >
            <SelectValue />
          </SelectTrigger>
          <SelectContent
            style={{
              background: "oklch(0.14 0.025 245)",
              borderColor: "oklch(0.88 0.15 205 / 20%)",
            }}
          >
            {MONTHS.map((m) => (
              <SelectItem
                key={m}
                value={m}
                className="font-display uppercase tracking-wider text-sm"
                style={{ color: "oklch(0.95 0.015 230)" }}
              >
                {m}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {statCards.map((card) => (
          <div
            key={card.label}
            className="rounded-2xl p-5 border"
            style={{
              background: "oklch(0.14 0.025 245)",
              borderColor: "oklch(0.95 0.015 230 / 8%)",
            }}
            data-ocid={`monthly.stat.card.${card.label}`}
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
              className="font-mono-data font-bold text-2xl mb-3"
              style={{ color: "oklch(0.95 0.015 230)" }}
            >
              {card.value}
            </p>
            <div
              className="h-1.5 rounded-full"
              style={{ background: "oklch(0.18 0.028 245)" }}
            >
              <div
                className="h-full rounded-full transition-all duration-700"
                style={{
                  width: `${card.pct}%`,
                  background: card.color,
                  boxShadow: `0 0 8px ${card.color}`,
                }}
              />
            </div>
            <p
              className="text-xs mt-1"
              style={{ color: "oklch(0.68 0.025 230)" }}
            >
              {card.pct}% of monthly goal
            </p>
          </div>
        ))}
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div
          className="rounded-2xl p-6 border"
          style={{
            background: "oklch(0.14 0.025 245)",
            borderColor: "oklch(0.95 0.015 230 / 8%)",
          }}
          data-ocid="monthly.steps.card"
        >
          <p
            className="font-display font-bold uppercase tracking-widest text-xs mb-4"
            style={{ color: "oklch(0.55 0.22 10)" }}
          >
            DAILY STEPS
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={dailyData}>
              <defs>
                <linearGradient id="stepsGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="oklch(0.55 0.22 10)"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="oklch(0.55 0.22 10)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.95 0.015 230 / 5%)"
              />
              <XAxis
                dataKey="day"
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
              <Area
                type="monotone"
                dataKey="steps"
                name="Steps"
                stroke="oklch(0.55 0.22 10)"
                strokeWidth={2}
                fill="url(#stepsGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div
          className="rounded-2xl p-6 border"
          style={{
            background: "oklch(0.14 0.025 245)",
            borderColor: "oklch(0.95 0.015 230 / 8%)",
          }}
          data-ocid="monthly.distance.card"
        >
          <p
            className="font-display font-bold uppercase tracking-widest text-xs mb-4"
            style={{ color: "oklch(0.92 0.22 145)" }}
          >
            DAILY DISTANCE (km)
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <AreaChart data={dailyData}>
              <defs>
                <linearGradient id="distGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop
                    offset="5%"
                    stopColor="oklch(0.92 0.22 145)"
                    stopOpacity={0.3}
                  />
                  <stop
                    offset="95%"
                    stopColor="oklch(0.92 0.22 145)"
                    stopOpacity={0}
                  />
                </linearGradient>
              </defs>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.95 0.015 230 / 5%)"
              />
              <XAxis
                dataKey="day"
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
              <Area
                type="monotone"
                dataKey="distance"
                name="km"
                stroke="oklch(0.92 0.22 145)"
                strokeWidth={2}
                fill="url(#distGrad)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div
          className="rounded-2xl p-6 border"
          style={{
            background: "oklch(0.14 0.025 245)",
            borderColor: "oklch(0.95 0.015 230 / 8%)",
          }}
          data-ocid="monthly.calories.card"
        >
          <p
            className="font-display font-bold uppercase tracking-widest text-xs mb-4"
            style={{ color: "oklch(0.65 0.28 300)" }}
          >
            DAILY CALORIES
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <BarChart data={dailyData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.95 0.015 230 / 5%)"
              />
              <XAxis
                dataKey="day"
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
                dataKey="calories"
                name="kcal"
                fill="oklch(0.65 0.28 300)"
                radius={[2, 2, 0, 0]}
              />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div
          className="rounded-2xl p-6 border"
          style={{
            background: "oklch(0.14 0.025 245)",
            borderColor: "oklch(0.95 0.015 230 / 8%)",
          }}
          data-ocid="monthly.pace.card"
        >
          <p
            className="font-display font-bold uppercase tracking-widest text-xs mb-4"
            style={{ color: "oklch(0.75 0.18 60)" }}
          >
            AVG PACE (min/km)
          </p>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={dailyData}>
              <CartesianGrid
                strokeDasharray="3 3"
                stroke="oklch(0.95 0.015 230 / 5%)"
              />
              <XAxis
                dataKey="day"
                tick={{ fill: "oklch(0.68 0.025 230)", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
              />
              <YAxis
                tick={{ fill: "oklch(0.68 0.025 230)", fontSize: 10 }}
                axisLine={false}
                tickLine={false}
                domain={[4, 7]}
              />
              <Tooltip content={<CustomTooltip />} />
              <Line
                type="monotone"
                dataKey="pace"
                name="min/km"
                stroke="oklch(0.75 0.18 60)"
                strokeWidth={2}
                dot={false}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
}
