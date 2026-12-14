import { MenuItem, Restaurant } from '../types';
import { Language } from './translations';
import { LocalizedDishInfo, COOKING_VIDEOS, DISHES_PART1 } from '../data/localizedDishesPart1';
import { DISHES_PART2 } from '../data/localizedDishesPart2';
import { RESTAURANT_LOCALIZATION, LocalizedRestaurantInfo } from '../data/localizedRestaurants';

export { COOKING_VIDEOS };
export type { LocalizedDishInfo, LocalizedRestaurantInfo };
export { RESTAURANT_LOCALIZATION };

// Merged registry of all 34 dishes
export const DISH_LOCALIZATION: Record<string, Record<Language, LocalizedDishInfo>> = {
  ...DISHES_PART1,
  ...DISHES_PART2,
};

// Dietary tags translations dictionary
export const DIETARY_LOCALIZATION: Record<string, Record<Language, string>> = {
  'Chef Special': {
    en: "Chef's Special",
    km: 'មេចុងភៅពិសេស',
    zh: '主厨特制',
  },
  'Gluten-Free': {
    en: 'Gluten-Free',
    km: 'គ្មានជាតិស្អិត (Gluten-Free)',
    zh: '无麸质 (Gluten-Free)',
  },
  'Spicy': {
    en: 'Spicy',
    km: 'ហឹរឈ្ងុយឆ្ងាញ់',
    zh: '香辣开胃',
  },
  'Vegetarian': {
    en: 'Vegetarian',
    km: 'ម្ហូបបួស',
    zh: '素食 (蛋奶素)',
  },
  'Vegan': {
    en: 'Vegan',
    km: 'បួសសុទ្ធ',
    zh: '纯素 (无动物成分)',
  },
  'Halal': {
    en: 'Halal',
    km: 'ហាឡាល់ (Halal)',
    zh: '清真认证 (Halal)',
  },
  'Eco Packaging': {
    en: '100% Eco Packaging',
    km: 'វេចខ្ចប់បរិស្ថាន ១០០%',
    zh: '100% 环保降解包装',
  },
};

// Removable ingredients translations dictionary
export const REMOVABLE_INGREDIENTS: Record<string, Record<Language, string>> = {
  'No Onions 🧅': {
    en: 'No Onions 🧅',
    km: 'កុំដាក់ខ្ទឹមបារាំង 🧅',
    zh: '免洋葱 🧅',
  },
  'No Cilantro 🌿': {
    en: 'No Cilantro 🌿',
    km: 'កុំដាក់ជីរវ៉ាន់ស៊ុយ 🌿',
    zh: '免香菜 🌿',
  },
  'No Garlic 🧄': {
    en: 'No Garlic 🧄',
    km: 'កុំដាក់ខ្ទឹមស 🧄',
    zh: '免大蒜 🧄',
  },
  'No Peanuts 🥜': {
    en: 'No Peanuts 🥜',
    km: 'កុំដាក់សណ្ដែកដី 🥜',
    zh: '免花生 🥜',
  },
  'No Chili Seeds 🌶️': {
    en: 'No Chili Seeds 🌶️',
    km: 'កុំដាក់គ្រាប់ម្ទេស 🌶️',
    zh: '去辣椒籽 🌶️',
  },
  'Sauce on Side 🥣': {
    en: 'Sauce on Side 🥣',
    km: 'ដាក់ទឹកជ្រលក់ដោយឡែក 🥣',
    zh: '酱料另盛 🥣',
  },
};

