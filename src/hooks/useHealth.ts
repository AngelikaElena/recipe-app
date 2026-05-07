import { useHealthStore } from '../stores/healthStore';

export const useHealth = () => {
  const { data, loading, error, fetchHealthData, updateProfile, addWeightEntry, addFoodDiaryEntry, removeWeightEntry } = useHealthStore();
  return { data, loading, error, fetchHealthData, updateProfile, addWeightEntry, addFoodDiaryEntry, removeWeightEntry };
};