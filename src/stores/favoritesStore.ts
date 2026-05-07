import { create } from 'zustand';
import { favoritesService } from '../api/favoritesService';
import type { Favorite } from '../api/favoritesService';

interface FavoritesState {
  items: Favorite[];
  loading: boolean;
  error: string | null;
  fetchFavorites: () => Promise<void>;
  addFavorite: (recipe: Omit<Favorite, 'id' | 'userId'>) => Promise<void>;
  removeFavorite: (id: string) => Promise<void>;
  isFavorite: (apiRecipeId: number) => boolean;
}

export const useFavoritesStore = create<FavoritesState>((set, get) => ({
  items: [],
  loading: false,
  error: null,
  fetchFavorites: async () => {
    set({ loading: true, error: null });
    try {
      const data = await favoritesService.getAll();
      set({ items: data, loading: false });
    } catch (err) {
      set({ error: (err as Error).message, loading: false });
    }
  },
  addFavorite: async (recipe) => {
    try {
      const newFavorite = await favoritesService.add(recipe);
      set({ items: [...get().items, newFavorite] });
    } catch (err) {
      set({ error: (err as Error).message });
    }
  },
  removeFavorite: async (id) => {
    try {
      await favoritesService.delete(id);
      set({ items: get().items.filter(item => item.id !== id) });
    } catch (err) {
      set({ error: (err as Error).message });
    }
  },
  isFavorite: (apiRecipeId) => {
    return get().items.some(item => item.apiRecipeId === apiRecipeId);
  },
}));