import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, Plus } from "lucide-react";
import { useState } from "react";
import { toast } from "sonner";
import { useLogActivity } from "../hooks/useQueries";

export function LogActivityModal() {
  const [open, setOpen] = useState(false);
  const [steps, setSteps] = useState("");
  const [distance, setDistance] = useState("");
  const [calories, setCalories] = useState("");
  const logActivity = useLogActivity();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await logActivity.mutateAsync({
        steps: Number.parseInt(steps) || 0,
        distance: Number.parseFloat(distance) || 0,
        calories: Number.parseInt(calories) || 0,
      });
      toast.success("Activity logged!");
      setOpen(false);
      setSteps("");
      setDistance("");
      setCalories("");
    } catch {
      toast.error("Failed to log activity");
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button
          data-ocid="activity.open_modal_button"
          className="font-display font-bold uppercase tracking-widest"
          style={{
            background:
              "linear-gradient(135deg, oklch(0.88 0.15 205), oklch(0.78 0.15 205))",
            color: "oklch(0.08 0.022 252)",
            boxShadow: "0 0 20px oklch(0.88 0.15 205 / 40%)",
          }}
        >
          <Plus size={16} className="mr-2" />
          LOG ACTIVITY
        </Button>
      </DialogTrigger>
      <DialogContent
        data-ocid="activity.dialog"
        className="border"
        style={{
          background: "oklch(0.14 0.025 245)",
          borderColor: "oklch(0.88 0.15 205 / 20%)",
          color: "oklch(0.95 0.015 230)",
        }}
      >
        <DialogHeader>
          <DialogTitle
            className="font-display font-black uppercase tracking-widest text-xl"
            style={{ color: "oklch(0.88 0.15 205)" }}
          >
            LOG ACTIVITY
          </DialogTitle>
        </DialogHeader>
        <form onSubmit={handleSubmit} className="space-y-4 mt-2">
          <div>
            <Label
              className="font-display uppercase text-xs tracking-wider"
              style={{ color: "oklch(0.68 0.025 230)" }}
            >
              Steps
            </Label>
            <Input
              data-ocid="activity.steps.input"
              type="number"
              placeholder="e.g. 8500"
              value={steps}
              onChange={(e) => setSteps(e.target.value)}
              className="mt-1 border"
              style={{
                background: "oklch(0.18 0.028 245)",
                borderColor: "oklch(0.88 0.15 205 / 20%)",
                color: "oklch(0.95 0.015 230)",
              }}
            />
          </div>
          <div>
            <Label
              className="font-display uppercase text-xs tracking-wider"
              style={{ color: "oklch(0.68 0.025 230)" }}
            >
              Distance (km)
            </Label>
            <Input
              data-ocid="activity.distance.input"
              type="number"
              step="0.1"
              placeholder="e.g. 6.5"
              value={distance}
              onChange={(e) => setDistance(e.target.value)}
              className="mt-1 border"
              style={{
                background: "oklch(0.18 0.028 245)",
                borderColor: "oklch(0.88 0.15 205 / 20%)",
                color: "oklch(0.95 0.015 230)",
              }}
            />
          </div>
          <div>
            <Label
              className="font-display uppercase text-xs tracking-wider"
              style={{ color: "oklch(0.68 0.025 230)" }}
            >
              Calories
            </Label>
            <Input
              data-ocid="activity.calories.input"
              type="number"
              placeholder="e.g. 450"
              value={calories}
              onChange={(e) => setCalories(e.target.value)}
              className="mt-1 border"
              style={{
                background: "oklch(0.18 0.028 245)",
                borderColor: "oklch(0.88 0.15 205 / 20%)",
                color: "oklch(0.95 0.015 230)",
              }}
            />
          </div>
          <div className="flex gap-3 pt-2">
            <Button
              type="submit"
              data-ocid="activity.submit_button"
              disabled={logActivity.isPending}
              className="flex-1 font-display font-bold uppercase tracking-widest"
              style={{
                background:
                  "linear-gradient(135deg, oklch(0.88 0.15 205), oklch(0.78 0.15 205))",
                color: "oklch(0.08 0.022 252)",
              }}
            >
              {logActivity.isPending ? (
                <Loader2 size={16} className="animate-spin mr-2" />
              ) : null}
              {logActivity.isPending ? "SAVING..." : "SAVE ACTIVITY"}
            </Button>
            <Button
              type="button"
              data-ocid="activity.cancel_button"
              onClick={() => setOpen(false)}
              variant="outline"
              className="font-display font-bold uppercase tracking-widest border"
              style={{
                borderColor: "oklch(0.88 0.15 205 / 30%)",
                color: "oklch(0.68 0.025 230)",
              }}
            >
              CANCEL
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}
