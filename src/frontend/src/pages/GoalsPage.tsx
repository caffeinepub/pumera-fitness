import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Flame, Footprints, Loader2, Route, Target } from "lucide-react";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { useGetGoals, useGetLogs, useUpdateGoals } from "../hooks/useQueries";

export function GoalsPage() {
  const { data: goals, isLoading: goalsLoading } = useGetGoals();
  const { data: logs } = useGetLogs();
  const updateGoals = useUpdateGoals();

  const [targetSteps, setTargetSteps] = useState("10000");
  const [targetDistance, setTargetDistance] = useState("8");
  const [targetCalories, setTargetCalories] = useState("600");

  useEffect(() => {
    if (goals) {
      setTargetSteps(String(Number(goals.targetSteps)));
      setTargetDistance(String(goals.targetDistance));
      setTargetCalories(String(Number(goals.targetCalories)));
    }
  }, [goals]);

  const latestLog = logs && logs.length > 0 ? logs[logs.length - 1] : null;
  const currentSteps = latestLog ? Number(latestLog.steps) : 14350;
  const currentDistance = latestLog ? latestLog.distanceKm : 9.8;
  const currentCalories = latestLog ? Number(latestLog.calories) : 712;

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateGoals.mutateAsync({
        targetSteps: BigInt(Number.parseInt(targetSteps) || 10000),
        targetDistance: Number.parseFloat(targetDistance) || 8,
        targetCalories: BigInt(Number.parseInt(targetCalories) || 600),
      });
      toast.success("Goals updated!");
    } catch {
      toast.error("Failed to update goals");
    }
  };

  const goalItems = [
    {
      label: "Daily Steps",
      icon: <Footprints size={20} />,
      current: currentSteps,
      target: Number.parseInt(targetSteps) || 10000,
      unit: "steps",
      color: "oklch(0.55 0.22 10)",
      format: (v: number) => v.toLocaleString(),
    },
    {
      label: "Daily Distance",
      icon: <Route size={20} />,
      current: currentDistance,
      target: Number.parseFloat(targetDistance) || 8,
      unit: "km",
      color: "oklch(0.92 0.22 145)",
      format: (v: number) => v.toFixed(1),
    },
    {
      label: "Daily Calories",
      icon: <Flame size={20} />,
      current: currentCalories,
      target: Number.parseInt(targetCalories) || 600,
      unit: "kcal",
      color: "oklch(0.65 0.28 300)",
      format: (v: number) => v.toLocaleString(),
    },
  ];

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
      <div>
        <p
          className="font-display uppercase tracking-[0.3em] text-xs mb-1"
          style={{ color: "oklch(0.55 0.22 10)" }}
        >
          PERSONALIZE
        </p>
        <h1
          className="font-display font-black uppercase text-4xl"
          style={{ color: "oklch(0.95 0.015 230)" }}
        >
          FITNESS GOALS
        </h1>
      </div>

      {/* Progress cards */}
      <div className="space-y-4">
        {goalItems.map((item) => {
          const pct = Math.min(
            100,
            Math.round((item.current / item.target) * 100),
          );
          return (
            <div
              key={item.label}
              className="rounded-2xl p-6 border"
              style={{
                background: "oklch(0.14 0.025 245)",
                borderColor: "oklch(0.95 0.015 230 / 8%)",
              }}
              data-ocid={`goals.progress.card.${item.label}`}
            >
              <div className="flex items-center justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="p-2 rounded-lg"
                    style={{
                      background: `${item.color.replace("oklch", "oklch")} / 0.1`,
                      color: item.color,
                    }}
                  >
                    {item.icon}
                  </div>
                  <div>
                    <p
                      className="font-display font-bold uppercase tracking-wider text-sm"
                      style={{ color: "oklch(0.95 0.015 230)" }}
                    >
                      {item.label}
                    </p>
                    <p
                      className="text-xs"
                      style={{ color: "oklch(0.68 0.025 230)" }}
                    >
                      {item.format(item.current)} / {item.format(item.target)}{" "}
                      {item.unit}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p
                    className="font-display font-black text-3xl"
                    style={{ color: item.color }}
                  >
                    {pct}%
                  </p>
                  <p
                    className="text-xs uppercase tracking-wider"
                    style={{ color: "oklch(0.68 0.025 230)" }}
                  >
                    Complete
                  </p>
                </div>
              </div>
              <div
                className="h-2 rounded-full"
                style={{ background: "oklch(0.18 0.028 245)" }}
              >
                <div
                  className="h-full rounded-full transition-all duration-700"
                  style={{
                    width: `${pct}%`,
                    background: item.color,
                    boxShadow: `0 0 12px ${item.color}`,
                  }}
                />
              </div>
            </div>
          );
        })}
      </div>

      {/* Goal form */}
      <div
        className="rounded-2xl p-6 border"
        style={{
          background: "oklch(0.14 0.025 245)",
          borderColor: "oklch(0.88 0.15 205 / 15%)",
        }}
        data-ocid="goals.form.card"
      >
        <div className="flex items-center gap-2 mb-6">
          <Target size={20} style={{ color: "oklch(0.55 0.22 10)" }} />
          <h2
            className="font-display font-black uppercase tracking-widest text-lg"
            style={{ color: "oklch(0.95 0.015 230)" }}
          >
            SET YOUR TARGETS
          </h2>
        </div>

        {goalsLoading ? (
          <div
            className="flex items-center gap-2 py-4"
            data-ocid="goals.loading_state"
          >
            <Loader2
              size={16}
              className="animate-spin"
              style={{ color: "oklch(0.55 0.22 10)" }}
            />
            <span
              className="text-sm"
              style={{ color: "oklch(0.68 0.025 230)" }}
            >
              Loading goals...
            </span>
          </div>
        ) : (
          <form onSubmit={handleSave} className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              <div>
                <Label
                  className="font-display uppercase text-xs tracking-widest"
                  style={{ color: "oklch(0.55 0.22 10)" }}
                >
                  Daily Steps Target
                </Label>
                <Input
                  data-ocid="goals.steps.input"
                  type="number"
                  value={targetSteps}
                  onChange={(e) => setTargetSteps(e.target.value)}
                  className="mt-2 border"
                  style={{
                    background: "oklch(0.18 0.028 245)",
                    borderColor: "oklch(0.88 0.15 205 / 25%)",
                    color: "oklch(0.95 0.015 230)",
                  }}
                />
              </div>
              <div>
                <Label
                  className="font-display uppercase text-xs tracking-widest"
                  style={{ color: "oklch(0.92 0.22 145)" }}
                >
                  Daily Distance (km)
                </Label>
                <Input
                  data-ocid="goals.distance.input"
                  type="number"
                  step="0.5"
                  value={targetDistance}
                  onChange={(e) => setTargetDistance(e.target.value)}
                  className="mt-2 border"
                  style={{
                    background: "oklch(0.18 0.028 245)",
                    borderColor: "oklch(0.92 0.22 145 / 25%)",
                    color: "oklch(0.95 0.015 230)",
                  }}
                />
              </div>
              <div>
                <Label
                  className="font-display uppercase text-xs tracking-widest"
                  style={{ color: "oklch(0.65 0.28 300)" }}
                >
                  Daily Calories Target
                </Label>
                <Input
                  data-ocid="goals.calories.input"
                  type="number"
                  value={targetCalories}
                  onChange={(e) => setTargetCalories(e.target.value)}
                  className="mt-2 border"
                  style={{
                    background: "oklch(0.18 0.028 245)",
                    borderColor: "oklch(0.65 0.28 300 / 25%)",
                    color: "oklch(0.95 0.015 230)",
                  }}
                />
              </div>
            </div>
            <Button
              type="submit"
              data-ocid="goals.submit_button"
              disabled={updateGoals.isPending}
              className="font-display font-bold uppercase tracking-widest px-8"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.55 0.22 10), oklch(0.65 0.20 12))",
                color: "oklch(0.08 0.022 252)",
                boxShadow: "0 0 20px oklch(0.88 0.15 205 / 40%)",
              }}
            >
              {updateGoals.isPending ? (
                <Loader2 size={16} className="animate-spin mr-2" />
              ) : null}
              {updateGoals.isPending ? "SAVING..." : "SAVE GOALS"}
            </Button>
            {updateGoals.isSuccess && (
              <p
                className="text-sm"
                data-ocid="goals.success_state"
                style={{ color: "oklch(0.92 0.22 145)" }}
              >
                ✓ Goals saved successfully!
              </p>
            )}
            {updateGoals.isError && (
              <p
                className="text-sm"
                data-ocid="goals.error_state"
                style={{ color: "oklch(0.65 0.28 25)" }}
              >
                ✗ Failed to save goals. Please try again.
              </p>
            )}
          </form>
        )}
      </div>
    </div>
  );
}
