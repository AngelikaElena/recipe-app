export interface SpoonacularRecipe {
  id: number;
  title: string;
  image: string;
  ingredients?: string[];
  instructions?: string;
  prepTime?: number;
  calories?: number;
  vitamins?: string[];
}

// Расширенная база моковых рецептов
const mockRecipes: SpoonacularRecipe[] = [
  // Супы
  { id: 1, title: 'Куриный суп', image: 'https://avatars.mds.yandex.net/get-entity_search/1720441/1213245279/S600xU_2x', ingredients: ['курица', 'морковь', 'лук', 'картофель', 'зелень'], instructions: 'Сварить бульон, добавить овощи.', prepTime: 60, calories: 250, vitamins: ['A', 'B6', 'C'] },
  { id: 2, title: 'Борщ', image: 'https://avatars.mds.yandex.net/get-entity_search/2265709/1243844058/S600xU_2x', ingredients: ['свекла', 'капуста', 'морковь', 'картофель', 'томатная паста'], instructions: 'Сварить бульон, добавить овощи.', prepTime: 90, calories: 300, vitamins: ['A', 'C', 'K'] },
  { id: 3, title: 'Щи', image: 'https://avatars.mds.yandex.net/get-entity_search/5396253/1254812917/S600xU_2x', ingredients: ['капуста', 'картофель', 'морковь', 'лук', 'томаты'], instructions: 'Сварить на мясном бульоне.', prepTime: 70, calories: 220, vitamins: ['C', 'K'] },
  { id: 4, title: 'Суп-пюре тыквенный', image: 'https://avatars.mds.yandex.net/get-vertis-journal/3911415/fbb6a65b-f670-4750-96d6-ed1d19c1475e.jpg/1600x1600', ingredients: ['тыква', 'сливки', 'лук', 'чеснок'], instructions: 'Варить, затем взбить блендером.', prepTime: 40, calories: 180, vitamins: ['A', 'E'] },
  { id: 5, title: 'Солянка', image: 'https://avatars.mds.yandex.net/get-entity_search/10702890/1215187549/S600xU_2x', ingredients: ['колбаса', 'огурцы соленые', 'оливки', 'лимон'], instructions: 'Варить на мясном бульоне.', prepTime: 80, calories: 350, vitamins: ['B1', 'B12'] },
  // Пиццы
  { id: 6, title: 'Пицца Маргарита', image: 'https://i.pinimg.com/originals/69/39/ae/6939ae05170ad8f032a962782272c8c1.jpg', ingredients: ['тесто', 'томатный соус', 'моцарелла', 'базилик'], instructions: 'Выпекать 15 минут.', prepTime: 30, calories: 800, vitamins: ['A', 'C'] },
  { id: 7, title: 'Пицца с салями', image: 'https://i.pinimg.com/736x/0d/f3/c8/0df3c8e4978408e3120640fa9bc06a66.jpg', ingredients: ['тесто', 'соус', 'моцарелла', 'салями'], instructions: 'Выпекать 15 минут.', prepTime: 30, calories: 900, vitamins: ['B12', 'D'] },
  { id: 8, title: 'Пицца с прошутто', image: 'https://i.pinimg.com/originals/7c/12/0e/7c120e7fa8af7d067de0767874afaeff.jpg', ingredients: ['тесто', 'соус', 'прошутто', 'рукола'], instructions: 'Выпекать 15 минут.', prepTime: 30, calories: 850, vitamins: ['B6', 'K'] },
  { id: 9, title: 'Пицца Четыре сыра', image: 'https://avatars.mds.yandex.net/get-entity_search/2057179/1211789430/S600xU_2x', ingredients: ['тесто', 'соус', 'моцарелла', 'дорблю', 'пармезан'], instructions: 'Выпекать 15 минут.', prepTime: 30, calories: 950, vitamins: ['A', 'B2'] },
  // Паста
  { id: 10, title: 'Паста Карбонара', image: 'https://avatars.mds.yandex.net/get-entity_search/2269087/1262407044/S600xU_2x', ingredients: ['спагетти', 'бекон', 'яйца', 'пармезан'], instructions: 'Смешать, прогреть.', prepTime: 20, calories: 700, vitamins: ['B12', 'D'] },
  { id: 11, title: 'Паста Болоньезе', image: 'https://avatars.mds.yandex.net/i?id=b054fb2e6bd4a4a8b491bf555da64d26feb3b234-7084676-images-thumbs&n=13', ingredients: ['спагетти', 'фарш', 'томатный соус'], instructions: 'Тушить мясо с соусом.', prepTime: 40, calories: 750, vitamins: ['A', 'B6'] },
  { id: 12, title: 'Паста с морепродуктами', image: 'https://magazine.tabris.ru/wp-content/uploads/2019/11/Spagetti_s_moreproduktami.jpg', ingredients: ['паста', 'креветки', 'мидии', 'чеснок'], instructions: 'Обжарить морепродукты, добавить пасту.', prepTime: 25, calories: 600, vitamins: ['B12', 'D', 'E'] },
  // Выпечка
  { id: 13, title: 'Вак-беляш', image: 'https://avatars.mds.yandex.net/i?id=bdce3a7b8b1a952fc37b6373e844e3a2_l-10641683-images-thumbs&n=13', ingredients: ['тесто', 'фарш', 'лук', 'специи'], instructions: 'Жарить во фритюре.', prepTime: 45, calories: 550, vitamins: ['B1', 'PP'] },
  { id: 14, title: 'Учпочмак', image: 'https://avatars.mds.yandex.net/i?id=e0848e2a5bacde76860ea6696499b504_l-5246115-images-thumbs&n=13', ingredients: ['тесто', 'картофель', 'баранина', 'лук'], instructions: 'Выпекать в духовке 40 минут.', prepTime: 90, calories: 480, vitamins: ['B6', 'B12'] },
  { id: 15, title: 'Курник', image: 'https://cdn.nur.kz/images/1200x675/1b424e273296df67.jpeg?version=1', ingredients: ['тесто', 'курица', 'рис', 'яйца', 'грибы'], instructions: 'Слоёный пирог с начинкой.', prepTime: 120, calories: 600, vitamins: ['A', 'B2', 'E'] },
  { id: 16, title: 'Блины', image: 'https://avatars.mds.yandex.net/get-entity_search/2338423/1236971336/S600xU_2x', ingredients: ['мука', 'молоко', 'яйца', 'масло'], instructions: 'Жарить на сковороде.', prepTime: 30, calories: 200, vitamins: ['B2', 'D'] },
  // Десерты
  { id: 17, title: 'Шоколадный торт', image: 'https://cdn.lifehacker.ru/wp-content/uploads/2023/04/shutterstock_1532438783_1681814518-1800x900.jpg', ingredients: ['мука', 'какао', 'яйца', 'сахар', 'масло'], instructions: 'Выпекать 40 минут.', prepTime: 90, calories: 450, vitamins: ['E', 'K'] },
  { id: 18, title: 'Чизкейк', image: 'https://avatars.mds.yandex.net/i?id=781cc39f4ebc4887b10ac44347493c26_l-11388048-images-thumbs&n=13', ingredients: ['сыр филадельфия', 'печенье', 'сливки'], instructions: 'Запекать в духовке.', prepTime: 60, calories: 400, vitamins: ['A', 'B2'] },
  { id: 19, title: 'Тирамису', image: 'https://avatars.mds.yandex.net/i?id=6772f5937deeb07ddbd7955db83f3e57_l-4936102-images-thumbs&n=13', ingredients: ['маскарпоне', 'печенье савоярди', 'кофе', 'какао'], instructions: 'Слоёный десерт.', prepTime: 30, calories: 380, vitamins: ['B2', 'D'] },
  { id: 20, title: 'Панкейки', image: 'https://images.gastronom.ru/LUCWGGJ_W0cOOP-8i2Zty8b3kU3HRVBY10up-ARkRqs/pr:article-content-image/g:ce/rs:auto:0:0:0/L2Ntcy9hbGwtaW1hZ2VzLzI1Zjg1NmNhLTc3YzAtNGFhMS04Y2JjLWYzMTNmZjAwODE0Zi5qcGc.webp', ingredients: ['мука', 'молоко', 'яйца', 'разрыхлитель'], instructions: 'Жарить на сковороде.', prepTime: 20, calories: 250, vitamins: ['B2', 'B6'] },
  // Салаты
  { id: 21, title: 'Цезарь с курицей', image: 'https://laz.iceni.ru/wp-content/uploads/2021/09/цезарь-с-курицей.jpg', ingredients: ['курица', 'салат', 'сухарики', 'пармезан', 'соус'], instructions: 'Нарезать, смешать.', prepTime: 20, calories: 350, vitamins: ['A', 'K'] },
  { id: 22, title: 'Греческий салат', image: 'https://avatars.mds.yandex.net/i?id=96c4ab9b22e9c5de00846c0389c02e21_l-5281839-images-thumbs&n=13', ingredients: ['огурцы', 'помидоры', 'фета', 'оливки', 'масло'], instructions: 'Нарезать, заправить.', prepTime: 15, calories: 220, vitamins: ['C', 'K'] },
  { id: 23, title: 'Оливье', image: 'https://www.koolinar.ru/all_image/article/2/2567/article-75db24da-207b-4672-a1fa-8afb3e41c353_large.jpg', ingredients: ['колбаса', 'картофель', 'морковь', 'огурцы', 'майонез'], instructions: 'Нарезать, заправить.', prepTime: 30, calories: 400, vitamins: ['B1', 'E'] },
  // Вторые блюда
  { id: 24, title: 'Плов', image: 'https://avatars.mds.yandex.net/i?id=6e07a0ffd53f5aba071339d427ebfa5d_l-5326382-images-thumbs&n=13', ingredients: ['рис', 'баранина', 'морковь', 'чеснок'], instructions: 'Обжарить, тушить.', prepTime: 90, calories: 550, vitamins: ['B1', 'B6'] },
  { id: 25, title: 'Рис с овощами', image: 'https://groupcatering.ru/wpcatering/wp-content/uploads/2021/12/ris-s-ovoshhami.jpg', ingredients: ['рис', 'морковь', 'горошек', 'кукуруза'], instructions: 'Обжарить с овощами.', prepTime: 25, calories: 300, vitamins: ['A', 'C'] },
  { id: 26, title: 'Куриное филе с брокколи', image: 'https://cdn.lifehacker.ru/wp-content/uploads/2022/07/405_1657271284-scaled.jpg', ingredients: ['курица', 'брокколи', 'сыр', 'сливки'], instructions: 'Запечь в духовке.', prepTime: 40, calories: 350, vitamins: ['B6', 'C', 'K'] },
  // Добавим ещё для разнообразия
  { id: 27, title: 'Лазанья', image: 'https://avatars.mds.yandex.net/i?id=770a470fcccbab24034d8dc37f54edf7_l-3610079-images-thumbs&n=13', ingredients: ['листы лазаньи', 'фарш', 'томатный соус', 'сыр'], instructions: 'Собрать, запечь.', prepTime: 60, calories: 800, vitamins: ['A', 'B12'] },
  { id: 28, title: 'Котлеты по-киевски', image: 'https://lefood.menu/wp-content/uploads/w_images/2022/04/recept-39411-1-1240x827.jpg', ingredients: ['куриная грудка', 'масло', 'яйцо', 'сухари'], instructions: 'Обжарить во фритюре.', prepTime: 45, calories: 600, vitamins: ['B6', 'B12'] },
  { id: 29, title: 'Сырники', image: 'https://avatars.mds.yandex.net/i?id=60c281e62bb158e2c0c905290557b6f8_l-3743543-images-thumbs&n=13', ingredients: ['творог', 'яйца', 'мука', 'сахар'], instructions: 'Жарить на сковороде.', prepTime: 20, calories: 250, vitamins: ['A', 'B2'] },
  { id: 30, title: 'Манты', image: 'https://avatars.mds.yandex.net/i?id=ac13e99b0f37a177ce248420fd36e81d_l-5235777-images-thumbs&n=13', ingredients: ['тесто', 'фарш', 'лук', 'специи'], instructions: 'Готовить на пару.', prepTime: 60, calories: 400, vitamins: ['B1', 'PP'] },
  { id: 31, title: 'Хинкали', image: 'https://avatars.mds.yandex.net/i?id=a034ba5940179372c2db16dec30a6448_l-13218119-images-thumbs&n=13', ingredients: ['тесто', 'фарш', 'кинза', 'чеснок'], instructions: 'Отварить.', prepTime: 60, calories: 420, vitamins: ['B1', 'B6'] },
  { id: 32, title: 'Рыба', image: 'https://cdn.culture.ru/images/a203c7a9-3192-5c62-b0dc-8389ff12d989', ingredients: ['филе рыбы', 'мука', 'яйца', 'масло'], instructions: 'Обжарить.', prepTime: 20, calories: 350, vitamins: ['B12', 'D'] },
  { id: 33, title: 'Мясо по-французски', image: 'https://cdn.lifehacker.ru/wp-content/uploads/2024/09/shutterstock_2239668413_1_1734348347_lh_big_x2.jpg', ingredients: ['свинина', 'лук', 'сыр', 'майонез'], instructions: 'Запечь.', prepTime: 50, calories: 550, vitamins: ['B12', 'PP'] },
  { id: 34, title: 'Голубцы', image: 'https://i.pinimg.com/originals/28/2b/d4/282bd4e5697e5e98dbd1de23aa94b18c.jpg', ingredients: ['капустные листья', 'фарш', 'рис', 'томатный соус'], instructions: 'Тушить.', prepTime: 90, calories: 450, vitamins: ['A', 'C'] },
];

export const spoonacularService = {
  searchRecipes: async (query: string): Promise<SpoonacularRecipe[]> => {
    console.log(`🔍 Поиск (мок): "${query}"`);
    await new Promise(resolve => setTimeout(resolve, 300)); // имитация задержки
    if (!query.trim()) {
      return mockRecipes; // все 34 блюда
    }
    const filtered = mockRecipes.filter(r => r.title.toLowerCase().includes(query.toLowerCase()));
    return filtered.length > 0 ? filtered : [];
  },
};