// Customization groups & choices dictionary
export const CUSTOMIZATION_CHOICES: Record<string, Record<Language, string>> = {
  // Egg options
  'sunny_side': {
    en: 'Crispy Khmer Fried Egg (Runny Yolk)',
    km: 'ពងទាចៀនស្រួយ (ពងក្រហមជ័រព្នៅ)',
    zh: '香煎高棉脆边荷包蛋 (流心蛋黄)',
  },
  'no_egg': {
    en: 'No Egg',
    km: 'មិនដាក់ពងទា',
    zh: '不加蛋',
  },
  // Sauces & Addons
  'extra_pepper': {
    en: 'Extra Ground Kampot Black Pepper (PGI)',
    km: 'ថែមម្រេចខ្មៅកំពតសុទ្ធបុក',
    zh: '加量现磨原产地贡布黑胡椒',
  },
  'koh_kong_sauce': {
    en: 'Spicy Koh Kong Sweet Lime Garlic Dip (ទឹកត្រីកោះកុង)',
    km: 'ទឹកត្រីកោះកុងក្រូចឆ្មាខ្ទឹមស',
    zh: '国公秘制酸辣青柠蒜泥蘸酱',
  },
};

export const CUSTOMIZATION_GROUPS: Record<string, Record<Language, string>> = {
  'egg_addon': {
    en: 'Crispy Fried Egg',
    km: 'ពងទាចៀនស្រួយ',
    zh: '香煎荷包蛋搭配',
  },
  'kampot_dip': {
    en: 'Dipping Sauce Additions',
    km: 'ទឹកជ្រលក់បន្ថែម',
    zh: '特色风味蘸酱加料',
  },
};

/**
 * Returns localized dish information with full fidelity and fallback
 */
export function getLocalizedDish(dish: MenuItem, lang: Language): LocalizedDishInfo {
  if (!dish) {
    return {
      name: 'Chef Specialty',
      description: 'Artisan culinary delight prepared fresh with quality ingredients.',
      category: 'Main Course',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'Crafted with farm-fresh organic ingredients cooked to perfection.',
      steps: ['Prepared with care by master chefs.'],
    };
  }

  const direct = DISH_LOCALIZATION[dish.id];
  if (direct && direct[lang]) {
    return direct[lang];
  }

  let defaultVideo = COOKING_VIDEOS.panSearing;
  const lower = (dish.name || '') + ' ' + (dish.category || '');
  if (/soup|ramen|pho|korko|kuy teav|ស៊ុប|កកូរ|គុយទាវ|汤|拉面|河粉/i.test(lower)) {
    defaultVideo = COOKING_VIDEOS.potBoiling;
  } else if (/wok|crab|fry|stir|noodle|ឆា|ក្តាម|មី|炒|蟹|粉/i.test(lower)) {
    defaultVideo = COOKING_VIDEOS.wokStirfry;
  } else if (/rice|amok|steam|បាយ|អាម៉ុក|ចំហុយ|饭|蒸/i.test(lower)) {
    defaultVideo = COOKING_VIDEOS.steamingRice;
  }

  if (lang === 'zh') {
    return {
      name: dish.name || '精选美馔',
      description: dish.description || '严选上乘新鲜食材，主厨特调烹制。',
      category: dish.category || '招牌主食',
      videoUrl: defaultVideo,
      chefSecret: '严格精选当日新鲜食材，遵循传统手工工艺烹制，保留原汁原味。',
      steps: [
        '工序一：备料与手工香辛料精心调制。',
        '工序二：明火掌控适宜火候慢煨或快炒出镬气。',
        '工序三：精致装盘，淋上主厨特调原汁酱料。',
      ],
    };
  }

  if (lang === 'km') {
    return {
      name: dish.name || 'មុខម្ហូបពិសេស',
      description: dish.description || 'ចម្អិនដោយយកចិត្តទុកដាក់ជាមួយគ្រឿងផ្សំស្រស់ៗប្រចាំថ្ងៃ។',
      category: dish.category || 'មុខម្ហូបប្រចាំហាង',
      videoUrl: defaultVideo,
      chefSecret: 'ចម្អិនដោយយកចិត្តទុកដាក់ជាមួយគ្រឿងផ្សំស្រស់ៗប្រចាំថ្ងៃ។',
      steps: [
        'ដំណាក់កាលទី១៖ រៀបចំគ្រឿងផ្សំស្រស់ៗប្រចាំថ្ងៃ។',
        'ដំណាក់កាលទី២៖ ចម្អិនតាមកម្ដៅភ្លើងត្រឹមត្រូវដើម្បីរក្សាជាតិផ្អែម។',
        'ដំណាក់កាលទី៣៖ រៀបចំដាក់ចានយ៉ាងស្អាតជាមួយទឹកជ្រលក់ពិសេស។',
      ],
    };
  }

  return {
    name: dish.name || 'Gourmet Dish',
    description: dish.description || 'Crafted with farm-fresh organic ingredients cooked to perfection.',
    category: dish.category || 'Specialty',
    videoUrl: defaultVideo,
    chefSecret: 'Crafted with farm-fresh organic ingredients cooked to perfection.',
    steps: [
      'Step 1: Prep fresh artisan ingredients and measure house-made sauces.',
      'Step 2: Cook under controlled heat to lock in natural aromas.',
      'Step 3: Plate artistically with signature house garnish.',
    ],
  };
}

