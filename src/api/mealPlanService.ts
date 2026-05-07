import { apiClient } from './client';
import type { MealPlanItem, CreateMealPlanItem } from '../domain/types';

export const mealPlanService = {
  getAll: () => apiClient.get<MealPlanItem[]>('/mealPlan?userId=1'),
  add: (item: CreateMealPlanItem) =>
    apiClient.post<MealPlanItem>('/mealPlan', { ...item, userId: 1 }),
  update: (id: string, item: Partial<MealPlanItem>) =>
    apiClient.patch<MealPlanItem>(`/mealPlan/${id}`, item),
  delete: (id: string) => apiClient.delete(`/mealPlan/${id}`),
};