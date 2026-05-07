import { useMealPlanStore } from '../stores/mealPlanStore';

export const useMealPlan = () => {
  const { items, loading, error, fetchItems, addItem, updateItem, deleteItem } = useMealPlanStore();
  return { items, loading, error, fetchItems, addItem, updateItem, deleteItem };
};