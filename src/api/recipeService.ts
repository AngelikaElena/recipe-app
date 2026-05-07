import { apiClient } from './client';
import type { Recipe } from '../domain/types';

export const recipeService = {
  getAll: () => apiClient.get<Recipe[]>('/recipes?userId=1'),
  getById: (id: string) => apiClient.get<Recipe>(`/recipes/${id}`),
  create: (recipe: Omit<Recipe, 'id'>) => apiClient.post<Recipe>('/recipes', { ...recipe, userId: 1 }),
  update: (id: string, recipe: Partial<Recipe>) => apiClient.patch<Recipe>(`/recipes/${id}`, recipe),
  delete: (id: string) => apiClient.delete(`/recipes/${id}`),
};