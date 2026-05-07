import { create } from 'zustand';
import { spoonacularService, type SpoonacularRecipe } from '../api/spoonacularService';

interface RecipeState {
  // Для поиска
  searchResults: SpoonacularRecipe[];
  searchLoading: boolean;
  searchQuery: string;
  error: string | null;
  
  searchRecipes: (query: string) => Promise<void>;
  clearSearch: () => void;
}

export const useRecipeStore = create<RecipeState>((set, get) => ({
  searchResults: [],
  searchLoading: false,
  searchQuery: '',
  error: null,

  searchRecipes: async (query) => {
    console.log('store.searchRecipes called with:', query);
    set({ searchLoading: true, searchQuery: query, error: null });
    try {
      const results = await spoonacularService.searchRecipes(query);
      console.log('Results from service:', results);
      set({ searchResults: results, searchLoading: false });
    } catch (err) {
      console.error('Search error:', err);
      set({ error: (err as Error).message, searchResults: [], searchLoading: false });
    }
  },

  clearSearch: () => {
    set({ searchResults: [], searchQuery: '', searchLoading: false });
  },
}));