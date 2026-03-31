import { Flame, Footprints, Route, Trophy, Users, Zap } from "lucide-react";
import { motion } from "motion/react";
import { useMemo } from "react";
import {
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
import type { FitnessLog } from "../backend";
import { ActivityRing } from "../components/ActivityRing";
import { LogActivityModal } from "../components/LogActivityModal";
import { useGetGoals, useGetLogs } from "../hooks/useQueries";

const SAMPLE_MONTHLY = [
  { month: "Jan", distance: 48, pace: 5.8 },
  { month: "Feb", distance: 52, pace: 5.6 },
  { month: "Mar", distance: 61, pace: 5.4 },
  { month: "Apr", distance: 58, pace: 5.5 },
  { month: "May", distance: 72, pace: 5.2 },
  { month: "Jun", distance: 68, pace: 5.3 },
];

const SAMPLE_YEARLY = [
  { month: "JAN", km: 48 },
  { month: "FEB", km: 52 },
  { month: "MAR", km: 61 },
  { month: "APR", km: 58 },
  { month: "MAY", km: 72 },
  { month: "JUN", km: 68 },
  { month: "JUL", km: 75 },
  { month: "AUG", km: 80 },
  { month: "SEP", km: 65 },
  { month: "OCT", km: 70 },
  { month: "NOV", km: 55 },
  { month: "DEC", km: 42 },
];

const HEATMAP_COLORS = [
  "oklch(0.14 0.025 245)",
  "oklch(0.28 0.08 15)",
  "oklch(0.38 0.14 12)",
  "oklch(0.46 0.18 10)",
  "oklch(0.55 0.22 10)",
  "oklch(0.65 0.20 12)",
];

function getHeatmapColor(val: number): string {
  if (val === 0) return HEATMAP_COLORS[0];
  if (val < 20) return HEATMAP_COLORS[1];
  if (val < 40) return HEATMAP_COLORS[2];
  if (val < 60) return HEATMAP_COLORS[3];
  if (val < 80) return HEATMAP_COLORS[4];
  return HEATMAP_COLORS[5];
}

function generateHeatmap(): number[] {
  return Array.from({ length: 52 * 7 }, (_, i) => {
    const seed = Math.sin(i * 127.1 + 311.7) * 43758.5453;
    return Math.abs(seed - Math.floor(seed)) > 0.3
      ? Math.floor(Math.abs(seed - Math.floor(seed)) * 100)
      : 0;
  });
}

const HEATMAP_DATA = generateHeatmap();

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
        borderColor: "oklch(0.55 0.22 10 / 20%)",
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
          {p.name}: <strong>{p.value}</strong>
        </p>
      ))}
    </div>
  );
}

