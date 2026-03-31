import type { Principal } from "@icp-sdk/core/principal";
export interface Some<T> {
    __kind__: "Some";
    value: T;
}
export interface None {
    __kind__: "None";
}
export type Option<T> = Some<T> | None;
export type Time = bigint;
export interface FitnessLog {
    calories: bigint;
    steps: bigint;
    distanceKm: number;
    timestamp: Time;
}
export interface FitnessGoal {
    targetSteps: bigint;
    targetCalories: bigint;
    targetDistance: number;
}
export interface backendInterface {
    getGoals(): Promise<FitnessGoal>;
    getLogs(): Promise<Array<FitnessLog>>;
    logFitnessData(steps: bigint, distance: number, calories: bigint): Promise<void>;
    logFitnessDataWithTimestamp(steps: bigint, distance: number, calories: bigint, timestamp: Time): Promise<void>;
    registerUser(): Promise<void>;
    updateGoals(goals: FitnessGoal): Promise<void>;
}
