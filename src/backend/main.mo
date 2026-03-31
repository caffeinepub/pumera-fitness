import Array "mo:core/Array";
import Map "mo:core/Map";
import Time "mo:core/Time";
import Runtime "mo:core/Runtime";
import Principal "mo:core/Principal";

actor {
  // Types
  type FitnessLog = {
    steps : Nat;
    distanceKm : Float;
    calories : Nat;
    timestamp : Time.Time;
  };

  type FitnessGoal = {
    targetSteps : Nat;
    targetDistance : Float;
    targetCalories : Nat;
  };

  type FitnessData = {
    goals : FitnessGoal;
    logs : [FitnessLog];
  };

  type MonthlyData = {
    steps : Nat;
    distance : Float;
    calories : Nat;
  };

  type YearlyData = {
    year : Nat;
    steps : Nat;
    distance : Float;
    calories : Nat;
  };

  // Storage
  let userData = Map.empty<Principal, FitnessData>();

  // Helper functions
  public shared ({ caller }) func registerUser() : async () {
    if (userData.containsKey(caller)) {
      Runtime.trap("This user is already registered");
    };
    let defaultGoals : FitnessGoal = {
      targetSteps = 10000;
      targetDistance = 8.0;
      targetCalories = 500;
    };
    let userDataEntry : FitnessData = {
      goals = defaultGoals;
      logs = [];
    };
    userData.add(caller, userDataEntry);
  };

  func getFitnessData(user : Principal) : FitnessData {
    switch (userData.get(user)) {
      case (null) { Runtime.trap("User does not exist") };
      case (?data) { data };
    };
  };

  func updateLogsRange(userId : Principal, newLog : FitnessLog) {
    let fitnessData = getFitnessData(userId);
    let updatedData : FitnessData = {
      goals = fitnessData.goals;
      logs = if (fitnessData.logs.size() >= 31) {
        fitnessData.logs.sliceToArray(1, fitnessData.logs.size()).concat([newLog]);
      } else {
        fitnessData.logs.concat([newLog]);
      };
    };
    userData.add(userId, updatedData);
  };

  // Public update functions
  public shared ({ caller }) func updateGoals(goals : FitnessGoal) : async () {
    let fitnessData = getFitnessData(caller);
    let updatedData : FitnessData = {
      goals;
      logs = fitnessData.logs;
    };
    userData.add(caller, updatedData);
  };

  public shared ({ caller }) func logFitnessData(steps : Nat, distance : Float, calories : Nat) : async () {
    let fitnessLog : FitnessLog = {
      steps;
      distanceKm = distance;
      calories;
      timestamp = Time.now();
    };
    updateLogsRange(caller, fitnessLog);
  };

  public shared ({ caller }) func logFitnessDataWithTimestamp(steps : Nat, distance : Float, calories : Nat, timestamp : Time.Time) : async () {
    let fitnessLog : FitnessLog = {
      steps;
      distanceKm = distance;
      calories;
      timestamp;
    };
    updateLogsRange(caller, fitnessLog);
  };

  // Queries
  public query ({ caller }) func getGoals() : async FitnessGoal {
    getFitnessData(caller).goals;
  };

  public query ({ caller }) func getLogs() : async [FitnessLog] {
    getFitnessData(caller).logs;
  };
};