export function Dashboard() {
  const { data: logs } = useGetLogs();
  const { data: goals } = useGetGoals();

  const todayStats = useMemo(() => {
    if (!logs || logs.length === 0) {
      return { steps: 14350, distance: 9.8, calories: 712 };
    }
    const today = logs[logs.length - 1] as FitnessLog;
    return {
      steps: Number(today.steps),
      distance: today.distanceKm,
      calories: Number(today.calories),
    };
  }, [logs]);

  const goalTargets = useMemo(() => {
    if (!goals) return { steps: 15000, calories: 800, distance: 12 };
    return {
      steps: Number(goals.targetSteps),
      calories: Number(goals.targetCalories),
      distance: goals.targetDistance,
    };
  }, [goals]);

  const stepsPercent = Math.min(
    100,
    Math.round((todayStats.steps / goalTargets.steps) * 100),
  );
  const caloriesPercent = Math.min(
    100,
    Math.round((todayStats.calories / goalTargets.calories) * 100),
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* Hero Section */}
      <section className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center min-h-[400px]">
        <div className="space-y-6">
          <div>
            <p
              className="font-display uppercase tracking-[0.3em] text-sm mb-2"
              style={{ color: "oklch(0.55 0.22 10)" }}
            >
              INTRODUCING PUMERA
            </p>
            <h1
              className="font-display font-black uppercase leading-none text-6xl lg:text-7xl"
              style={{ color: "oklch(0.95 0.015 230)" }}
            >
              RUN YOUR
              <br />
              <span
                className="text-glow-burgundy"
                style={{ color: "oklch(0.65 0.20 12)" }}
              >
                FUTURE
              </span>
            </h1>
          </div>
          <p
            className="text-base leading-relaxed max-w-md"
            style={{ color: "oklch(0.68 0.025 230)" }}
          >
            The Puma Pumera redefines athletic performance. AI-powered
            biomechanics, adaptive cushioning, and real-time fitness tracking —
            built for those who push limits.
          </p>
          <div className="flex gap-3 flex-wrap">
            <a
              href="https://pumera-by-puma-sc0.caffeine.xyz/#caffeineAdminToken=fbc37bb7834bf707043757a71d88b45dc28003c80024bd3b2a12403e633e47b2"
              target="_blank"
              rel="noopener noreferrer"
              data-ocid="hero.primary_button"
              className="font-display font-bold uppercase tracking-widest px-8 py-3 rounded-full text-sm transition-all duration-300"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.55 0.22 10), oklch(0.65 0.20 12))",
                color: "oklch(0.95 0.015 230)",
                boxShadow: "0 0 30px oklch(0.55 0.22 10 / 50%)",
                textDecoration: "none",
              }}
            >
              EXPERIENCE PUMERA
            </a>
            <LogActivityModal />
          </div>
        </div>

        {/* Abstract Burgundy Orb — replaces shoe image */}
        <div className="flex items-center justify-center relative min-h-[320px]">
          {/* Outer ambient glow */}
          <div
            className="absolute rounded-full"
            style={{
              width: "420px",
              height: "420px",
              background:
                "radial-gradient(circle, oklch(0.45 0.20 10 / 25%), transparent 70%)",
              filter: "blur(60px)",
            }}
          />
          {/* Pulsing ring 1 */}
          <motion.div
            className="absolute rounded-full border"
            style={{
              width: "340px",
              height: "340px",
              borderColor: "oklch(0.38 0.18 10 / 30%)",
            }}
            animate={{ scale: [1, 1.04, 1], opacity: [0.4, 0.8, 0.4] }}
            transition={{
              duration: 3,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
          {/* Pulsing ring 2 */}
          <motion.div
            className="absolute rounded-full border"
            style={{
              width: "260px",
              height: "260px",
              borderColor: "oklch(0.55 0.22 10 / 50%)",
            }}
            animate={{ scale: [1, 1.06, 1], opacity: [0.5, 1, 0.5] }}
            transition={{
              duration: 2.4,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
              delay: 0.4,
            }}
          />
          {/* Core orb */}
          <motion.div
            className="absolute rounded-full"
            style={{
              width: "180px",
              height: "180px",
              background:
                "radial-gradient(circle at 35% 35%, oklch(0.65 0.20 12), oklch(0.42 0.22 10) 55%, oklch(0.25 0.12 8))",
              boxShadow:
                "0 0 60px oklch(0.55 0.22 10 / 70%), inset 0 0 30px oklch(0.65 0.20 12 / 20%)",
            }}
            animate={{ scale: [1, 1.03, 1] }}
            transition={{
              duration: 2,
              repeat: Number.POSITIVE_INFINITY,
              ease: "easeInOut",
            }}
          />
          {/* Inner highlight */}
          <div
            className="absolute rounded-full"
            style={{
              width: "80px",
              height: "80px",
              background:
                "radial-gradient(circle at 30% 30%, oklch(0.80 0.15 15 / 40%), transparent 70%)",
              transform: "translate(-30px, -30px)",
            }}
          />
          {/* Decorative arc lines */}
          <svg
            className="absolute"
            width="360"
            height="360"
            viewBox="0 0 360 360"
            style={{ opacity: 0.3 }}
            aria-hidden="true"
          >
            <circle
              cx="180"
              cy="180"
              r="150"
              fill="none"
              stroke="oklch(0.55 0.22 10)"
              strokeWidth="0.5"
              strokeDasharray="4 8"
            />
            <circle
              cx="180"
              cy="180"
              r="120"
              fill="none"
              stroke="oklch(0.65 0.20 12)"
              strokeWidth="0.5"
              strokeDasharray="2 6"
            />
          </svg>
        </div>
      </section>

      {/* FITNESS HUB */}
      <section>
        <div className="flex items-center gap-4 mb-6">
          <h2
            className="font-display font-black uppercase tracking-[0.3em] text-3xl"
            style={{ color: "oklch(0.95 0.015 230)" }}
          >
            FITNESS HUB
          </h2>
          <div
            className="flex-1 h-px"
            style={{
              background:
                "linear-gradient(90deg, oklch(0.55 0.22 10 / 40%), transparent)",
            }}
          />
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Card 1: Activity Overview */}
          <div
            className="rounded-2xl p-6 border flex flex-col items-center gap-4"
            style={{
              background: "oklch(0.14 0.025 245)",
              borderColor: "oklch(0.95 0.015 230 / 8%)",
            }}
            data-ocid="dashboard.activity.card"
          >
            <p
              className="font-display font-bold uppercase tracking-widest text-xs w-full"
              style={{ color: "oklch(0.68 0.025 230)" }}
            >
              ACTIVITY OVERVIEW
            </p>
            <div className="relative">
              <ActivityRing
                value={stepsPercent}
                size={160}
                strokeWidth={14}
                color="oklch(0.55 0.22 10)"
                label={todayStats.steps.toLocaleString()}
                sublabel="STEPS TODAY"
              />
              <div className="absolute -bottom-4 -right-4">
                <ActivityRing
                  value={caloriesPercent}
                  size={70}
                  strokeWidth={7}
                  color="oklch(0.92 0.22 145)"
                />
              </div>
            </div>
            <div className="flex items-center gap-1 mt-2">
              <span
                className="font-display font-black text-2xl"
                style={{ color: "oklch(0.92 0.22 145)" }}
              >
                {stepsPercent}%
              </span>
              <span
                className="text-xs uppercase tracking-wider"
                style={{ color: "oklch(0.68 0.025 230)" }}
              >
                goal
              </span>
            </div>
            <div className="grid grid-cols-2 gap-3 w-full mt-2">
              <div
                className="rounded-xl p-3 text-center border"
                style={{
                  background: "oklch(0.18 0.028 245)",
                  borderColor: "oklch(0.55 0.22 10 / 15%)",
                }}
              >
                <Route
                  size={14}
                  className="mx-auto mb-1"
                  style={{ color: "oklch(0.55 0.22 10)" }}
                />
                <p
                  className="font-mono-data font-bold text-lg"
                  style={{ color: "oklch(0.95 0.015 230)" }}
                >
                  {todayStats.distance.toFixed(1)}km
                </p>
                <p
                  className="text-xs uppercase tracking-wider"
                  style={{ color: "oklch(0.68 0.025 230)" }}
                >
                  Distance
                </p>
              </div>
              <div
                className="rounded-xl p-3 text-center border"
                style={{
                  background: "oklch(0.18 0.028 245)",
                  borderColor: "oklch(0.92 0.22 145 / 10%)",
                }}
              >
                <Flame
                  size={14}
                  className="mx-auto mb-1"
                  style={{ color: "oklch(0.92 0.22 145)" }}
                />
                <p
                  className="font-mono-data font-bold text-lg"
                  style={{ color: "oklch(0.95 0.015 230)" }}
                >
                  {todayStats.calories} kcal
                </p>
                <p
                  className="text-xs uppercase tracking-wider"
                  style={{ color: "oklch(0.68 0.025 230)" }}
                >
                  Calories
                </p>
              </div>
            </div>
          </div>

          {/* Card 2: Advanced Metrics */}
          <div
            className="rounded-2xl p-6 border"
            style={{
              background: "oklch(0.14 0.025 245)",
              borderColor: "oklch(0.95 0.015 230 / 8%)",
            }}
            data-ocid="dashboard.metrics.card"
          >
            <p
              className="font-display font-bold uppercase tracking-widest text-xs mb-4"
              style={{ color: "oklch(0.68 0.025 230)" }}
            >
              ADVANCED METRICS
            </p>
            <p
              className="font-display font-black uppercase text-base mb-4"
              style={{ color: "oklch(0.95 0.015 230)" }}
            >
              Monthly Synopsis
            </p>
            <div className="space-y-4">
              <div>
                <p
                  className="text-xs uppercase tracking-wider mb-1"
                  style={{ color: "oklch(0.55 0.22 10)" }}
                >
                  Run Distance (km)
                </p>
                <ResponsiveContainer width="100%" height={100}>
                  <LineChart data={SAMPLE_MONTHLY}>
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
                    <YAxis hide />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="distance"
                      name="Distance"
                      stroke="oklch(0.55 0.22 10)"
                      strokeWidth={2}
                      dot={{ fill: "oklch(0.55 0.22 10)", r: 3 }}
                      style={{
                        filter: "drop-shadow(0 0 4px oklch(0.55 0.22 10))",
                      }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div>
                <p
                  className="text-xs uppercase tracking-wider mb-1"
                  style={{ color: "oklch(0.65 0.28 300)" }}
                >
                  Avg Pace (min/km)
                </p>
                <ResponsiveContainer width="100%" height={100}>
                  <LineChart data={SAMPLE_MONTHLY}>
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
                    <YAxis hide />
                    <Tooltip content={<CustomTooltip />} />
                    <Line
                      type="monotone"
                      dataKey="pace"
                      name="Pace"
                      stroke="oklch(0.65 0.28 300)"
                      strokeWidth={2}
                      dot={{ fill: "oklch(0.65 0.28 300)", r: 3 }}
                      style={{
                        filter: "drop-shadow(0 0 4px oklch(0.65 0.28 300))",
                      }}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>
          </div>

          {/* Card 3: Yearly Synopsis */}
          <div
            className="rounded-2xl p-6 border"
            style={{
              background: "oklch(0.14 0.025 245)",
              borderColor: "oklch(0.95 0.015 230 / 8%)",
            }}
            data-ocid="dashboard.yearly.card"
          >
            <p
              className="font-display font-bold uppercase tracking-widest text-xs mb-4"
              style={{ color: "oklch(0.68 0.025 230)" }}
            >
              YEARLY SYNOPSIS
            </p>
            <ResponsiveContainer width="100%" height={140}>
              <BarChart data={SAMPLE_YEARLY} barCategoryGap="20%">
                <XAxis
                  dataKey="month"
                  tick={{ fill: "oklch(0.68 0.025 230)", fontSize: 9 }}
                  axisLine={false}
                  tickLine={false}
                />
                <YAxis hide />
                <Tooltip content={<CustomTooltip />} />
                <Bar
                  dataKey="km"
                  name="km"
                  fill="oklch(0.55 0.22 10)"
                  radius={[3, 3, 0, 0]}
                  style={{
                    filter: "drop-shadow(0 0 4px oklch(0.55 0.22 10 / 50%))",
                  }}
                />
              </BarChart>
            </ResponsiveContainer>
            <p
              className="font-display font-bold uppercase tracking-widest text-xs mt-4 mb-3"
              style={{ color: "oklch(0.68 0.025 230)" }}
            >
              FITNESS CONSISTENCY
            </p>
            <div
              className="grid gap-0.5"
              style={{ gridTemplateColumns: "repeat(52, 1fr)" }}
            >
              {Array.from({ length: 52 }, (_, week) => week).map((week) => (
                <div key={week} className="flex flex-col gap-0.5">
                  {Array.from({ length: 7 }, (_, day) => day).map((day) => {
                    const val = HEATMAP_DATA[week * 7 + day];
                    return (
                      <div
                        key={day}
                        className="rounded-sm aspect-square"
                        style={{
                          background: getHeatmapColor(val),
                          minHeight: "4px",
                        }}
                      />
                    );
                  })}
                </div>
              ))}
            </div>
            <div className="flex items-center justify-end gap-1 mt-2">
              {HEATMAP_COLORS.slice(1).map((c) => (
                <div
                  key={c}
                  className="w-3 h-3 rounded-sm"
                  style={{ background: c }}
                />
              ))}
              <span
                className="text-xs ml-1"
                style={{ color: "oklch(0.68 0.025 230)" }}
              >
                More
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Row */}
      <section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: <Zap size={24} />,
              title: "Smart Features",
              desc: "AI-powered stride analysis adapts to your biomechanics in real time.",
              color: "oklch(0.55 0.22 10)",
            },
            {
              icon: <Footprints size={24} />,
              title: "Workout Insights",
              desc: "Deep analytics on your runs — cadence, ground contact time, vertical oscillation.",
              color: "oklch(0.92 0.22 145)",
            },
            {
              icon: <Users size={24} />,
              title: "Community Challenges",
              desc: "Compete with runners worldwide. Weekly leaderboards and milestone badges.",
              color: "oklch(0.65 0.28 300)",
            },
          ].map((feat) => (
            <div
              key={feat.title}
              className="rounded-2xl p-6 border transition-all duration-300 hover:scale-[1.02]"
              style={{
                background: "oklch(0.14 0.025 245)",
                borderColor: `${feat.color} / 0.15`,
              }}
              data-ocid={`dashboard.feature.card.${feat.title.split(" ")[0].toLowerCase()}`}
            >
              <div className="mb-3" style={{ color: feat.color }}>
                {feat.icon}
              </div>
              <h3
                className="font-display font-black uppercase tracking-wider text-base mb-2"
                style={{ color: "oklch(0.95 0.015 230)" }}
              >
                {feat.title}
              </h3>
              <p
                className="text-sm leading-relaxed"
                style={{ color: "oklch(0.68 0.025 230)" }}
              >
                {feat.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Trophy */}
      <div
        className="flex items-center gap-3 p-4 rounded-xl border"
        style={{
          borderColor: "oklch(0.92 0.22 145 / 20%)",
          background: "oklch(0.92 0.22 145 / 5%)",
        }}
      >
        <Trophy size={20} style={{ color: "oklch(0.92 0.22 145)" }} />
        <p className="text-sm" style={{ color: "oklch(0.68 0.025 230)" }}>
          <span style={{ color: "oklch(0.92 0.22 145)" }}>Personal Best:</span>{" "}
          You ran 14.2km last Saturday — your longest run this year!
        </p>
      </div>
    </div>
  );
}
