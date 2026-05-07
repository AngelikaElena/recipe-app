export interface NutritionAnalysis {
  calories: number;
  vitamins: string[];
}

export async function analyzeRecipeText(recipeName: string, ingredients: string): Promise<NutritionAnalysis> {
  console.log(`📡 Анализ (заглушка) для рецепта: ${recipeName}`);
  // Имитация задержки сети
  await new Promise(resolve => setTimeout(resolve, 800));
  
  // Генерируем случайные, но правдоподобные значения
  const randomCalories = Math.floor(Math.random() * (800 - 200 + 1) + 200);
  const allVitamins = ['A', 'B1', 'B2', 'B6', 'B12', 'C', 'D', 'E', 'K'];
  const shuffled = [...allVitamins];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  const randomVitamins = shuffled.slice(0, Math.floor(Math.random() * 4) + 1);
  
  return { calories: randomCalories, vitamins: randomVitamins };
}