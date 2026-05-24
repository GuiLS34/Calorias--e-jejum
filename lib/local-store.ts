"use client";

import { AppData } from "@/lib/types";

const fallbackData: AppData = {
  meals: [],
  goal: { dailyCalories: 2000 },
  fasts: [],
  profile: { name: "" },
};

export function loadUserData(userId: string): AppData {
  if (typeof window === "undefined") return fallbackData;

  const raw = window.localStorage.getItem(storageKey(userId));
  if (!raw) return fallbackData;

  try {
    return { ...fallbackData, ...JSON.parse(raw) };
  } catch {
    return fallbackData;
  }
}

export function saveUserData(userId: string, data: AppData) {
  window.localStorage.setItem(storageKey(userId), JSON.stringify(data));
}

function storageKey(userId: string) {
  return `calorias-jejum:${userId}`;
}
