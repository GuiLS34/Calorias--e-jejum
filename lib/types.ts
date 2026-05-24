export type Meal = {
  id: string;
  name: string;
  calories: number;
  category: "Cafe" | "Almoco" | "Jantar" | "Lanche";
  date: string;
};

export type Goal = {
  dailyCalories: number;
};

export type Fast = {
  id: string;
  startedAt: string;
  endedAt?: string;
  targetHours: number;
};

export type Profile = {
  name: string;
};

export type AppData = {
  meals: Meal[];
  goal: Goal;
  fasts: Fast[];
  profile: Profile;
};
