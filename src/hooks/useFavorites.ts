import { useFavoritesStore } from '../stores/favoritesStore';
export const useFavorites = () => {
  const { items, loading, fetchFavorites, addFavorite, removeFavorite, isFavorite } = useFavoritesStore();
  return { items, loading, fetchFavorites, addFavorite, removeFavorite, isFavorite };
};