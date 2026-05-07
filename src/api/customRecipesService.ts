import { apiClient } from './client';
import type { Recipe } from '../domain/types';

export const customRecipesService = {
  getAll: () => apiClient.get<Recipe[]>('/customRecipes?userId=1'),
  getById: (id: string) => apiClient.get<Recipe>(`/customRecipes/${id}`),
  create: (recipe: Omit<Recipe, 'id'>) => apiClient.post<Recipe>('/customRecipes', { ...recipe, userId: 1 }),
  update: (id: string, recipe: Partial<Recipe>) => apiClient.patch<Recipe>(`/customRecipes/${id}`, recipe),
  delete: (id: string) => apiClient.delete(`/customRecipes/${id}`),
};