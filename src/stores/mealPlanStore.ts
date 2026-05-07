import { create } from 'zustand';
import type { MealPlanItem, CreateMealPlanItem } from '../domain/types';
import { mealPlanService } from '../api/mealPlanService';

interface MealPlanState {
  items: MealPlanItem[];
  loading: boolean;
  error: string | null;
  fetchItems: () => Promise<void>;
  addItem: (item: CreateMealPlanItem) => Promise<void>;
  updateItem: (id: string, item: Partial<MealPlanItem>) => Promise<void>;
  deleteItem: (id: string) => Promise<void>;
}

export const useMealPlanStore = create<MealPlanState>((set, get) => ({
  items: [],
  loading: false,
  error: null,
  fetchItems: async () => {
    set({ loading: true, error: null });
    try {
      const data = await mealPlanService.getAll();
      set({ items: data, loading: false });
    } catch (err) {
      set({ error: (err as Error).message, loading: false });
    }
  },
  addItem: async (item) => {
    try {
      const newItem = await mealPlanService.add(item);
      set({ items: [...get().items, newItem] });
    } catch (err) {
      set({ error: (err as Error).message });
    }
  },
  updateItem: async (id, item) => {
    try {
      const updated = await mealPlanService.update(id, item);
      set({ items: get().items.map(i => i.id === id ? updated : i) });
    } catch (err) {
      set({ error: (err as Error).message });
    }
  },
  deleteItem: async (id) => {
    try {
      await mealPlanService.delete(id);
      set({ items: get().items.filter(i => i.id !== id) });
    } catch (err) {
      set({ error: (err as Error).message });
    }
  },
}));