/**
 * Returns localized restaurant information with full fidelity and fallback
 */
export function getLocalizedRestaurant(restaurant: Restaurant, lang: Language): LocalizedRestaurantInfo {
  if (!restaurant) {
    return {
      name: 'Restaurant',
      tagline: 'Gourmet Dining Experience',
      cuisine: 'Gourmet',
      tags: ['Express Delivery'],
      categories: ['Main Menu'],
    };
  }

  const direct = RESTAURANT_LOCALIZATION[restaurant.id];
  if (direct && direct[lang]) {
    const loc = direct[lang];
    return {
      name: loc.name || restaurant.name || 'Restaurant',
      tagline: loc.tagline || restaurant.tagline || '',
      cuisine: loc.cuisine || restaurant.cuisine || '',
      tags: Array.isArray(loc.tags) ? loc.tags : (Array.isArray(restaurant.tags) ? restaurant.tags : []),
      categories: Array.isArray(loc.categories) ? loc.categories : (Array.isArray(restaurant.categories) ? restaurant.categories : []),
    };
  }

  return {
    name: restaurant.name || 'Restaurant',
    tagline: restaurant.tagline || '',
    cuisine: restaurant.cuisine || '',
    tags: Array.isArray(restaurant.tags) ? restaurant.tags : [],
    categories: Array.isArray(restaurant.categories) ? restaurant.categories : [],
  };
}

/**
 * Returns localized dietary label
 */
export function getLocalizedDietaryTag(tag: string, lang: Language): string {
  if (DIETARY_LOCALIZATION[tag] && DIETARY_LOCALIZATION[tag][lang]) {
    return DIETARY_LOCALIZATION[tag][lang];
  }
  return tag;
}

/**
 * Returns localized removable ingredient label
 */
export function getLocalizedRemovableIngredient(item: string, lang: Language): string {
  if (REMOVABLE_INGREDIENTS[item] && REMOVABLE_INGREDIENTS[item][lang]) {
    return REMOVABLE_INGREDIENTS[item][lang];
  }
  return item;
}

/**
 * Returns localized customization choice label
 */
export function getLocalizedChoiceName(choiceId: string, defaultName: string, lang: Language): string {
  if (CUSTOMIZATION_CHOICES[choiceId] && CUSTOMIZATION_CHOICES[choiceId][lang]) {
    return CUSTOMIZATION_CHOICES[choiceId][lang];
  }
  return defaultName;
}

/**
 * Returns localized customization group title
 */
export function getLocalizedGroupTitle(groupId: string, defaultTitle: string, lang: Language): string {
  if (CUSTOMIZATION_GROUPS[groupId] && CUSTOMIZATION_GROUPS[groupId][lang]) {
    return CUSTOMIZATION_GROUPS[groupId][lang];
  }
  return defaultTitle;
}
