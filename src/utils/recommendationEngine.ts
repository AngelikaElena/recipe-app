interface VitaminDeficit {
  vitamin: string;
  deficitPercent: number;
  recommendation: string;
}

// База продуктов и рецептов для каждого витамина
const vitaminData: Record<string, { products: string[]; recipes: string[] }> = {
  A: { products: ['морковь', 'тыква', 'шпинат', 'курага'], recipes: ['Морковный суп-пюре', 'Запечённая тыква'] },
  B1: { products: ['свинина', 'овсяные хлопья', 'фасоль'], recipes: ['Свинина с овощами', 'Овсяная каша'] },
  B2: { products: ['яйца', 'молоко', 'печень'], recipes: ['Омлет с зеленью', 'Творожная запеканка'] },
  B6: { products: ['курица', 'бананы', 'картофель', 'орехи'], recipes: ['Курица с картофелем', 'Смузи с бананом'] },
  B12: { products: ['говядина', 'рыба', 'сыр'], recipes: ['Стейк из говядины', 'Рыба запечённая'] },
  C: { products: ['цитрусовые', 'киви', 'болгарский перец', 'брокколи'], recipes: ['Салат с перцем', 'Брокколи на пару'] },
  D: { products: ['жирная рыба', 'яичные желтки', 'печень трески'], recipes: ['Лосось в духовке', 'Яйца пашот'] },
  E: { products: ['растительное масло', 'авокадо', 'орехи'], recipes: ['Греческий салат с авокадо', 'Салат с орехами'] },
  K: { products: ['шпинат', 'брокколи', 'зелёный чай'], recipes: ['Смузи со шпинатом', 'Брокколи на пару'] },
};

export function generateRecommendations(deficits: VitaminDeficit[]): string {
  if (!deficits.length) {
    return 'Отличная работа! Дефицитов витаминов не обнаружено. Продолжайте в том же духе.';
  }

  let result = 'На основе ваших дефицитов витаминов рекомендуем:\n\n';
  for (const deficit of deficits) {
    const vit = deficit.vitamin;
    const data = vitaminData[vit];
    if (data) {
      result += `🧴 **Витамин ${vit}** (дефицит ${deficit.deficitPercent}%):\n`;
      result += `   - Продукты: ${data.products.join(', ')}.\n`;
      result += `   - Рецепты: ${data.recipes.join(', ')}.\n\n`;
    } else {
      result += `🧴 **Витамин ${vit}** – добавьте в рацион разнообразные овощи, фрукты и белок.\n\n`;
    }
  }
  result += '✨ Сбалансированное питание поможет восполнить недостающие витамины!';
  return result;
}