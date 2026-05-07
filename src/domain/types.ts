export interface Recipe {
  id: string;
  name: string;
  ingredients: string[];
  instructions: string;
  prepTime: number;
  caloriesPerServing: number;
  vitamins: string[];
  imageUrl?: string;
}

// src/domain/types.ts

export interface ApiRecipe {
  id: number;
  title: string;
  image: string;
  imageType: string;
}

export interface MealPlanItem {
  id: string;
  userId: number;          
  date: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  recipeId: string;
  recipeSource: 'custom' | 'favorite';
  servings: number;
  calories: number;        // итого за порции
}
export type CreateMealPlanItem = Omit<MealPlanItem, 'id' | 'userId'>;

export interface UserProfile {
  id?: number;
  userId: number;
  sex: 'male' | 'female';
  age: number;
  height: number;      // см
  weight: number;      // кг
  activityLevel: 'sedentary' | 'light' | 'moderate' | 'active';
  goal: 'lose' | 'maintenance' | 'gain';
  dailyCalorieTarget?: number; // вычисляемое
}

export interface WeightEntry {
  date: string;
  weight: number;
}

export interface FoodDiaryEntry {
  id?: string;
  date: string;
  mealType: 'breakfast' | 'lunch' | 'dinner' | 'snack';
  recipeId?: string;
  recipeSource?: 'custom' | 'favorite';
  customName?: string;
  calories: number;
}

export interface VitaminDeficit {
  vitamin: string;
  deficitPercent: number;
  recommendation: string;
}

export interface HealthData {
  id?: number; 
  userId: number;
  profile: UserProfile;
  weightHistory: WeightEntry[];
  foodDiary: FoodDiaryEntry[];
}

export interface WeeklySummary {
  totalCalories: number;
  targetCalories: number;
  deficit: number;               // отрицательное = перебор
  deficits: VitaminDeficit[];
}