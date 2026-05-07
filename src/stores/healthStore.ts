import { create } from 'zustand';
import type { HealthData, UserProfile, WeightEntry, FoodDiaryEntry } from '../domain/types';
import { apiClient } from '../api/client';
import { calculateTDEE } from '../utils/healthUtils';

interface HealthState {
  data: HealthData | null;
  loading: boolean;
  error: string | null;
  fetchHealthData: () => Promise<void>;
  updateProfile: (profile: UserProfile) => Promise<void>;
  addWeightEntry: (entry: WeightEntry) => Promise<void>;
  addFoodDiaryEntry: (entry: Omit<FoodDiaryEntry, 'id'>) => Promise<void>;
  removeWeightEntry: (date: string) => Promise<void>;
}

export const useHealthStore = create<HealthState>((set, get) => ({
  data: null,
  loading: false,
  error: null,
  fetchHealthData: async () => {
    set({ loading: true, error: null });
    try {
      const res = await apiClient.get<HealthData[]>('/healthData?userId=1');
      const data = res[0];
      if (!data) {
        // если нет данных, создаём пустые
        const empty: HealthData = {
          userId: 1,
          profile: {
            userId: 1,
            sex: 'female',
            age: 25,
            height: 165,
            weight: 60,
            activityLevel: 'moderate',
            goal: 'maintenance',
          },
          weightHistory: [],
          foodDiary: [],
        };
        set({ data: empty, loading: false });
      } else {
        set({ data, loading: false });
      }
    } catch (err) {
      set({ error: (err as Error).message, loading: false });
    }
  },
  removeWeightEntry: async (date) => {
  const current = get().data;
  if (!current) return;
  const newHistory = current.weightHistory.filter(w => w.date !== date);
  const updated = { ...current, weightHistory: newHistory };
  try {
    await apiClient.put(`/healthData/${current.id}`, updated);
    set({ data: updated });
  } catch (err) {
    set({ error: (err as Error).message });
  }
},
  updateProfile: async (profile) => {
    const current = get().data;
    if (!current) return;
    // Рассчитываем норму калорий
    const dailyCalorieTarget = calculateTDEE(profile);
    const updatedProfile = { ...profile, dailyCalorieTarget, userId: 1 };
    const updated = { ...current, profile: updatedProfile };
    try {
        await apiClient.put(`/healthData/${current.id}`, updated);
        set({ data: updated });
    } catch (err) {
        set({ error: (err as Error).message });
    }
    },
  addWeightEntry: async (entry) => {
    const current = get().data;
    if (!current) return;
    const newHistory = [entry, ...(current.weightHistory || [])].slice(0, 30); // последние 30
    const updated = { ...current, weightHistory: newHistory };
    try {
      await apiClient.put(`/healthData/${current.id}`, updated);
      set({ data: updated });
    } catch (err) {
      set({ error: (err as Error).message });
    }
  },
  addFoodDiaryEntry: async (entry) => {
    const current = get().data;
    if (!current) return;
    const newEntry = { ...entry, id: Date.now().toString() };
    const updated = { ...current, foodDiary: [...(current.foodDiary || []), newEntry] };
    try {
      await apiClient.put(`/healthData/${current.id}`, updated);
      set({ data: updated });
    } catch (err) {
      set({ error: (err as Error).message });
    }
  },
}));