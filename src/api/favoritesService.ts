import { apiClient } from './client';

export interface Favorite {
  id: string;
  userId: number;
  apiRecipeId: number;
  title: string;
  image: string;
  prepTime?: number;
  calories?: number;
  vitamins?: string[];
  ingredients?: string[];
  instructions?: string;
}

export const favoritesService = {
  getAll: () => apiClient.get<Favorite[]>('/favorites?userId=1'),
  add: (favorite: Omit<Favorite, 'id' | 'userId'>) => 
    apiClient.post<Favorite>('/favorites', { ...favorite, userId: 1 }),
  delete: (id: string) => apiClient.delete(`/favorites/${id}`),
};