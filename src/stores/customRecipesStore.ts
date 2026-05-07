import { create } from 'zustand';
import type { Recipe } from '../domain/types';
import { apiClient } from '../api/client';

interface CustomRecipesState {
  items: Recipe[];
  loading: boolean;
  error: string | null;
  fetchAll: () => Promise<void>;
  add: (recipe: Omit<Recipe, 'id'>) => Promise<void>;
  update: (id: string, recipe: Partial<Recipe>) => Promise<void>;
  delete: (id: string) => Promise<void>;
}

export const useCustomRecipesStore = create<CustomRecipesState>((set, get) => ({
  items: [],
  loading: false,
  error: null,
  fetchAll: async () => {
    set({ loading: true });
    try {
      const data = await apiClient.get<Recipe[]>('/customRecipes?userId=1');
      set({ items: data, loading: false, error: null });
    } catch (err) {
      set({ error: (err as Error).message, loading: false });
    }
  },
  add: async (recipe) => {
    try {
      const newRecipe = await apiClient.post<Recipe>('/customRecipes', { ...recipe, userId: 1 });
      set({ items: [...get().items, newRecipe] });
    } catch (err) {
      console.error(err);
      set({ error: (err as Error).message });
    }
  },
  update: async (id, recipe) => {
    try {
      const updated = await apiClient.patch<Recipe>(`/customRecipes/${id}`, recipe);
      set({ items: get().items.map(r => r.id === id ? updated : r) });
    } catch (err) {
      console.error(err);
      set({ error: (err as Error).message });
    }
  },
  delete: async (id) => {
    try {
      await apiClient.delete(`/customRecipes/${id}`);
      set({ items: get().items.filter(r => r.id !== id) });
    } catch (err) {
      console.error(err);
      set({ error: (err as Error).message });
    }
  },
}));