import { Language } from '../utils/translations';

export interface LocalizedRestaurantInfo {
  name: string;
  tagline: string;
  cuisine: string;
  tags: string[];
  categories: string[];
}

export const RESTAURANT_LOCALIZATION: Record<string, Record<Language, LocalizedRestaurantInfo>> = {
  'rest-khmer': {
    en: {
      name: 'Angkor Heritage & Royal Khmer Kitchen (ម្ហូបខ្មែរបុរាណ)',
      tagline: 'Authentic Royal Cambodian Cuisine • Yellow Kroeung, Steamed Fish Amok, Beef Lok Lak & Kampot Peppercorns',
      cuisine: 'Cambodian',
      tags: ['Free Delivery', 'Authentic Khmer', 'Kampot Pepper', 'Michelin Selection', 'Featured Spotlight'],
      categories: ['Royal Amok & Curries', 'Siem Reap Lok Lak & Wok', 'Phnom Penh Kuy Teav', 'Khmer Heritage Desserts'],
    },
    km: {
      name: 'ភោជនីយដ្ឋានមរតកអង្គរ និងផ្ទះបាយរាជវាំង (ម្ហូបខ្មែរបុរាណ)',
      tagline: 'ម្ហូបខ្មែររាជវាំងពិតៗ • គ្រឿងលឿង អាម៉ុកត្រីស្លឹកចេក ឡុកឡាក់សាច់គោ និងម្រេចកំពត',
      cuisine: 'ម្ហូបខ្មែរ',
      tags: ['ដឹកជញ្ជូនឥតគិតថ្លៃ', 'ម្ហូបខ្មែរពិតៗ', 'ម្រេចកំពត', 'ស្តង់ដារលំដាប់ខ្ពស់', 'ម្ហូបពិសេសប្រចាំហាង'],
      categories: ['អាម៉ុក និងការីរាជវាំង', 'ឡុកឡាក់ និងម្ហូបឆាសៀមរាប', 'គុយទាវភ្នំពេញប្រណិត', 'បង្អែមខ្មែរបុរាណ'],
    },
    zh: {
      name: '吴哥遗珍 • 皇家高棉传统厨房 (Angkor Heritage)',
      tagline: '正统柬埔寨宫廷料理 • 黄香料膏、芭蕉叶阿莫克蒸鱼、贡布黑椒爆炒牛肉粒',
      cuisine: '柬埔寨高棉菜',
      tags: ['免配送费', '正宗高棉菜', '贡布黑胡椒', '米其林甄选', '主厨精选'],
      categories: ['皇家阿莫克与咖喱', '暹粒牛肉粒与热炒', '金边皇家传统汤粉', '高棉传统甜品'],
    },
  },

  'rest-khmer-bbq': {
    en: {
      name: 'Siem Reap Night Market BBQ & Grills (សាច់អាំងសៀមរាប)',
      tagline: 'Smoky Charcoal Lemongrass Skewers, Roasted Kampot Pepper Chicken, Grilled Squid & Tuk Prahok Dip',
      cuisine: 'Cambodian',
      tags: ['Charcoal Grill', 'Street BBQ', 'Kampot Pepper', 'Best Seller'],
      categories: ['Charcoal Skewers & Grills', 'Roasted Meats & Poultry', 'Khmer Street Salads', 'Cold Drinks'],
    },
    km: {
      name: 'សាច់អាំងផ្សាររាត្រីសៀមរាប (សាច់អាំងសៀមរាប)',
      tagline: 'សាច់គោចង្កាក់អាំងគ្រឿងលឿង មាន់ដុតម្រេចកំពត មឹកអាំងទឹកត្រីកោះកុង និងទឹកប្រហុក',
      cuisine: 'ម្ហូបខ្មែរ',
      tags: ['អាំងធ្យូងធម្មជាតិ', 'សាច់អាំងរសជាតិដើម', 'ម្រេចកំពត', 'លក់ដាច់បំផុត'],
      categories: ['សាច់ចង្កាក់អាំងធ្យូង', 'សាច់មាន់ & សាច់ជ្រូកដុត', 'ញាំ និងបុកល្ហុងផ្លូវលំ', 'ភេសជ្ជៈត្រជាក់'],
    },
    zh: {
      name: '暹粒夜市炭火烤肉工坊 (Siem Reap Night Market BBQ)',
      tagline: '炭香浓郁香茅烤牛肉串、贡布黑胡椒烤土鸡、鲜烤大鱿鱼与秘制发酵香鱼蘸酱',
      cuisine: '柬埔寨高棉菜',
      tags: ['传统炭火炙烤', '街头特色烧烤', '贡布特产胡椒', '夜市热销榜首'],
      categories: ['炭火烤肉与肉串', '特色烤禽与慢烤肉', '高棉街头凉拌沙拉', '冰爽饮品'],
    },
  },

  'rest-khmer-seafood': {
    en: {
      name: 'Kep Crab Market & Kampot Pepper Seafood (ក្តាមថ្មកែប & គ្រឿងសមុទ្រ)',
      tagline: 'Wok-Tossed Kep Blue Crab with Fresh Green Kampot Peppercorns, Giant River Prawns & Sour Soups',
      cuisine: 'Cambodian',
      tags: ['Fresh Seafood', 'Free Delivery', 'Kampot Green Pepper', 'Michelin Starred Chef'],
      categories: ['Kep Blue Crab & Prawns', 'Fragrant Khmer Soups', 'Claypot Specialties', 'Side Pairings'],
    },
    km: {
      name: 'ផ្សារក្តាមកែប និងគ្រឿងសមុទ្រម្រេចកំពត (ក្តាមថ្មកែប & គ្រឿងសមុទ្រ)',
      tagline: 'ក្តាមសេះកែបឆាម្រេចខ្ចីកំពត បង្កងទន្លេមេគង្គធំៗ និងសម្លម្ជូរគ្រឿងបង្កងឈ្ងុយឆ្ងាញ់',
      cuisine: 'ម្ហូបខ្មែរ',
      tags: ['គ្រឿងសមុទ្រស្រស់', 'ដឹកជញ្ជូនឥតគិតថ្លៃ', 'ម្រេចខ្ចីកំពត', 'ចុងភៅលំដាប់ផ្កាយ'],
      categories: ['ក្តាមសេះកែប និងបង្កង', 'សម្លម្ជូរគ្រឿងខ្មែរ', 'ម្ហូបឆ្នាំងដីពិសេស', 'ម្ហូបកំដរមាត់'],
    },
    zh: {
      name: '白马蟹市与贡布青椒海鲜坊 (Kep Crab & Seafood)',
      tagline: '野生白马蓝花蟹爆炒新鲜贡布青胡椒、湄公河大头罗氏虾与特色酸辣香浓海鲜靓汤',
      cuisine: '柬埔寨高棉菜',
      tags: ['鲜活海鲜现炒', '免配送费', '特级鲜绿青胡椒', '星级主厨掌勺'],
      categories: ['白马青蟹与大虾', '高棉特色酸辣靓汤', '瓦煲特色料理', '精选佐餐搭配'],
    },
  },

  'rest-khmer-noodles': {
    en: {
      name: 'Phnom Penh Central Kuy Teav & Noodle Bar (គុយទាវភ្នំពេញ & នំបញ្ចុក)',
      tagline: 'Artisanal Nom Banh Chok, Dry-Tossed Kuy Teav Kat, Lort Cha & Crispy Khmer Spring Rolls',
      cuisine: 'Cambodian',
      tags: ['Fast Prep', 'Breakfast Favorite', 'Noodle Specialists', 'Popular'],
      categories: ['Artisan Kuy Teav', 'Nom Banh Chok Heritage', 'Wok-Fried Noodles & Lort Cha', 'Appetizers & Sides'],
    },
    km: {
      name: 'គុយទាវកាត់ភ្នំពេញ និងនំបញ្ចុកប្រណិត (គុយទាវភ្នំពេញ & នំបញ្ចុក)',
      tagline: 'គុយទាវកាត់ទឹកស៊ីអ៊ីវ នំបញ្ចុកសម្លប្រហើរ ឡតឆាសាច់គោពងទា និងណែមបំពងស្រួយ',
      cuisine: 'ម្ហូបខ្មែរ',
      tags: ['ចម្អិនរហ័ស', 'អាហារពេលព្រឹកល្បី', 'ជំនាញខាងមី និងគុយទាវ', 'ពេញនិយម'],
      categories: ['គុយទាវកាត់ប្រណិត', 'មរតកនំបញ្ចុកខ្មែរ', 'មីឆា និងឡតឆា', 'អាហារសម្រន់ & ណែម'],
    },
    zh: {
      name: '金边中央皇家粿条与传统米粉工坊 (Phnom Penh Kuy Teav)',
      tagline: '传世金边海鲜猪骨汤粿条、古法香茅高棉米粉 (Nom Banh Chok)、镬气银针粉与香脆高棉春卷',
      cuisine: '柬埔寨高棉菜',
      tags: ['闪电极速出餐', '传统早茶挚爱', '米粉世家传人', '本地老饕推荐'],
      categories: ['传统金边干拌与汤粿条', '古法高棉米粉传承', '热炒米粉与银针粉', '精美小食与脆春卷'],
    },
  },

  'rest-khmer-countryside': {
    en: {
      name: 'Battambang Countryside Kitchen (ម្ហូបស្រុកស្រែបាត់ដំបង)',
      tagline: 'Prahok Ktis with Garden Veggies, Crispy Banh Chaev Crepes, Claypot Caramelized Pork & Papaya Salad',
      cuisine: 'Cambodian',
      tags: ['Country Recipes', 'Crispy Banh Chaev', 'Farm-To-Table', 'Authentic Prahok', 'Heritage Stews'],
      categories: ['Heritage Samlor Korko & Stews', 'Prahok Dips & Salads', 'Crispy Banh Chaev Crepes', 'Claypot Home Cooking', 'Rice Plates'],
    },
    km: {
      name: 'ផ្ទះបាយស្រុកស្រែបាត់ដំបង (ម្ហូបស្រុកស្រែបាត់ដំបង)',
      tagline: 'ប្រហុកខ្ទិះជ្រលក់បន្លែ នំបាញ់ឆែវស្រួយ ខសាច់ជ្រូកឆ្នាំងដី និងបុកល្ហុងខ្មែរ',
      cuisine: 'ម្ហូបខ្មែរ',
      tags: ['ម្ហូបស្រុកស្រែ', 'នំបាញ់ឆែវស្រួយ', 'បន្លែធម្មជាតិ', 'ប្រហុកខ្មែរពិតៗ', 'សម្លកកូរបុរាណ'],
      categories: ['សម្លកកូរបុរាណ & ស៊ុប', 'ប្រហុកខ្ទិះ & ញាំបុក', 'នំបាញ់ឆែវស្រួយ', 'ម្ហូបឆ្នាំងដីស្រុកស្រែ', 'ចានបាយឈ្ងុយ'],
    },
    zh: {
      name: '马德望田园乡村家常私房菜 (Battambang Countryside)',
      tagline: '正宗发酵椰汁肉酱佐鲜蔬、酥脆高棉薄饼、瓦煲焦糖卤肉与手舂青木瓜沙拉',
      cuisine: '柬埔寨高棉菜',
      tags: ['乡村古法配方', '香脆高棉薄饼', '农场直达鲜材', '传统全味炖汤', '家常瓦煲'],
      categories: ['传世全味炖汤', '古法香鱼酱佐蔬与沙拉', '香脆高棉姜黄薄饼', '农家瓦煲慢卤', '农田香米饭'],
    },
  },

  'rest-khmer-desserts': {
    en: {
      name: 'Angkor Sweet Treats & Iced Milk Coffee (បង្អែមខ្មែរ & កាហ្វេទឹកកក)',
      tagline: 'Chek Ktis Banana in Coconut Cream, Pandan Sangkhya Sticky Rice & Authentic Khmer Drip Iced Coffee',
      cuisine: 'Cambodian',
      tags: ['Khmer Desserts', 'Artisan Coffee', 'Coconut Treats', 'Refreshing Drinks'],
      categories: ['Warm Coconut Desserts', 'Sweet Sticky Rice & Cakes', 'Khmer Artisanal Coffee', 'Tropical Refreshers'],
    },
    km: {
      name: 'បង្អែមខ្មែរអង្គរ និងកាហ្វេទឹកដោះគោទឹកកក (បង្អែមខ្មែរ & កាហ្វេទឹកកក)',
      tagline: 'ចេកខ្ទិះគ្រាប់សាគូ បាយដំណើបសង់ខ្យាស្លឹកតើយ និងកាហ្វេទឹកដោះគោទឹកកកភ្នំពេញ',
      cuisine: 'ម្ហូបខ្មែរ',
      tags: ['បង្អែមខ្មែរពិតៗ', 'កាហ្វេដំណក់បុរាណ', 'រសជាតិខ្ទិះដូងឈ្ងុយ', 'ភេសជ្ជៈស្រស់ស្រាយ'],
      categories: ['បង្អែមខ្ទិះដូងក្តៅៗ', 'បាយដំណើប & នំផ្អែម', 'កាហ្វេទឹកដោះគោខ្មែរ', 'ភេសជ្ជៈផ្លែឈើស្រស់'],
    },
    zh: {
      name: '吴哥古法甜品与特调冰滴奶咖 (Angkor Sweet Treats)',
      tagline: '浓香椰奶香蕉西米羹、斑斓香兰蒸蛋羹糯米饭与传统滴漏冰浓奶咖',
      cuisine: '柬埔寨高棉菜',
      tags: ['地道高棉传统甜点', '手工现调滴滤咖啡', '新鲜鲜榨浓椰浆', '热带冰爽解暑'],
      categories: ['温热浓椰浆甜羹', '香糯米饭与糕点', '高棉传统滴滤冰咖', '热带鲜萃清凉饮'],
    },
  },

  'rest-1': {
    en: {
      name: 'Tokyo Umami & Ramen Lab',
      tagline: 'Authentic 18-hour Tonkotsu broth, handmade ramen & artisan sushi rolls',
      cuisine: 'Japanese',
      tags: ['Michelin Recommended', 'Halal Option', 'Popular', 'Eco Packaging'],
      categories: ['Ramen Bowls', 'Signature Sushi', 'Crispy Appetizers'],
    },
    km: {
      name: 'តូក្យូអ៊ូម៉ាមី និងបន្ទប់ពិសោធន៍រ៉ាមេន (Tokyo Umami)',
      tagline: 'ទឹកស៊ុបឆ្អឹងជ្រូកដាំ ១៨ ម៉ោង មីរ៉ាមេនធ្វើដោយដៃ និងស៊ូស៊ីប្រណិត',
      cuisine: 'ម្ហូបជប៉ុន',
      tags: ['ស្តង់ដារ Michelin', 'ជម្រើសហាឡាល់', 'ពេញនិយម', 'វេចខ្ចប់បរិស្ថាន'],
      categories: ['ចានមីរ៉ាមេន', 'ស៊ូស៊ីប្រចាំហាង', 'ម្ហូបបំពងស្រួយ'],
    },
    zh: {
      name: '东京鲜味豚骨拉面工坊 (Tokyo Umami Lab)',
      tagline: '慢炖18小时纯正豚骨浓汤、手工弹牙日式拉面与匠心炙烤寿司卷',
      cuisine: '日本料理',
      tags: ['米其林甄选推荐', '清真可选', '热门爆款', '环保极简包装'],
      categories: ['招牌豚骨拉面', '主厨手握寿司', '酥脆日式前菜'],
    },
  },

  'rest-korean': {
    en: {
      name: 'Seoul Soul BBQ & Crispy Pocha (서울 포차)',
      tagline: 'Double-fried Korean sweet chili chicken, sizzling Wagyu stone pot bibimbap & kimchi stew',
      cuisine: 'Korean',
      tags: ['Crispy Chicken', 'Late Night', 'Trending', 'Halal Option'],
      categories: ['Crispy Korean Chicken', 'Sizzling Bibimbap'],
    },
    km: {
      name: 'សេអ៊ូលសូលសាច់អាំង និងមាន់បំពង (Seoul Soul Pocha)',
      tagline: 'មាន់បំពងស្រួយបែបកូរ៉េ បាយឆាថ្មក្តៅសាច់គោវ៉ាហ្គ្យូ និងស៊ុបគីមឈី',
      cuisine: 'ម្ហូបកូរ៉េ',
      tags: ['មាន់បំពងស្រួយ', 'បើកយប់ជ្រៅ', 'កំពុងពេញនិយម', 'ជម្រើសហាឡាល់'],
      categories: ['មាន់បំពងស្រួយកូរ៉េ', 'បាយឆាថ្មក្តៅ'],
    },
    zh: {
      name: '首尔灵魂烤肉与韩式炸鸡布车 (Seoul Soul Pocha)',
      tagline: '双重慢炸蜂蜜蒜香脆皮炸鸡、热石锅和牛石锅拌饭与老泡菜豆腐浓汤',
      cuisine: '韩国料理',
      tags: ['双炸极脆炸鸡', '深夜深夜食堂', '潮流榜单榜首', '清真可选'],
      categories: ['韩式双炸脆皮炸鸡', '滋滋滚烫石锅拌饭'],
    },
  },

  'rest-vietnamese': {
    en: {
      name: 'Saigon Lotus & Pho Lab',
      tagline: '24-Hour simmered Wagyu beef Pho, crusty roast pork Banh Mi & fresh herb summer rolls',
      cuisine: 'Vietnamese',
      tags: ['24-Hour Broth', 'Crispy Baguettes', 'Gluten-Free Options'],
      categories: ['Artisan Pho', 'Crispy Banh Mi'],
    },
    km: {
      name: 'សៃហ្គនឡូទូស និងហ្វឺ (Saigon Lotus & Pho)',
      tagline: 'ហ្វឺសាច់គោវ៉ាហ្គ្យូទឹកស៊ុបដាំ ២៤ ម៉ោង នំប៉័ងប៉ាតេ និងគួងបន្លែស្រស់',
      cuisine: 'ម្ហូបវៀតណាម',
      tags: ['ទឹកស៊ុបដាំ ២៤ ម៉ោង', 'នំប៉័ងស្រួយ', 'ជម្រើសគ្មានជាតិស្អិត'],
      categories: ['ហ្វឺសាច់គោប្រណិត', 'នំប៉័ងប៉ាតេស្រួយ'],
    },
    zh: {
      name: '西贡莲花河粉工坊 (Saigon Lotus & Pho)',
      tagline: '24小时文火慢熬和牛生牛粉、酥皮烤肉法包与清新香草米纸春卷',
      cuisine: '越南料理',
      tags: ['24小时慢炖高汤', '酥脆金黄法包', '无麸质选项'],
      categories: ['传统匠心越南河粉', '酥脆法式夹肉法包'],
    },
  },

  'rest-2': {
    en: {
      name: 'Bella Napoli Woodfired Pizzeria',
      tagline: 'Neapolitan sourdough crust baked in a 900°F volcanic stone oven with San Marzano tomatoes',
      cuisine: 'Italian',
      tags: ['Free Delivery', 'Woodfired', 'Artisan Cheese'],
      categories: ['Artisan Pizza', 'Fresh Handmade Pasta'],
    },
    km: {
      name: 'ភីហ្សាដុតអុសបែលឡាណាប៉ូលី (Bella Napoli Pizza)',
      tagline: 'ម្សៅភីហ្សាត្រាំ ៤៨ ម៉ោង ដុតក្នុងឡថ្មភ្នំភ្លើង ៩០០ អង្សា ជាមួយប៉េងប៉ោះអ៊ីតាលី',
      cuisine: 'ម្ហូបអ៊ីតាលី',
      tags: ['ដឹកជញ្ជូនឥតគិតថ្លៃ', 'ដុតក្នុងឡអុស', 'ឈីសទឹកដោះក្របី'],
      categories: ['ភីហ្សាដុតអុសប្រណិត', 'ប៉ាស្តាធ្វើដោយដៃ'],
    },
    zh: {
      name: '那不勒斯木柴窑烤披萨坊 (Bella Napoli Pizzeria)',
      tagline: '48小时低温慢发酵酸种面团，900°F火山石窑炉木柴现烤玛格丽特披萨',
      cuisine: '意式料理',
      tags: ['免配送费', '纯正果木明火柴烤', '原产水牛莫扎里拉芝士'],
      categories: ['那不勒斯窑烤披萨', '手工自制生意面'],
    },
  },
};
