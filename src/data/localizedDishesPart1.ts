import { Language } from '../utils/translations';

export interface LocalizedDishInfo {
  name: string;
  description: string;
  category: string;
  videoUrl: string;
  chefSecret: string;
  steps: string[];
}

export const COOKING_VIDEOS = {
  wokStirfry: '/videos/wok_stirfry.webm',
  potBoiling: '/videos/pot_boiling.webm',
  panSearing: '/videos/pan_searing.webm',
  steamingRice: '/videos/steaming_rice.webm',
};

export const DISHES_PART1: Record<string, Record<Language, LocalizedDishInfo>> = {
  'dish-kh-101': {
    en: {
      name: 'Royal Steamed Fish Amok in Banana Leaf (អាម៉ុកត្រី)',
      description: "Cambodia's national culinary treasure. Wild barramundi fish fillet gently steamed in artisanal banana leaf cup with golden lemongrass kroeung paste, rich coconut cream, noni leaves (sluk ngor), egg custard, and coconut cream drizzle.",
      category: 'Royal Amok & Curries',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: 'Fresh pounded yellow kroeung with wild Tonle Sap fish and gentle steam in banana leaf gives the signature custard texture.',
      steps: [
        'Mortar-pound fresh yellow lemongrass, turmeric, galangal, kaffir lime zest, and garlic kroeung.',
        'Whisk rich first-press coconut cream, farm duck egg custard, fermented fish essence, and wild Tonle Sap fish.',
        'Fold in tender noni leaves (sluk ngor), pour into folded banana leaf cups, and steam gently to silky soufflé perfection.',
      ],
    },
    zh: {
      name: '芭蕉叶皇家清蒸阿莫克鱼 Royal Fish Amok (អាម៉ុកត្រី)',
      description: '柬埔寨传世国宝级名菜。野生金目鲈鱼柳搭配现捣金黄香茅膏 (Kroeung)、第一道初榨浓椰浆、野生诺丽叶与鸭蛋嫩羹，于折叠香蕉叶杯中温火慢蒸至如舒芙蕾般丝滑入口。',
      category: '皇家阿莫克与咖喱',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: '坚持古法手工石臼现捣黄香茅膏，选用新鲜诺丽叶垫底，椰奶蛋羹如布丁般鲜嫩无腥。',
      steps: [
        '手工石臼现捣香茅、黄姜、高良姜、青柠叶与大蒜制成金黄高棉香料膏 (Kroeung)。',
        '融入初榨纯浓椰浆、本地鸭蛋嫩糊、特制高棉鱼露与洞里萨湖野生鲜鱼片。',
        '铺垫野生诺丽叶 (Sluk Ngor)，盛入折叠香蕉叶杯，文火清蒸至如法式舒芙蕾般丝滑滑嫩。',
      ],
    },
    km: {
      name: 'អាម៉ុកត្រីរាជវាំងចំហុយស្លឹកចេក (Royal Steamed Fish Amok)',
      description: 'មរតកម្ហូបខ្មែរដ៍ពិសិដ្ឋ។ សាច់ត្រីស្រស់ចំហុយក្នុងកន្ទោងស្លឹកចេក ជាមួយគ្រឿងលឿងបុកថ្មីៗ ខ្ទិះដូងដើម ស្លឹកញ ពងទា និងស្រោចខ្ទិះដូងឈ្ងុយឆ្ងាញ់។',
      category: 'អាម៉ុក និងការីរាជវាំង',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: 'ប្រើប្រាស់ត្រីបឹងទន្លេសាបស្រស់លាយគ្រឿងបុកថ្មីៗ និងចំហុយស្លឹកចេកដើម្បីបានរសជាតិឈ្ងុយឆ្ងាញ់ពិតៗ។',
      steps: [
        'បុកគ្រឿងលឿងស្រស់ (គល់ស្លឹកគ្រៃ រមៀត រំដេង ស្លឹកក្រូចសើច ខ្ទឹមស) ក្នុងត្បាល់ថ្ម។',
        'កូរច្របល់ខ្ទិះដូងដើម ពងទាស្រែ ជាមួយសាច់ត្រីបឹងទន្លេសាបស្រស់។',
        'ទ្រាប់ស្លឹកញខ្ចី ខ្ចប់ស្លឹកចេក រួចយកទៅចំហុយរហូតដល់ឡើងក្លិនឈ្ងុយ និងទន់រលោង។',
      ],
    },
  },

  'dish-kh-korko-1': {
    en: {
      name: 'Traditional Royal Samlor Korko with Roasted Rice (សម្លកកូរខ្មែរបុរាណ)',
      description: "Cambodia's revered ancestral stew. Tonle Sap catfish and crispy pork belly simmered in freshly pounded yellow kroeung, fermented prahok, toasted crushed rice (អង្ករលីង), green papaya, pumpkin, pea eggplants, yardlong beans, moringa, and wild bitter gourd leaves.",
      category: 'Heritage Samlor Korko & Soups',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'Toasting jasmine rice until reddish gold, crushing it finely, and adding it to simmered prahok soup creates the iconic hearty aroma.',
      steps: [
        'Sear fresh catfish and pork belly in fragrant yellow kroeung paste and artisanal prahok broth.',
        'Toast jasmine rice until reddish golden, mortar-crush into aromatic powder, and stir into the bubbling pot.',
        'Simmer with raw green papaya, sweet pumpkin, pea eggplants, moringa leaves, and wild greens until deeply integrated.',
      ],
    },
    zh: {
      name: '传统皇家全味养生浓汤配炒米 Samlor Korko (សម្លកកូរខ្មែរបុរាណ)',
      description: '柬埔寨千年传世家传养生大炖汤。精选洞里萨湖野生鲜鲶鱼与酥香五花肉，融入现捣金黄香料膏、高棉发酵香鱼酱，拌入自制现炒金黄香米粉 (Angkor Ling)，与青木瓜、南瓜、小野茄、长豆、辣木叶及苦瓜嫩叶同煲。',
      category: '传世全味汤与养生靓汤',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: '将茉莉香米炒至微焦金红再细磨入汤，配合微量优质熟发酵鱼膏，汤体稠香鲜醇，回甘悠长。',
      steps: [
        '以金黄香料膏与传统发酵鱼酱 (Prahok) 煸炒腌制鲜鲶鱼块与五花肉。',
        '慢火翻炒本地茉莉香米至金黄微焦，现磨成特有炒米粉 (Angkor Ling) 拌入汤底增稠提香。',
        '文火慢煨青木瓜、南瓜、小野茄、辣木叶与野生苦瓜嫩叶，熬制出醇厚浓郁的柬埔寨传世养生炖汤。',
      ],
    },
    km: {
      name: 'សម្លកកូរខ្មែរបុរាណជាមួយអង្ករលីង (Traditional Samlor Korko)',
      description: 'សម្លប្រចាំជាតិខ្មែរដ៍ល្បីល្បាញ។ សាច់ត្រីអណ្តែងបឹងទន្លេសាប និងសាច់ជ្រូកបីជាន់ រំងាស់ជាមួយគ្រឿងលឿង ប្រហុក អង្ករលីង ល្ហុងខ្ចី ល្ពៅ ត្រប់ពុតលំញង ស្លឹកម្រុំ និងស្លឹកបាស។',
      category: 'សម្លកកូរបុរាណ និងស៊ុប',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'លីងអង្ករឲ្យឡើងក្រហមឈ្ងុយបុកឲ្យម៉ត់ បង់ចូលសម្លកកូរដើម្បីទទួលបានទឹកខាប់ឈ្ងុយឆ្ងាញ់។',
      steps: [
        'លីងសាច់ត្រីអណ្តែង និងសាច់ជ្រូកបីជាន់ជាមួយគ្រឿងលឿង និងទឹកប្រហុកដ៍ឈ្ងុយឆ្ងាញ់។',
        'លីងអង្ករផ្កាម្លិះឲ្យឡើងពណ៌ក្រហមឈ្ងុយ បុកឲ្យម៉ត់ រួចកូរចូលក្នុងឆ្នាំងសម្ល។',
        'ដាក់បន្លែចម្រុះ (ល្ហុងខ្ចី ល្ពៅផ្អែម ត្រប់ពុតលំញង ស្លឹកម្រុំ ស្លឹកបាស) រំងាស់ឲ្យចូលជាតិសព្វសាច់។',
      ],
    },
  },

  'dish-kh-amok-prawn': {
    en: {
      name: 'Giant River Prawn Amok in Young Coconut (អាម៉ុកបង្កងដូងខ្ចី)',
      description: 'Mekong giant freshwater river prawns baked inside a whole fresh young green coconut with lemongrass kroeung curry custard, sweet coconut juice reduction, noni leaves, and toasted coconut flakes.',
      category: 'Royal Amok & Curries',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: 'Baking inside a fresh young coconut infuses natural coconut water sweetness directly into the custard and prawn meat.',
      steps: [
        'Prep whole fresh green coconut, pouring out fresh juice for the curry reduction.',
        'Wok-toss giant Mekong river prawns in golden lemongrass kroeung paste, kaffir lime, and duck egg custard.',
        'Spoon into coconut shell with tender coconut meat, and bake slowly until rich and custard-soft.',
      ],
    },
    zh: {
      name: '整只椰青焗湄公河大头虾阿莫克 (អាម៉ុកបង្កងដូងខ្ចី)',
      description: '野生湄公河大头罗氏虾盛入整只新鲜青椰中焗烤，配以金黄香茅咖喱蛋羹、新鲜椰青水提纯高汤、鲜诺丽叶与慢烤椰子脆片。',
      category: '皇家阿莫克与咖喱',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: '青椰原汁原壳文火焗烤，椰水清甜沁入虾肉与蛋羹中，香甜不腻。',
      steps: [
        '开整只青椰取汁，原汁用于慢调香料咖喱蛋羹。',
        '将野生湄公河罗氏虾与黄香茅膏、青柠叶及鸭蛋液拌匀。',
        '装入鲜椰壳中文火清蒸焗烤至浓稠嫩滑，撒上微焦香椰片。',
      ],
    },
    km: {
      name: 'អាម៉ុកបង្កងទន្លេមេគង្គដូងខ្ចី (Giant River Prawn Amok)',
      description: 'បង្កងទន្លេមេគង្គធំៗ ចម្អិនក្នុងផ្លែដូងខ្ចីទាំងមូល ជាមួយគ្រឿងអាម៉ុកលឿង ខ្ទិះដូង ពងទា និងសាច់ដូងខ្ចីទន់ឈ្ងុយឆ្ងាញ់។',
      category: 'អាម៉ុក និងការីរាជវាំង',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: 'ចម្អិនក្នុងផ្លែដូងខ្ចីស្រស់ដើម្បីឲ្យជាតិផ្អែមទឹកដូងជ្រាបចូលក្នុងសាច់បង្កង។',
      steps: [
        'ចិតផ្លែដូងខ្ចីស្រស់ យកទឹកដូងមកកូរផ្សំជាមួយគ្រឿងការីអាម៉ុក។',
        'កូរច្របល់បង្កងទន្លេជាមួយគ្រឿងលឿង ខ្ទិះដូង និងពងទាស្រែ។',
        'ដួសដាក់ក្នុងផ្លែដូង រួចយកទៅចំហុយឲ្យឆ្អិនទន់ល្មម។',
      ],
    },
  },

  'dish-kh-102': {
    en: {
      name: 'Siem Reap Beef Lok Lak with Kampot Pepper Lime Dip (ឡុកឡាក់សាច់គោ)',
      description: 'Prime Angus beef tenderloin cubes wok-seared in garlic soy reduction and palm sugar glaze over crisp lettuce, sweet tomatoes, and served with iconic fresh Kampot black pepper and lime dip (ទឹកម្រេចក្រូចឆ្មា).',
      category: 'Siem Reap Lok Lak & Wok',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'Flash-searing beef tenderloin in a scorching wok for precisely 75 seconds locks in juices while caramelizing palm sugar.',
      steps: [
        'Marinate prime tenderloin cubes with crushed garlic, oyster soy reduction, and artisanal Kampot palm sugar.',
        'Wok-sear over glowing dragon-breath flames for 75 seconds until crispy outside and succulent pink center.',
        'Plate over chilled crisp lettuce and farm tomatoes with authentic crushed Kampot pepper and lime dip.',
      ],
    },
    zh: {
      name: '暹粒爆炒骰子牛肉粒佐贡布胡椒柠檬汁 (ឡុកឡាក់សាច់គោ)',
      description: '特级安格斯牛柳厚切骰子粒，大火爆炒锁汁，裹上蒜香酱油与棕榈糖焦糖蜜汁，铺于爽脆生菜与甜番茄片上，配传统现磨贡布黑胡椒青柠佐汁。',
      category: '暹粒牛肉粒与热炒',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: '大铁镬猛火快炒仅75秒，锁住内部粉嫩肉汁，外层微焦泛糖香。',
      steps: [
        '选用顶级牛柳切块，以蒜蓉、特级生抽酱汁与纯正棕榈糖精心腌制。',
        '大火猛烈爆炒75秒，快炒出镬气，外焦里嫩。',
        '铺垫冰脆生菜与鲜番茄片，佐以正宗贡布黑胡椒现压青柠特制蘸汁。',
      ],
    },
    km: {
      name: 'ឡុកឡាក់សាច់គោសៀមរាបម្រេចកំពត (Siem Reap Beef Lok Lak)',
      description: 'សាច់គោផុយពិសេសឆាក្នុងខ្ទះភ្លើងខ្លាំងជាមួយខ្ទឹមស ស្ករត្នោត ទឹកស៊ីអ៊ីវ ញ៉ាំជាមួយបន្លែស្រស់ ប៉េងប៉ោះ និងទឹកម្រេចក្រូចឆ្មាកំពតដ៍ល្បី។',
      category: 'ឡុកឡាក់ និងម្ហូបឆាសៀមរាប',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'ឆាសាច់គោក្នុងខ្ទះភ្លើងខ្លាំង ៧៥ វិនាទី ដើម្បីរក្សាជាតិផ្អែមខាងក្នុង។',
      steps: [
        'ប្រឡាក់សាច់គោផុយជាមួយខ្ទឹមស ទឹកស៊ីអ៊ីវខាប់ និងស្ករត្នោតធម្មជាតិ។',
        'ឆាលើភ្លើងខ្លាំងរហ័ស ៧៥ វិនាទីឲ្យឡើងពណ៌ក្រៀមក្រៅ និងទន់ផ្អែមក្នុង។',
        'រៀបចានជាមួយសាឡាដ ប៉េងប៉ោះស្រស់ និងទឹកម្រេចក្រូចឆ្មាកំពត។',
      ],
    },
  },

  'dish-kh-103': {
    en: {
      name: 'Traditional Phnom Penh Kuy Teav Royal Soup (គុយទាវភ្នំពេញ)',
      description: '14-hour slow simmered pork bone & dried squid broth with thin rice noodles, char siu pork slices, minced pork, fresh Mekong prawns, crispy fried garlic, and sawtooth herb.',
      category: 'Phnom Penh Kuy Teav',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'Charred dried squid, daikon radish, and pork marrow bones simmered gently for 14 hours yields the crystal-clear sweet broth.',
      steps: [
        'Simmer pork marrow bones, dried Kampot squid, daikon, and rock sugar for 14 hours on low heat.',
        'Blanch silky artisanal rice noodles to perfect al dente bite in boiling water.',
        'Assemble tender pork slices, Mekong prawns, scallion oil, crispy garlic, and ladle golden scalding broth.',
      ],
    },
    zh: {
      name: '正宗金边皇家海鲜猪骨汤粿条 (គុយទាវភ្នំពេញ)',
      description: '慢炖14小时猪骨干鱿清甜高汤，配传统爽滑细米粉、慢烤叉烧肉片、鲜剁肉末、湄公河鲜虾、现炸金蒜酥与野芫荽。',
      category: '金边皇家传统汤粉',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: '以烤香干鱿鱼、白萝卜与筒骨微火慢煨14小时，汤色清澈透亮，鲜甜回甘。',
      steps: [
        '以优质猪筒骨、干鱿鱼、白萝卜与天然冰糖文火慢熬14小时清甜浓汤。',
        '滚水快速烫煮传统高棉细粿条，保持最佳弹牙口感。',
        '铺上鲜虾、叉烧切片、葱油与金黄蒜酥，浇入滚烫高汤。',
      ],
    },
    km: {
      name: 'គុយទាវភ្នំពេញទឹកស៊ុបឆ្អឹងជ្រូកបុរាណ (Phnom Penh Kuy Teav)',
      description: 'ទឹកស៊ុបដាំ ១៤ ម៉ោងពីឆ្អឹងជ្រូក និងមឹកស្ងួតជាមួយសរសៃគុយទាវទន់ស្វិត សាច់ជ្រូកចិញ្ច្រាំ សាច់ក្រហម បង្កងស្រស់ ខ្ទឹមបំពងឈ្ងុយ និងស្លឹកខ្ទឹម។',
      category: 'គុយទាវភ្នំពេញប្រណិត',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'ដាំឆ្អឹងជ្រូកលាយមឹកស្ងួតអាំង និងឆៃថាវ ១៤ ម៉ោងដើម្បីបានទឹកស៊ុបថ្លាឈ្វេង និងផ្អែមជាប់មាត់។',
      steps: [
        'រំងាស់ឆ្អឹងជ្រូក មឹកស្ងួតអាំង ឆៃថាវ និងស្ករក្រួស ១៤ ម៉ោងលើភ្លើងកម្ដៅល្មម។',
        'ស្រុះសរសៃគុយទាវស្រស់ក្នុងទឹកក្តៅពុះឲ្យទន់ស្វិតល្អ។',
        'រៀបសាច់ជ្រូក បង្កងស្រស់ ខ្ទឹមបំពង ស្លឹកខ្ទឹម រួចដួសទឹកស៊ុបក្តៅៗស្រោចពីលើ។',
      ],
    },
  },

  'dish-kh-104': {
    en: {
      name: 'Royal Coconut Chicken Kari Saraman (ការីសារ៉ាម៉ាន់សាច់មាន់)',
      description: 'Ancient royal Khmer red curry slow-cooked with coconut milk, toasted peanuts, lemongrass kroeung, star anise, cinnamon, tender chicken, and sweet potatoes.',
      category: 'Royal Amok & Curries',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'Dry-roasting cardamom, cinnamon, and cumin before mortaring with kroeung and coconut cream gives Saraman curry its unforgettable richness.',
      steps: [
        'Toast whole star anise, cinnamon quills, cumin, and cardamoms in dry pan until fragrant.',
        'Pound with lemongrass, turmeric, galangal, and dried red chilies into rich Saraman paste.',
        'Simmer tender farm chicken, creamy coconut milk, sweet potatoes, and toasted peanuts until thick and velvet-smooth.',
      ],
    },
    zh: {
      name: '皇家宫廷椰奶萨拉曼咖喱鸡 Kari Saraman (ការីសារ៉ាម៉ាន់សាច់មាន់)',
      description: '高棉传世古法红咖喱，浓郁椰奶与炒花生碎慢煨，融入香茅膏、八角、肉桂香料，鸡肉软烂入味，搭配香甜地瓜。',
      category: '皇家阿莫克与咖喱',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: '八角与肉桂干锅现炒出香后，与鲜香料膏同捣，浓厚丝滑，香浓无比。',
      steps: [
        '干锅现焙肉桂、八角与小茴香，激发浓烈木质暖香。',
        '与鲜香茅、高良姜、干红辣椒共同研磨成特制萨拉曼红咖喱膏。',
        '融入初榨浓椰浆，慢火煨煮鲜嫩鸡肉块与地瓜，撒上现烤花生碎。',
      ],
    },
    km: {
      name: 'ការីសារ៉ាម៉ាន់សាច់មាន់រាជវាំង (Kari Saraman Chicken)',
      description: 'ការីខ្មែរបុរាណដ៍ប្រណិត ចម្អិនជាមួយខ្ទិះដូង សណ្តែកដីលីង គ្រឿងការីឈ្ងុយ ផ្កាចន្ទន៍ ឈើអែម សាច់មាន់ទន់ និងដំឡូងជ្វា។',
      category: 'អាម៉ុក និងការីរាជវាំង',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'លីងផ្កាចន្ទន៍ និងឈើអែមឲ្យឈ្ងុយមុននឹងបុកជាមួយគ្រឿងលឿងដើម្បីបានក្លិនឈ្ងុយពិសេស។',
      steps: [
        'លីងផ្កាចន្ទន៍ ឈើអែម និងគ្រាប់ផ្កាក្លាំពូក្នុងខ្ទះឲ្យឡើងក្លិនឈ្ងុយ។',
        'បុកលាយជាមួយគល់ស្លឹកគ្រៃ រមៀត រំដេង និងម្ទេសក្រៀមឲ្យម៉ត់ល្អ។',
        'រំងាស់សាច់មាន់ជាមួយខ្ទិះដូង ដំឡូងជ្វា និងសណ្តែកដីលីងរហូតដល់ខាប់ឈ្ងុយ។',
      ],
    },
  },

  'dish-kh-105': {
    en: {
      name: 'Fragrant Lemongrass Kroeung Fried Chicken (ឆាគ្រឿងសាច់មាន់)',
      description: 'Crisp wok-fried marinated chicken tossed with freshly pounded yellow kroeung (lemongrass, galangal, kaffir lime, turmeric), crushed peanuts, and yardlong beans.',
      category: 'Siem Reap Lok Lak & Wok',
      videoUrl: COOKING_VIDEOS.wokStirfry,
      chefSecret: 'Blooming the kroeung paste in hot oil until deep yellow before folding in marinated chicken releases optimal essential herb oils.',
      steps: [
        'Bloom freshly pounded yellow lemongrass kroeung paste in hot aromatic oil.',
        'Toss marinated bite-sized chicken thighs over high wok heat until crispy golden.',
        'Add sweet yardlong beans, holy basil, and crushed peanuts for a fragrant crunch.',
      ],
    },
    zh: {
      name: '金黄黄香茅酱镬气生炒香脆鸡 (ឆាគ្រឿងសាច់មាន់)',
      description: '现切鲜嫩鸡肉块大火快炒，裹满手工现捣金黄香料膏 (Kroeung)，青柠叶清香四溢，搭配爽脆长豆与香脆花生碎。',
      category: '暹粒牛肉粒与热炒',
      videoUrl: COOKING_VIDEOS.wokStirfry,
      chefSecret: '热油先慢炒香茅膏激发出金黄油脂香气，再入鸡肉大火快爆，鲜嫩锁香。',
      steps: [
        '热锅冷油，下金黄香料膏小火煸炒出金黄香草油。',
        '倒入腌制鸡腿肉丁，猛火快速翻炒至表面微焦金黄。',
        '加入爽脆长豆段与九层塔嫩叶，出锅前撒上手碾香花生粒。',
      ],
    },
    km: {
      name: 'ឆាគ្រឿងសាច់មាន់គ្រឿងលឿងបុក (Lemongrass Kroeung Chicken)',
      description: 'សាច់មាន់ឆាលើភ្លើងខ្លាំងជាមួយគ្រឿងលឿងបុកថ្មីៗ ស្លឹកក្រូចសើច សណ្តែកកួរ និងសណ្តែកដីលីងបុកឈ្ងុយឆ្ងាញ់។',
      category: 'ឡុកឡាក់ និងម្ហូបឆាសៀមរាប',
      videoUrl: COOKING_VIDEOS.wokStirfry,
      chefSecret: 'បំពងគ្រឿងលឿងក្នុងប្រេងក្តៅឲ្យឡើងក្រហមឈ្ងុយទើបដាក់សាច់មាន់ឆា។',
      steps: [
        'បំពងគ្រឿងលឿងក្នុងខ្ទះឲ្យឡើងក្លិនឈ្ងុយឈ្ងប់។',
        'ដាក់សាច់មាន់ចូលឆាលើភ្លើងខ្លាំងរហូតដល់ឆ្អិនក្រៀមល្អ។',
        'ដាក់សណ្តែកកួរ ស្លឹកក្រូចសើច និងសណ្តែកដីលីងកូរចូលគ្នារួចដួសដាក់ចាន។',
      ],
    },
  },

  'dish-kh-106': {
    en: {
      name: 'Sweet Mango Sticky Rice & Num Ansom Chek (នំអន្សមចេក)',
      description: 'Sweet coconut-steamed sticky rice filled with baby banana wrapped in banana leaf, paired with sweet golden mango slices and salted coconut cream drizzle.',
      category: 'Khmer Heritage Desserts',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: 'Infusing jasmine flower water and a pinch of Kampot sea salt into rich coconut cream creates the signature sweet-savory balance.',
      steps: [
        'Steam premium jasmine sticky rice with thick fresh coconut milk and pandan extract.',
        'Slice vine-ripened fragrant golden mangoes into delicate fans.',
        'Drizzle warm salted coconut cream and sprinkle roasted sesame seeds over the warm rice.',
      ],
    },
    zh: {
      name: '金芒香兰椰浆糯米饭配高棉香蕉粽 (នំអន្សមចេក)',
      description: '斑斓椰浆慢蒸香糯米饭，搭配甜糯芭蕉夹心芭蕉叶糯米粽 (Ansom Chek)，佐以熟透金芒切片与微咸温热初榨浓椰浆。',
      category: '高棉传统甜品',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: '浓椰浆中加入一丝贡布天然海盐提鲜，甜中带咸，百吃不腻。',
      steps: [
        '选用顶级茉莉香糯米，加入新鲜初榨浓椰浆与天然香兰汁蒸透。',
        '现切树上熟黄金芒果片，摆成如花瓣般的精巧造型。',
        '淋上温热微咸椰浆，撒上手炒白芝麻提香。',
      ],
    },
    km: {
      name: 'បាយដំណើបស្វាយទុំ និងនំអន្សមចេក (Mango Sticky Rice)',
      description: 'បាយដំណើបខ្ទិះដូងផ្អែមស្រទន់ ញ៉ាំជាមួយផ្លែស្វាយទុំផ្អែមឈ្ងុយ នំអន្សមចេកស្លឹកចេក និងស្រោចទឹកខ្ទិះដូងលាយអំបិលបន្តិច។',
      category: 'បង្អែមខ្មែរបុរាណ',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: 'បន្ថែមអំបិលបន្តិចក្នុងទឹកខ្ទិះដូងដើម្បីកាត់ជាតិទ្រលាន់ និងបង្កើនរសជាតិផ្អែម។',
      steps: [
        'ចំហុយអង្ករដំណើបជាមួយខ្ទិះដូងដើម និងស្លឹកតើយឲ្យឈ្ងុយទន់។',
        'ចិតផ្លែស្វាយទុំពណ៌មាសយ៉ាងស្អាតដាក់ក្បែរបាយដំណើប។',
        'ស្រោចទឹកខ្ទិះដូងខាប់ក្តៅៗ និងរោយល្ងសលីងពីលើ។',
      ],
    },
  },

  'dish-sr-201': {
    en: {
      name: 'Charcoal Khmer Lemongrass Beef Skewers (សាច់គោអាំងទឹកប្រហុក)',
      description: 'Tender marinated beef skewers steeped in lemongrass kroeung, coconut oil, and palm sugar, grilled over glowing charcoal. Served with spicy pickled green papaya and fermented tuk prahok dip.',
      category: 'Charcoal Skewers & Grills',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'Basting skewers with coconut cream and honey while grilling keeps the meat juicy with a caramelized crust.',
      steps: [
        'Thread thinly sliced beef tenderloin marinated in yellow lemongrass paste onto bamboo skewers.',
        'Grill over hot charcoal embers, basting continuously with coconut palm glaze.',
        'Serve with crisp pickled green papaya ribbons and artisanal spicy prahok dipping sauce.',
      ],
    },
    zh: {
      name: '炭火高棉香茅烤牛肉串配发酵鱼蘸酱 (សាច់គោអាំងទឹកប្រហុក)',
      description: '特选牛柳切片浸润香茅高棉膏、初榨椰油与天然棕榈糖，于通红木炭上反复翻烤。搭配爽脆酸辣青木瓜丝与特制发酵香鱼膏蘸汁 (Tuk Prahok)。',
      category: '炭火烤肉与肉串',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: '炭烤过程中刷上椰浆与野蜂蜜，外皮焦糖酥香，内部多汁不柴。',
      steps: [
        '特级牛柳切薄片，裹紧现捣香茅香料膏串于天然竹签上。',
        '置于红炭上文火翻烤，不间断刷上椰汁焦糖蜜汁。',
        '佐以酸辣爽口泡青木瓜丝，配上高棉传统特调发酵香鱼蘸水。',
      ],
    },
    km: {
      name: 'សាច់គោចង្កាក់អាំងគ្រឿងលឿងទឹកប្រហុក (Lemongrass Beef Skewers)',
      description: 'សាច់គោផុយដោតចង្កាក់ប្រឡាក់គ្រឿងលឿង ខ្ទិះដូង ស្ករត្នោត អាំងលើធ្យូងក្រហមច្រាល ញ៉ាំជាមួយជ្រក់ល្ហុង និងទឹកប្រហុកខ្មែរដ៍ឆ្ងាញ់។',
      category: 'សាច់ចង្កាក់អាំងធ្យូង',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'ប្រឡាក់ខ្ទិះដូង និងលាបទឹកឃ្មុំពេលអាំងដើម្បីឲ្យសាច់ឡើងពណ៌ក្រហមស្អាត និងទន់ផ្អែម។',
      steps: [
        'ហាន់សាច់គោស្តើងៗប្រឡាក់គ្រឿងលឿង រួចដោតចង្កាក់ឬស្សី។',
        'អាំងលើធ្យូងភ្លើងល្មម លាបទឹកខ្ទិះដូងលាយស្ករត្នោតឲ្យឡើងឈ្ងុយ។',
        'រៀបចានជាមួយជ្រក់ល្ហុងបន្លែស្រួយ និងទឹកប្រហុកខ្មែរបុកម្ទេសហឹរ។',
      ],
    },
  },

  'dish-sr-202': {
    en: {
      name: 'Crispy Caramelized Bai Sach Chrouk Broken Rice (បាយសាច់ជ្រូកអាំង)',
      description: 'Thinly sliced pork loin marinated in garlic, condensed coconut milk, and palm sugar, charcoal grilled to a caramelized crust. Served over warm broken rice, pickled daikon, and scallion broth.',
      category: 'Roasted Meats & Poultry',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'Marinating with sweet condensed coconut milk and crushed garlic creates the iconic melt-in-your-mouth street-style crust.',
      steps: [
        'Marinate thinly sliced pork loin with sweet coconut milk, soy, and smashed garlic cloves.',
        'Charcoal grill over medium embers until golden, glistening, and smoky.',
        'Serve over warm steamed broken rice with pickled daikon, cucumber, and scallion ginger broth.',
      ],
    },
    zh: {
      name: '焦糖炭烤猪排金牌碎米饭 Bai Sach Chrouk (បាយសាច់ជ្រូកអាំង)',
      description: '厚切猪里脊以浓郁椰奶、天然棕榈糖与大蒜深层腌制，于炭火上烤至焦香四溢。搭配热腾腾特选茉莉碎米饭、酸甜腌白萝卜与葱油鲜高汤。',
      category: '特色烤禽与慢烤肉',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: '以浓椰奶慢腌入味，高温炭火焦糖化，入口鲜嫩甘香。',
      steps: [
        '精选猪里脊切薄片，加入浓椰奶、生抽与现拍大蒜深度腌制。',
        '炭火慢炙，双面泛起金黄微焦的焦糖油光。',
        '铺于热气腾腾的香米碎米饭上，配爽口腌萝卜与香葱暖汤。',
      ],
    },
    km: {
      name: 'បាយសាច់ជ្រូកអាំងខ្ទិះដូងស្ករត្នោត (Caramelized Bai Sach Chrouk)',
      description: 'សាច់ជ្រូកហាន់ស្តើងប្រឡាក់ខ្ទឹមស ខ្ទិះដូង ស្ករត្នោត អាំងលើធ្យូងឡើងពណ៌ក្រហមឈ្ងុយ ញ៉ាំជាមួយបាយដំណើបបាក់ ជ្រក់ត្រសក់ និងទឹកស៊ុបស្លឹកខ្ទឹម។',
      category: 'សាច់មាន់ & សាច់ជ្រូកដុត',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'ប្រឡាក់ខ្ទិះដូង និងខ្ទឹមសឲ្យចូលជាតិ ទើបអាំងលើធ្យូងឲ្យឡើងក្រៀមឈ្ងុយ។',
      steps: [
        'ប្រឡាក់សាច់ជ្រូកជាមួយខ្ទិះដូង ស្ករត្នោត និងខ្ទឹមសបុក។',
        'អាំងលើធ្យូងភ្លើងងំៗឲ្យឡើងពណ៌ក្រៀមក្រហម។',
        'ដួសបាយបាក់ក្តៅៗ រៀបសាច់ជ្រូកពីលើ ញ៉ាំជាមួយជ្រក់ត្រសក់ត្រជាក់ស្រួយ។',
      ],
    },
  },

  'dish-sr-203': {
    en: {
      name: 'Roasted Free-Range Kampot Pepper Chicken (មាន់ដុតម្រេចកំពត)',
      description: 'Half free-range chicken roasted with crushed black Kampot peppercorns, garlic butter, and lemongrass glaze. Served with Koh Kong lime dipping sauce and sticky rice.',
      category: 'Roasted Meats & Poultry',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'Coarsely cracking whole Kampot black peppercorns releases delicate floral and eucalyptus aromas during the roast.',
      steps: [
        'Rub half farm chicken with coarsely crushed Kampot peppercorns, garlic butter, and honey lemongrass.',
        'Roast in high-heat oven until skin crackles and juices run clear.',
        'Carve into tender cuts and serve with spicy Koh Kong sweet lime dip and sticky rice.',
      ],
    },
    zh: {
      name: '古法慢烤贡布黑胡椒走地鸡 (មាន់ដុតម្រេចកំពត)',
      description: '半只高棉走地土鸡，以现碎贡布黑胡椒原粒、蒜香黄油与香茅蜜汁充分揉揉入味，慢火烘烤至外皮酥脆金黄、肉质鲜美爆汁，配以经典国公青柠蘸酱。',
      category: '特色烤禽与慢烤肉',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: '粗碎贡布黑胡椒能充分释放特有的桉树叶清香与温润胡椒辣味，绝不辛涩。',
      steps: [
        '半只散养土鸡抹上粗碎贡布黑胡椒、大蒜黄油与香茅野蜂蜜。',
        '高温烤炉慢烤至鸡皮金黄酥脆、肉汁透亮。',
        '斩件装盘，佐以香糯米饭与特制酸辣青柠蒜泥国公蘸酱。',
      ],
    },
    km: {
      name: 'មាន់ស្រែដុតម្រេចកំពតទឹកត្រីកោះកុង (Kampot Pepper Roast Chicken)',
      description: 'សាច់មាន់ស្រែដុតជាមួយគ្រាប់ម្រេចខ្មៅកំពតបុកម៉ត់ ខ្ទឹមស ប៊ឺ និងគ្រឿងលឿង ញ៉ាំជាមួយទឹកត្រីកោះកុង និងបាយដំណើបក្តៅៗ។',
      category: 'សាច់មាន់ & សាច់ជ្រូកដុត',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'ប្រើប្រាស់ម្រេចកំពតសុទ្ធបុកថ្មីៗដើម្បីទទួលបានក្លិនឈ្ងុយប្រហើរពេលដុត។',
      steps: [
        'ប្រឡាក់សាច់មាន់ស្រែជាមួយម្រេចកំពតបុក ខ្ទឹមស ប៊ឺ និងស្ករត្នោត។',
        'យកទៅដុតក្នុងកម្ដៅខ្ពស់រហូតដល់ស្បែកឡើងក្រៀមស្រួយ និងសាច់ទន់។',
        'កាត់ជាដុំៗ រៀបចានជាមួយបាយដំណើប និងទឹកត្រីកោះកុងក្រូចឆ្មាហឹរ។',
      ],
    },
  },

  'dish-sr-204': {
    en: {
      name: 'Charcoal Grilled Squid with Koh Kong Garlic Lime Dip (មឹកអាំងទឹកត្រីកោះកុង)',
      description: 'Whole fresh ocean squid charred over open fire with chili garlic glaze, served with spicy sweet Koh Kong lime dip and fresh herbs.',
      category: 'Charcoal Skewers & Grills',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'Scoring the squid in diamond patterns and flash-grilling over searing heat prevents toughness while maximizing charcoal contact.',
      steps: [
        'Score fresh squid mantle in fine diamond lattice pattern.',
        'Flash-grill over blazing charcoal embers for 2 minutes, basting with garlic chili oil.',
        'Slice into rings and serve immediately with fresh herbs and zesty Koh Kong dipping sauce.',
      ],
    },
    zh: {
      name: '炭火炙烤深海大鱿鱼配国公青柠蒜辣汁 (មឹកអាំងទឹកត្រីកោះកុង)',
      description: '整只深海鲜鱿鱼打菱形花刀，在炭火明火上高温快速炙烤，刷上蒜辣红油，搭配正宗酸甜香辣国公青柠大蒜佐汁 (Tuk Trey Koh Kong)。',
      category: '炭火烤肉与肉串',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: '精细菱形花刀配合炭火急烤2分钟，鱿鱼肉质爽脆弹牙，带有迷人炭焦香。',
      steps: [
        '鲜捕大鱿鱼内侧斜划菱形花刀，控干水分。',
        '高温炭火急烤2分钟，不断刷上蒜蓉香辣油脂。',
        '切圈装盘，配薄荷香草，蘸以酸甜微辣的经典国公青柠佐汁。',
      ],
    },
    km: {
      name: 'មឹកបំពងអាំងធ្យូងទឹកត្រីកោះកុង (Charcoal Grilled Squid)',
      description: 'មឹកស្រស់កាត់ក្រឡាផ្កាអាំងលើធ្យូងភ្លើងខ្លាំងឡើងពណ៌ក្រៀមឈ្ងុយ ញ៉ាំជាមួយទឹកត្រីកោះកុងក្រូចឆ្មាខ្ទឹមស និងជីរស្រស់ៗ។',
      category: 'សាច់ចង្កាក់អាំងធ្យូង',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'កាត់ក្រឡាផ្កាលើសាច់មឹក និងអាំងលើភ្លើងខ្លាំង ២ នាទីដើម្បីឲ្យសាច់មឹកស្រួយស្វិតល្អ។',
      steps: [
        'លាងមឹកឲ្យស្អាត កាត់ក្រឡាផ្កាយ៉ាងផ្ចិតផ្ចង់។',
        'អាំងលើធ្យូងភ្លើងខ្លាំង ២ នាទី លាបប្រេងខ្ទឹមបំពងឲ្យឈ្ងុយ។',
        'កាត់ជាកង់ៗ រៀបដាក់ចានជាមួយជីរ និងទឹកត្រីកោះកុងហឹរជូរអែម។',
      ],
    },
  },

  'dish-kep-301': {
    en: {
      name: 'Kep Blue Crab Wok-Tossed with Green Kampot Peppercorns (ក្តាមថ្មកែបឆាម្រេចខ្ចី)',
      description: "Cambodia's most celebrated coastal delicacy. Sweet wild blue swimming crab flash wok-fried with clusters of fresh green Kampot peppercorns, garlic cloves, palm sugar, and scallions.",
      category: 'Kep Blue Crab & Prawns',
      videoUrl: COOKING_VIDEOS.wokStirfry,
      chefSecret: 'Tossing fresh vine clusters of young green Kampot peppercorns in screaming hot oil unleashes their sweet, floral, and gentle peppery oils.',
      steps: [
        'Crack fresh wild Kep blue crab shells and toss in light cornstarch.',
        'Wok-fry whole clusters of fresh green Kampot pepper, garlic, and scallions in smoking oil.',
        'Fold in crab, splash fermented fish sauce and palm sugar, and toss violently until fragrant.',
      ],
    },
    zh: {
      name: '白马野生蓝花蟹爆炒新鲜贡布青胡椒 (ក្តាមថ្មកែបឆាម្រេចខ្ចី)',
      description: '柬埔寨名扬世界的海岸非遗珍馐。活捕野生白马蓝花蟹，大铁镬猛火快爆整串现采新鲜贡布青胡椒粒、蒜瓣、纯正棕榈糖与翠绿香葱。',
      category: '白马青蟹与大虾',
      videoUrl: COOKING_VIDEOS.wokStirfry,
      chefSecret: '新鲜青胡椒整串入热油爆香，辣度温润清冽，带有不可思议的雨林花果香。',
      steps: [
        '白马野生蓝花蟹洗净破壳拍裂，拍上一层轻薄粉。',
        '滚油大火爆香整串新鲜贡布青胡椒枝与整瓣大蒜。',
        '入花蟹翻炒出红甲镬气，烹入特制鱼露与棕榈糖汁，猛火收汁装盘。',
      ],
    },
    km: {
      name: 'ក្តាមសេះកែបឆាម្រេចខ្ចីកំពត (Kep Crab with Green Pepper)',
      description: 'មុខម្ហូបឆ្នេរសមុទ្រដ៍ល្បីល្បាញប្រចាំកម្ពុជា។ ក្តាមសេះស្រស់សាច់ផ្អែមឆាក្នុងខ្ទះភ្លើងខ្លាំងជាមួយចង្កោមម្រេចខ្ចីកំពត ខ្ទឹមស ស្ករត្នោត និងស្លឹកខ្ទឹម។',
      category: 'ក្តាមសេះកែប និងបង្កង',
      videoUrl: COOKING_VIDEOS.wokStirfry,
      chefSecret: 'ឆាចង្កោមម្រេចខ្ចីស្រស់ក្នុងប្រេងក្តៅឲ្យឈ្ងុយមុននឹងដាក់ក្តាមដើម្បីទទួលបានក្លិនប្រហើរ។',
      steps: [
        'កាត់ក្តាមសេះកែបស្រស់ជាដុំៗ បំបែកសំបកបន្តិចឲ្យចូលជាតិ។',
        'បំពងចង្កោមម្រេចខ្ចីកំពត និងខ្ទឹមសក្នុងប្រេងក្តៅខ្លាំង។',
        'ដាក់ក្តាមចូលឆាភ្លើងខ្លាំង ចាក់ទឹកត្រី និងស្ករត្នោតកូរឲ្យសព្វរហូតដល់ឡើងពណ៌ក្រហមឈ្ងុយ។',
      ],
    },
  },

  'dish-kep-302': {
    en: {
      name: 'Tamarind Giant Mekong River Prawn Sour Soup (សម្លម្ជូរគ្រឿងបង្កង)',
      description: 'Aromatic Khmer tangy broth infused with ripe tamarind, lemongrass stalks, kaffir lime, giant freshwater Mekong prawns, morning glory, and fresh holy basil.',
      category: 'Fragrant Khmer Soups',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'Using both young green tamarind and ripe tamarind pulp provides a layered, refreshing sourness balanced with palm sugar.',
      steps: [
        'Simmer fragrant broth with smashed lemongrass stalks, galangal, kaffir lime, and tamarind pulp.',
        'Drop in sweet giant Mekong river prawns and tender water spinach stems.',
        'Finish with fragrant holy basil leaves, fresh bird’s eye chilies, and a squeeze of lime.',
      ],
    },
    zh: {
      name: '古法酸角大头罗氏虾特色高棉酸汤 (សម្លម្ជូរគ្រឿងបង្កង)',
      description: '高棉传世开胃靓汤。纯正热带熟酸角汁、现拍香茅段、青柠叶熬出金黄酸鲜汤底，融入野生湄公河大头罗氏虾、空心菜嫩段与新鲜圣罗勒。',
      category: '高棉特色酸辣靓汤',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: '青酸角与熟酸角果肉配比熬汤，酸爽层次丰富灵动，回甘清甜。',
      steps: [
        '以拍碎新鲜香茅、高良姜、青柠叶与天然酸角肉熬煮澄澈酸香汤底。',
        '下入野生湄公河大头罗氏虾与鲜嫩空心菜梗，文火快速煮熟保持弹嫩。',
        '出锅前撒入新鲜圣罗勒叶与小米椒，激发出清雅草本酸鲜。',
      ],
    },
    km: {
      name: 'សម្លម្ជូរគ្រឿងបង្កងទន្លេមេគង្គ (Tamarind River Prawn Sour Soup)',
      description: 'ស៊ុបម្ជូរខ្មែរដ៍ឈ្ងុយឆ្ងាញ់ជាមួយទឹកអំពិលទុំ គល់ស្លឹកគ្រៃ ស្លឹកក្រូចសើច បង្កងទន្លេមេគង្គធំៗ ត្រកួនខ្ចី និងស្លឹកកំពីងពួយ ឬជីរនាងវង។',
      category: 'សម្លម្ជូរគ្រឿងខ្មែរ',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'រំងាស់ទឹកអំពិលទុំលាយគល់ស្លឹកគ្រៃដំឲ្យបែកដើម្បីទទួលបានរសជាតិជូរស្រទន់។',
      steps: [
        'ដាំទឹកស៊ុបជាមួយគល់ស្លឹកគ្រៃដំ រំដេង ស្លឹកក្រូចសើច និងសាច់អំពិលទុំ។',
        'ដាក់បង្កងទន្លេមេគង្គធំៗចូលស្ងោរជាមួយត្រកួនខ្ចីស្រស់។',
        'បង់ជីរនាងវង និងម្ទេសប្លោក រួចភ្លក់រសជាតិជូរអែមឆ្ងាញ់ពិសា។',
      ],
    },
  },

  'dish-kep-303': {
    en: {
      name: 'Crispy Tamarind Glazed River Prawns (បង្កងបំពងទឹកអំពិលទុំ)',
      description: 'Jumbo river prawns wok-crisped and glazed in sweet tamarind reduction, crispy shallots, dried red chilies, and served with jasmine rice.',
      category: 'Kep Blue Crab & Prawns',
      videoUrl: COOKING_VIDEOS.wokStirfry,
      chefSecret: 'Flash-frying prawns with shell-on retains the sweet prawn head fat which melts into the thick tamarind caramel.',
      steps: [
        'Flash-fry jumbo river prawns in deep oil until shells turn bright crimson and shatteringly crisp.',
        'Simmer ripe tamarind paste with caramelized palm sugar and fish sauce into a thick lacquer glaze.',
        'Toss crispy prawns in the bubbling glaze, topping with fried golden shallots and dried red chilies.',
      ],
    },
    zh: {
      name: '脆皮大头罗氏虾佐蜜糖酸角浓酱 (បង្កងបំពងទឹកអំពិលទុំ)',
      description: '整只特大淡水罗氏虾大火油炸至外壳酥脆，裹上浓郁酸角果肉焦糖蜜汁，撒上酥炸金红葱酥与香脆干辣椒，配茉莉香米饭。',
      category: '白马青蟹与大虾',
      videoUrl: COOKING_VIDEOS.wokStirfry,
      chefSecret: '带壳带虾膏高温快炸，虾脑浓郁鲜香融入酸角焦糖酱中，酸甜酥润。',
      steps: [
        '鲜活特大罗氏虾下入高温热油飞炸，炸至虾壳红润脆爽。',
        '小锅将熟酸角膏、纯正棕榈糖与高棉鱼露文火熬煮成浓厚酸甜蜜汁。',
        '倒入酥虾快速翻裹均匀，出锅铺垫金黄红葱酥与脆干辣椒。',
      ],
    },
    km: {
      name: 'បង្កងបំពងស្រួយស្រោចទឹកអំពិលទុំ (Crispy Tamarind Prawns)',
      description: 'បង្កងទន្លេមេគង្គបំពងឲ្យស្រួយ រួចស្រោចទឹកអំពិលទុំខាប់ផ្អែមជូរ រោយខ្ទឹមក្រហមបំពង និងម្ទេសក្រៀមឈ្ងុយ។',
      category: 'ក្តាមសេះកែប និងបង្កង',
      videoUrl: COOKING_VIDEOS.wokStirfry,
      chefSecret: 'បំពងបង្កងទាំងសំបកដើម្បីរក្សាខ្លាញ់ក្បាលបង្កងដ៍ឈ្ងុយឆ្ងាញ់។',
      steps: [
        'បំពងបង្កងទន្លេក្នុងប្រេងក្តៅឲ្យឡើងក្រហមស្រួយល្អ។',
        'កូររំងាស់សាច់អំពិលទុំជាមួយស្ករត្នោត និងទឹកត្រីឲ្យឡើងខាប់។',
        'ដាក់បង្កងចូលច្របល់ជាមួយទឹកអំពិល រួចរោយខ្ទឹមក្រហមបំពងពីលើ។',
      ],
    },
  },

  'dish-pp-401': {
    en: {
      name: 'Dry-Tossed Kuy Teav Kat with Steaming Broth (គុយទាវកាត់ទឹកស៊ីអ៊ីវ)',
      description: 'Chewy rice noodles tossed in dark savory soy sauce, garlic oil, minced pork, char siu pork, tiger prawns, and crispy shallots, with a steaming bowl of pork bone broth on the side.',
      category: 'Artisan Kuy Teav',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'A drizzle of house-rendered pork crackling oil (tup krul) and sweet dark soy provides the signature dry-tossed sheen and aroma.',
      steps: [
        'Blanch silky wide rice noodles and drain thoroughly to preserve elasticity.',
        'Toss vigorously in house-rendered lard garlic oil, dark caramel soy, and white Kampot pepper.',
        'Top with minced pork, seasoned tiger prawns, char siu, and serve alongside piping-hot bone broth.',
      ],
    },
    zh: {
      name: '干拌特制金边大粿条配老火大骨靓汤 (គុយទាវកាត់ទឹកស៊ីអ៊ីវ)',
      description: '爽滑弹牙手切大米粉，拌以特调老抽焦糖黑酱汁、酥香猪油渣蒜油、鲜肉末、秘制叉烧片与大明虾，附赠一碗浓香滚烫老火猪骨高汤。',
      category: '传统金边干拌与汤粿条',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: '自熬金黄酥脆猪油渣碎与现炼蒜油，配合微甜黑豉油干拌，酱汁紧紧包裹每根米粉。',
      steps: [
        '滚水瞬时烫熟爽滑米粉，沥干水分保持劲道。',
        '拌入特熬猪油蒜酥油、古法焦糖老抽与现磨白胡椒粉。',
        '码上鲜虾、叉烧切片与肉末，佐以滚烫老火筒骨靓汤另碗上桌。',
      ],
    },
    km: {
      name: 'គុយទាវកាត់គោកទឹកស៊ីអ៊ីវខាប់ (Dry-Tossed Kuy Teav Kat)',
      description: 'គុយទាវកាត់សរសៃធំស្រុះទន់ស្វិត ច្របល់ទឹកស៊ីអ៊ីវខ្មៅ ប្រេងខ្ទឹមបំពង សាច់ជ្រូកចិញ្ច្រាំ សាច់ក្រហម បង្កងស្រស់ និងទឹកស៊ុបឆ្អឹងជ្រូកក្តៅៗមួយចាន។',
      category: 'គុយទាវកាត់ប្រណិត',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'ប្រើប្រាស់ប្រេងខ្លាញ់ជ្រូកបំពងខ្ទឹមស និងទឹកស៊ីអ៊ីវខាប់ពិសេសដើម្បីឲ្យគុយទាវឡើងពណ៌ស្អាត និងឈ្ងុយ។',
      steps: [
        'ស្រុះគុយទាវកាត់ក្នុងទឹកពុះ រួចសម្រក់ទឹកឲ្យស្ងួតល្អ។',
        'ច្របល់ជាមួយទឹកស៊ីអ៊ីវខាប់ ប្រេងខ្ទឹមបំពង និងម្រេចកំពតស។',
        'រៀបសាច់ជ្រូកចិញ្ច្រាំ សាច់ក្រហម បង្កងពីលើ និងដួសទឹកស៊ុបក្តៅៗមួយចានអមជាមួយ។',
      ],
    },
  },
};
