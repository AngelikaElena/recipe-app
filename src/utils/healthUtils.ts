import type { MealPlanItem, Recipe, UserProfile } from '../domain/types';

function getVitaminsFromRecipe(
  recipeId: string,
  recipeSource: string,
  ownRecipes: Recipe[]
): string[] {
  if (recipeSource === 'custom') {
    const recipe = ownRecipes.find(r => r.id === recipeId);
    return recipe?.vitamins || [];
  }
  return [];
}

export function analyzeCalories(mealPlan: MealPlanItem[], days: number = 7): {
  total: number;
  byDay: Record<string, number>;
} {
  const now = new Date();
  const startDate = new Date(now);
  startDate.setDate(now.getDate() - days);
  const filtered = mealPlan.filter(item => new Date(item.date) >= startDate);
  const total = filtered.reduce((sum, item) => sum + (item.calories || 0), 0);
  const byDay: Record<string, number> = {};
  filtered.forEach(item => {
    byDay[item.date] = (byDay[item.date] || 0) + (item.calories || 0);
  });
  return { total, byDay };
}

export function analyzeVitaminDeficits(
  mealPlan: MealPlanItem[],
  ownRecipes: Recipe[]
): { vitamin: string; deficitPercent: number; recommendation: string }[] {
  const now = new Date();
  const weekAgo = new Date(now);
  weekAgo.setDate(now.getDate() - 7);
  const relevantMeals = mealPlan.filter(item => new Date(item.date) >= weekAgo);

  const consumedVitamins: string[] = [];
  relevantMeals.forEach(meal => {
    const vitamins = getVitaminsFromRecipe(meal.recipeId, meal.recipeSource, ownRecipes);
    consumedVitamins.push(...vitamins);
  });

  const idealVitamins = ['A', 'B1', 'B2', 'B6', 'B12', 'C', 'D', 'E', 'K'];
  const result = [];

  for (const vit of idealVitamins) {
    const count = consumedVitamins.filter(v => v === vit).length;
    const deficitPercent = Math.max(0, (3 - count) / 3 * 100);
    if (deficitPercent > 30) {
      result.push({
        vitamin: vit,
        deficitPercent: Math.round(deficitPercent),
        recommendation: `Добавьте продукты, богатые витамином ${vit}`,
      });
    }
  }
  return result;
}

export function calculateTDEE(profile: UserProfile): number {
  const age = Number(profile.age);
  const height = Number(profile.height);
  const weight = Number(profile.weight);
  
  let bmr = 0;
  if (profile.sex === 'female') {
    bmr = 10 * weight + 6.25 * height - 5 * age - 161;
  } else {
    bmr = 10 * weight + 6.25 * height - 5 * age + 5;
  }
  
  let multiplier = 1.2;
  switch (profile.activityLevel) {
    case 'light': multiplier = 1.375; break;
    case 'moderate': multiplier = 1.55; break;
    case 'active': multiplier = 1.725; break;
    default: multiplier = 1.2;
  }
  
  let tdee = bmr * multiplier;
  if (profile.goal === 'lose') tdee -= 500;
  if (profile.goal === 'gain') tdee += 300;
  return Math.round(tdee);
}