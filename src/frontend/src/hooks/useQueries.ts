import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { FitnessGoal, FitnessLog } from "../backend";
import { useActor } from "./useActor";

export function useGetLogs() {
  const { actor, isFetching } = useActor();
  return useQuery<FitnessLog[]>({
    queryKey: ["logs"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getLogs();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useGetGoals() {
  const { actor, isFetching } = useActor();
  return useQuery<FitnessGoal>({
    queryKey: ["goals"],
    queryFn: async () => {
      if (!actor)
        return {
          targetSteps: BigInt(10000),
          targetCalories: BigInt(600),
          targetDistance: 8.0,
        };
      return actor.getGoals();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useLogActivity() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async ({
      steps,
      distance,
      calories,
    }: { steps: number; distance: number; calories: number }) => {
      if (!actor) throw new Error("No actor");
      await actor.logFitnessData(BigInt(steps), distance, BigInt(calories));
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["logs"] });
    },
  });
}

export function useUpdateGoals() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (goals: FitnessGoal) => {
      if (!actor) throw new Error("No actor");
      await actor.updateGoals(goals);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["goals"] });
    },
  });
}
