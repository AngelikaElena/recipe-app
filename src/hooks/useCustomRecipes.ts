import { useCustomRecipesStore } from '../stores/customRecipesStore';

export const useCustomRecipes = () => {
  const { items, loading, error, fetchAll, add, update, delete: deleteRecipe } = useCustomRecipesStore();
  return { items, loading, error, fetchAll, add, update, deleteRecipe };
};