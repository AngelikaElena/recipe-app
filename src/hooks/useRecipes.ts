import { useRecipeStore } from '../stores/recipeStore';
export const useRecipes = () => {
  const { searchResults, searchLoading, searchQuery, searchRecipes, clearSearch } = useRecipeStore();
  return { searchResults, searchLoading, searchQuery, searchRecipes, clearSearch };
};