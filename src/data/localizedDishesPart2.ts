import { Language } from '../utils/translations';
import { LocalizedDishInfo, COOKING_VIDEOS } from './localizedDishesPart1';

export const DISHES_PART2: Record<string, Record<Language, LocalizedDishInfo>> = {
  'dish-pp-402': {
    en: {
      name: 'Nom Banh Chok Lemongrass Fish Green Curry (នំបញ្ចុកសម្លប្រហើរ)',
      description: 'Beloved fermented rice vermicelli noodles bathed in a fragrant pounded kroeung & freshwater fish broth. Garnished with shredded banana blossom, cucumber ribbons, mint, and water spinach.',
      category: 'Nom Banh Chok Heritage',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'Boiling fresh lake mudfish, deboning, and mortar-pounding the fish flesh directly into the yellow lemongrass paste thickens the aromatic herbal broth.',
      steps: [
        'Boil freshwater Tonle Sap fish, debone meticulously, and mortar-pound fish meat with yellow kroeung.',
        'Simmer with fish broth, coconut cream, and fermented fish seasoning to a fragrant green broth.',
        'Swirl fresh rice vermicelli in a bowl, ladle bubbling broth, and mound with freshly sliced banana blossoms.',
      ],
    },
    zh: {
      name: '传世古法高棉鲜鱼香草米粉 Nom Banh Chok (នំបញ្ចុកសម្លប្រហើរ)',
      description: '柬埔寨传世民间国宝米粉。新鲜发酵手工细米粉，浇上现舂黄香茅草本泥鳅鲜鱼浓汤，佐以切丝芭蕉花、爽脆黄瓜丝、薄荷嫩叶与水生雍菜。',
      category: '古法高棉米粉传承',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: '将水煮鲜泥鳅去骨后，与黄香料膏一同石臼细研成茸，汤体浓稠金黄，鲜香沁脾。',
      steps: [
        '洞里萨湖野生鲜鱼文火煮熟，细致剔刺，鱼肉与香茅膏同捣成蓉。',
        '注入鲜高汤与初榨浓椰浆，慢熬至草本清香四溢的特色高棉鱼汤底。',
        '捞起现做高棉发酵细米粉，浇淋滚烫鱼汤，铺满芭蕉花丝与清新香草。',
      ],
    },
    km: {
      name: 'នំបញ្ចុកសម្លប្រហើរត្រីបឹងទន្លេសាប (Nom Banh Chok Somlor Proher)',
      description: 'នំបញ្ចុកសរសៃស្រស់ស្រោចសម្លប្រហើរគ្រឿងលឿងសាច់ត្រីរ៉ស់បឹងទន្លេសាបបុកម៉ត់ ញ៉ាំជាមួយត្រយូងចេក ត្រសក់ ជីរនាងវង និងត្រកួនខ្ចី។',
      category: 'មរតកនំបញ្ចុកខ្មែរ',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'ស្ងោរត្រីរ៉ស់បេះយកតែសាច់បុកជាមួយគ្រឿងលឿងឲ្យម៉ត់ ទើបយកទៅដាំសម្លដើម្បីឲ្យទឹកខាប់ឈ្ងុយ។',
      steps: [
        'ស្ងោរត្រីរ៉ស់ស្រស់ បេះយកតែសាច់ រួចបុកជាមួយគ្រឿងលឿងក្នុងត្បាល់ថ្ម។',
        'ដាំទឹកស៊ុបត្រី បង់គ្រឿងបុកចូល រំងាស់ជាមួយទឹកប្រហុកបន្តិចឲ្យឈ្ងុយ។',
        'ចាប់នំបញ្ចុកដាក់ចាន ដួសទឹកសម្លក្តៅៗស្រោចពីលើ ញ៉ាំជាមួយបន្លែស្រស់ចម្រុះ។',
      ],
    },
  },

  'dish-pp-403': {
    en: {
      name: 'Lort Cha Wok-Fried Pin Noodles with Beef & Sunny Egg (ឡតឆាសាច់គោពងទា)',
      description: 'Short silver-pin rice noodles wok-charred over extreme heat with marinated beef tenderloin, Chinese chives, crunchy bean sprouts, sweet soy sauce, and a crispy sunny-side egg on top.',
      category: 'Wok-Fried Noodles & Lort Cha',
      videoUrl: COOKING_VIDEOS.wokStirfry,
      chefSecret: 'Screaming wok hei heat combined with quick tosses prevents the tender short noodles from breaking while imparting supreme smokiness.',
      steps: [
        'Drop marinated beef slices into a smoking hot wok with garlic and dark seasoning sauce.',
        'Add fresh rice pin noodles, green Chinese chives, and farm bean sprouts for high-flame wok toss.',
        'Slide onto plate and crown with a crispy-edged sunny-side farm egg and sweet chili dip.',
      ],
    },
    zh: {
      name: '镬气爆炒牛肉银针粉配脆边荷包蛋 Lort Cha (ឡតឆាសាច់គោពងទា)',
      description: '短滑弹牙米制银针粉在烈火大铁镬中猛火快炒，配以滑嫩腌制牛肉、韭菜段、脆嫩绿豆芽与甜豉油，顶部盖上一颗外脆里嫩的半熟溏心荷包蛋。',
      category: '热炒米粉与银针粉',
      videoUrl: COOKING_VIDEOS.wokStirfry,
      chefSecret: '极致烈火镬气短时间颠锅，银针粉外皮微焦弹牙而不碎，带有浓郁铁镬炭香。',
      steps: [
        '热镬冷油，先下蒜蓉与腌制嫩牛肉片大火滑炒断生。',
        '下新鲜银针粉、韭菜段与爽口豆芽，浇入调味豉油大火颠翻。',
        '盛盘封顶一颗煎至金黄脆边、蛋黄流心的农场鸭蛋，佐以秘制甜辣酱。',
      ],
    },
    km: {
      name: 'ឡតឆាសាច់គោពងទាចៀនស្រួយ (Lort Cha Wok-Fried)',
      description: 'សរសៃឡតខ្លីៗធ្វើពីអង្ករឆាលើភ្លើងខ្លាំងជាមួយសាច់គោផុយ ស្លឹកកុយឆាយ សណ្តែកបណ្តុះ ទឹកស៊ីអ៊ីវផ្អែម និងគ្របពងទាចៀនស្រួយពីលើ។',
      category: 'មីឆា និងឡតឆា',
      videoUrl: COOKING_VIDEOS.wokStirfry,
      chefSecret: 'ឆាលើភ្លើងខ្ទះខ្លាំងរហ័សដើម្បីឲ្យសរសៃឡតមិនបាក់ និងឡើងក្លិនឈ្ងុយខ្ទះ។',
      steps: [
        'ឆាសាច់គោជាមួយខ្ទឹមសក្នុងខ្ទះភ្លើងខ្លាំងឲ្យទន់ឆ្អិនល្មម។',
        'ដាក់សរសៃឡត ស្លឹកកុយឆាយ និងសណ្តែកបណ្តុះឆាចូលគ្នាជាមួយទឹកស៊ីអ៊ីវ។',
        'ដួសដាក់ចាន គ្របពងទាចៀនក្រៀមគែមពីលើ ញ៉ាំជាមួយទឹកម្ទេសខ្មែរ។',
      ],
    },
  },

  'dish-pp-404': {
    en: {
      name: 'Crispy Golden Khmer Spring Rolls (ណែមបំពង 4 pcs)',
      description: 'Hand-rolled crispy egg rolls packed with minced pork, taro root, wood ear mushrooms, glass noodles, and served with sweet Koh Kong chili garlic dip.',
      category: 'Appetizers & Sides',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'Shredded local taro root adds an earthy sweetness and velvety moisture inside the crispy golden rice paper skin.',
      steps: [
        'Mix minced pork, grated taro, softened glass noodles, and wood ear mushrooms with Kampot pepper.',
        'Hand-roll tightly in thin delicate spring roll wrappers.',
        'Deep fry until shatteringly crisp and golden, serving with Koh Kong sweet chili sauce.',
      ],
    },
    zh: {
      name: '金黄酥脆高棉香芋手工春卷 4只装 (ណែមបំពង)',
      description: '纯手工紧致卷裹，内馅饱满：新鲜猪肉末、本地香芋丝、爽口木耳与粉丝，炸至金黄酥脆，搭配国公特制甜辣蒜泥蘸水。',
      category: '精美小食与脆春卷',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: '手工细刨本地香芋丝融入肉馅，外皮酥脆化渣，内馅香甜多汁。',
      steps: [
        '将猪肉碎、细擦香芋丝、黑木耳丝与泡软粉丝以贡布胡椒充分调味拌匀。',
        '以特选极薄春卷皮紧密手工卷实封口。',
        '文火慢炸后高温抢酥，至表皮金黄酥脆，配酸甜果香蒜辣蘸水。',
      ],
    },
    km: {
      name: 'ណែមបំពងស្រួយសាច់ជ្រូកត្រាវ (Crispy Khmer Spring Rolls)',
      description: 'ណែមខ្ចប់ដោយដៃស្នូលសាច់ជ្រូកចិញ្ច្រាំ ត្រាវឈ្ងុយ ផ្សិតត្រចៀកកណ្តុរ មីសួ បំពងឲ្យស្រួយពណ៌មាស ញ៉ាំជាមួយទឹកត្រីកោះកុងផ្អែមហឹរ។',
      category: 'អាហារសម្រន់ & ណែម',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'សាច់ត្រាវឈូសល្អិតៗជួយឲ្យស្នូលណែមមានរសជាតិផ្អែមឈ្ងុយធម្មជាតិ។',
      steps: [
        'ច្របល់សាច់ជ្រូក ត្រាវឈូស ផ្សិតត្រចៀកកណ្តុរ និងមីសួរជាមួយម្រេចកំពត។',
        'រុំក្នុងសំបកណែមស្តើងឲ្យណែនស្មើដៃល្អ។',
        'បំពងក្នុងប្រេងក្តៅឲ្យឡើងពណ៌មាសស្រួយ រួចស្រង់សម្រក់ប្រេង។',
      ],
    },
  },

  'dish-bt-korko-smoked': {
    en: {
      name: 'Battambang Smoked Tonle Sap Fish & Pork Ribs Samlor Korko (សម្លកកូរត្រីឆ្អើរ & ឆ្អឹងជំនី)',
      description: 'Traditional countryside recipe from the rice bowl province of Battambang. Slow-simmered smoked dried lake fish, tender baby pork ribs, roasted golden rice powder (អង្ករលីង), yellow kroeung, pumpkin, young jackfruit, green papaya, bitter melon leaves, and moringa greens.',
      category: 'Heritage Samlor Korko & Stews',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'Smoking dried lake catfish over coconut husks before simmering infuses the stew with an intense countryside campfire aroma.',
      steps: [
        'Simmer smoked lake catfish and tender baby ribs in lemongrass kroeung and prahok broth.',
        'Stir in freshly mortar-crushed roasted red jasmine rice to naturally thicken the stew.',
        'Add young green papaya, sweet pumpkin, young jackfruit, moringa leaves, and simmer until tender.',
      ],
    },
    zh: {
      name: '马德望烟熏洞里萨湖鱼与小排传统全味浓汤 (សម្លកកូរត្រីឆ្អើរ & ឆ្អឹងជំនី)',
      description: '柬埔寨“粮仓”马德望地道乡村家传古法大炖汤。椰壳慢熏湖鲜干鱼片、酥烂小猪排，拌入现磨金黄炒米粉 (Angkor Ling)、香茅膏，炖煮老南瓜、青菠萝蜜、青木瓜、苦瓜叶与野生辣木叶。',
      category: '传世全味炖汤',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: '干鱼先以天然椰子壳文火慢熏，再入汤慢煨，浓汤带有令人迷醉的原生态柴木烟熏香。',
      steps: [
        '以椰壳烟熏湖鱼干片与鲜嫩排骨在香料香鱼高汤中慢火同煨。',
        '趁滚沸拌入刚舂好的金红炒米粉，使汤体转为浓稠醇香。',
        '下入青木瓜、甜南瓜、嫩波罗蜜与辣木叶，小火慢煨至所有食材风味完全交融。',
      ],
    },
    km: {
      name: 'សម្លកកូរត្រីឆ្អើរ និងឆ្អឹងជំនីជ្រូកបាត់ដំបង (Smoked Fish & Ribs Korko)',
      description: 'រូបមន្តស្រុកស្រែបាត់ដំបងពិតៗ។ ត្រីឆ្អើរឈ្ងុយ និងឆ្អឹងជំនីជ្រូកផុយ រំងាស់ជាមួយអង្ករលីង គ្រឿងលឿង ប្រហុក ខ្នុរខ្ចី ល្ពៅ ល្ហុង ស្លឹកម្រុំ និងស្លឹកបាស។',
      category: 'សម្លកកូរបុរាណ & ស៊ុប',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'ត្រីឆ្អើរអាំងស្រកីដូងឲ្យឡើងក្លិនឈ្ងុយផ្សែងមុននឹងរំងាស់ចូលសម្លកកូរ។',
      steps: [
        'រំងាស់ត្រីឆ្អើរ និងឆ្អឹងជំនីជ្រូកជាមួយគ្រឿងលឿង និងទឹកប្រហុកដ៍ឈ្ងុយឆ្ងាញ់។',
        'កូរអង្ករលីងបុកម៉ត់ចូលក្នុងឆ្នាំងដើម្បីឲ្យទឹកសម្លឡើងខាប់ឈ្ងុយ។',
        'ដាក់ខ្នុរខ្ចី ល្ពៅ ល្ហុង និងស្លឹកម្រុំ រំងាស់ឲ្យផុយចូលជាតិសព្វសាច់។',
      ],
    },
  },

  'dish-bt-amok-claypot': {
    en: {
      name: 'Rustic Claypot Steamed Catfish Amok (អាម៉ុកត្រីឆ្នាំងដី)',
      description: 'Fresh Tonle Sap catfish fillet baked in a traditional earthen claypot with kroeung herb paste, kaffir lime, noni leaves, duck egg custard, and rich coconut milk drizzle.',
      category: 'Claypot Home Cooking',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: 'Cooking inside a porous earthen claypot retains consistent moisture while infusing delicate mineral notes into the custard.',
      steps: [
        'Line the bottom of a heated earthen claypot with tender noni leaves (sluk ngor).',
        'Layer fresh lake catfish fillets bathed in lemongrass kroeung and duck egg coconut custard.',
        'Cover and slow-bake over glowing embers, finishing with thick salted coconut cream.',
      ],
    },
    zh: {
      name: '古法农家土陶瓦煲清蒸鲶鱼阿莫克 (អាម៉ុកត្រីឆ្នាំងដី)',
      description: '新鲜洞里萨湖野生鲜鲶鱼柳，装入传统天然土陶瓦煲中文火慢蒸焗烤，搭配现舂香茅香草膏、鲜诺丽叶、散养鸭蛋嫩羹与浓纯椰浆。',
      category: '农家瓦煲慢卤',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: '天然土陶瓦煲具备优异的透气微孔与温和保温性，鱼肉水分充盈，蛋羹如豆花般嫩滑。',
      steps: [
        '传统土陶瓦煲底部垫满清鲜嫩诺丽树叶。',
        '码放饱蘸香茅香料膏与鸭蛋椰浆的洞里萨湖鲜鲶鱼肉片。',
        '盖紧煲盖文火慢煨焗烤，出炉前淋上一层初榨纯白浓椰浆。',
      ],
    },
    km: {
      name: 'អាម៉ុកត្រីអណ្តែងឆ្នាំងដីបុរាណ (Rustic Claypot Catfish Amok)',
      description: 'សាច់ត្រីអណ្តែងបឹងទន្លេសាបស្រស់ ចម្អិនក្នុងឆ្នាំងដីបុរាណជាមួយគ្រឿងលឿង ស្លឹកក្រូចសើច ស្លឹកញ ពងទាស្រែ និងស្រោចខ្ទិះដូងខាប់។',
      category: 'ម្ហូបឆ្នាំងដីស្រុកស្រែ',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: 'ចម្អិនក្នុងឆ្នាំងដីបុរាណជួយរក្សាកម្តៅបានយូរ និងធ្វើឲ្យសាច់ត្រីមានជាតិផ្អែម។',
      steps: [
        'ទ្រាប់ស្លឹកញខ្ចីនៅបាតឆ្នាំងដីបុរាណ។',
        'ដាក់សាច់ត្រីអណ្តែងដែលប្រឡាក់គ្រឿងលឿង និងពងទាខ្ទិះដូងចូល។',
        'គ្របគម្របឆ្នាំងដីចំហុយលើរងើកភ្លើង រួចស្រោចខ្ទិះដូងដើមពីលើ។',
      ],
    },
  },

  'dish-bt-501': {
    en: {
      name: 'Artisanal Prahok Ktis with Fresh Crispy Veggies (ប្រហុកខ្ទិះជ្រលក់បន្លែ)',
      description: 'Rich, savory dip made of simmered minced pork belly, fermented prahok fish, thick coconut cream, pea eggplants, and kroeung paste. Served with fresh crunchy cucumbers, yardlong beans, and cabbage.',
      category: 'Prahok Dips & Salads',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'Simmering fatty minced pork belly with prahok until the pork fat renders directly into the coconut milk gives Prahok Ktis its glossy richness.',
      steps: [
        'Slow-render minced pork belly with fermented prahok, yellow lemongrass paste, and coconut cream.',
        'Drop in wild pea eggplants and red chilies, simmering until thick and deeply fragrant.',
        'Plate beside a crisp iced assortment of fresh garden yardlong beans, cucumber, and cabbage.',
      ],
    },
    zh: {
      name: '传统浓香椰汁发酵香鱼肉酱佐时蔬 Prahok Ktis (ប្រហុកខ្ទិះជ្រលក់បន្លែ)',
      description: '高棉最具特色的传世蘸酱。五花肉碎慢火煸出油脂，融入传统发酵香鱼膏 (Prahok)、纯浓椰浆、小圆野茄与香茅膏。配冰镇爽脆黄瓜、长豆与白菜。',
      category: '古法香鱼酱佐蔬与沙拉',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: '慢火把五花肉的油脂逼出，与熟发酵香鱼膏及初榨椰浆乳化交融，香而不腥，甘美下饭。',
      steps: [
        '五花肉末小火慢煸出油，入熟发酵鱼膏、黄香茅膏与浓椰浆小火慢煨。',
        '下入小圆野茄与整颗红泡椒，煨至汤汁红润微泛油脂光泽。',
        '装盘盛入陶碗，环绕冰镇爽脆长豆角、黄瓜条与嫩白菜心。',
      ],
    },
    km: {
      name: 'ប្រហុកខ្ទិះសាច់ជ្រូកបីជាន់ជ្រលក់បន្លែស្រស់ (Prahok Ktis with Veggies)',
      description: 'ប្រហុកខ្ទិះដ៍ឈ្ងុយឆ្ងាញ់ធ្វើពីសាច់ជ្រូកបីជាន់ចិញ្ច្រាំ រំងាស់ជាមួយប្រហុកសាច់ ខ្ទិះដូងដើម ត្រប់ពុតលំញង ញ៉ាំជាមួយបន្លែស្រស់ៗស្រួយៗ។',
      category: 'ប្រហុកខ្ទិះ & ញាំបុក',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'រំងាស់សាច់ជ្រូកបីជាន់ជាមួយខ្ទិះដូងឲ្យចេញជាតិខ្លាញ់ទើបប្រហុកខ្ទិះមានរសជាតិឈ្ងុយឆ្ងាញ់។',
      steps: [
        'រំងាស់សាច់ជ្រូកបីជាន់ចិញ្ច្រាំជាមួយប្រហុកសាច់ គ្រឿងលឿង និងខ្ទិះដូង។',
        'បង់ត្រប់ពុតលំញង និងម្ទេសទុំចូល រំងាស់ឲ្យឡើងខាប់ក្រហម។',
        'ដួសដាក់ចាន ញ៉ាំជាមួយត្រសក់ សណ្តែកកួរ និងស្ពៃក្តោបស្រស់ៗ។',
      ],
    },
  },

  'dish-bt-502': {
    en: {
      name: 'Crispy Golden Banh Chaev Khmer Crepes (នំបាញ់ឆែវ 2 pcs)',
      description: 'Giant turmeric-infused coconut rice flour crepe pan-fried extra crispy, stuffed with minced pork, shrimp, crunchy bean sprouts, and roasted peanuts. Served with sweet peanut dipping sauce.',
      category: 'Crispy Banh Chaev Crepes',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'Adding fresh coconut water and ice-cold soda water into the turmeric rice batter produces paper-thin crackling blistered edges.',
      steps: [
        'Swirl vibrant yellow turmeric and coconut rice batter into a blazing oiled curved skillet.',
        'Fill one half with wok-cooked minced pork, baby shrimp, crunchy bean sprouts, and roasted peanuts.',
        'Fold in half into a golden crescent and serve with crisp garden lettuce, fragrant herbs, and sweet dipping sauce.',
      ],
    },
    zh: {
      name: '金黄姜黄椰香脆皮高棉薄饼 2只装 Banh Chaev (នំបាញ់ឆែវ)',
      description: '金黄姜黄与椰浆米浆调成面糊，在热锅中旋出薄如蝉翼的超脆外皮，内裹炒肉碎、鲜虾仁、脆豆芽与香花生。佐以香甜花生青柠汁。',
      category: '香脆高棉姜黄薄饼',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: '米浆中调入新鲜椰子水与少许冰气泡水，受热迅速起大泡，边缘薄脆如纸片。',
      steps: [
        '在特制热铁锅中倒入金黄姜黄椰香米浆，快速旋成圆薄饼底。',
        '半边铺上大火炒香的鲜虾仁、猪肉碎、爽脆绿豆芽与烤花生碎。',
        '对折成金黄新月状，配以大叶生菜、鲜香草，卷好蘸甜花生汁食用。',
      ],
    },
    km: {
      name: 'នំបាញ់ឆែវបំពងស្រួយសាច់ជ្រូកបង្គា (Crispy Banh Chaev)',
      description: 'នំបាញ់ឆែវម្សៅអង្ករលាយរមៀត និងខ្ទិះដូង ចៀនឡើងក្រៀមស្រួយ ស្នូលសាច់ជ្រូកចិញ្ច្រាំ បង្គា សណ្តែកបណ្តុះ ញ៉ាំជាមួយបន្លែ និងទឹកត្រីផ្អែមសណ្តែកដី។',
      category: 'នំបាញ់ឆែវស្រួយ',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'លាយម្សៅជាមួយទឹកដូងខ្ចី និងចៀនក្នុងខ្ទះក្តៅដើម្បីឲ្យសំបកនំឡើងស្រួយស្តើង។',
      steps: [
        'ចាក់ម្សៅរមៀតលាយខ្ទិះដូងចូលក្នុងខ្ទះក្តៅ ក្រឡុកឲ្យស្តើងស្មើល្អ។',
        'រៀបស្នូលសាច់ជ្រូក បង្គា សណ្តែកបណ្តុះ និងសណ្តែកដីលើពាក់កណ្តាលនំ។',
        'បត់នំជាពីរឲ្យឡើងពណ៌មាសស្រួយ រួចញ៉ាំជាមួយសាឡាដ និងទឹកត្រីផ្អែម។',
      ],
    },
  },

  'dish-bt-503': {
    en: {
      name: 'Slow-Braised Caramelized Pork Belly & Eggs (ខសាច់ជ្រូកពងទា)',
      description: 'Tender pork belly chunks slow-simmered in dark caramelized palm sugar, coconut water, whole black Kampot pepper, garlic, and hard-boiled duck eggs.',
      category: 'Claypot Home Cooking',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'Caramelizing pure Kampot palm sugar slowly without water until mahogany brown creates the deep glossy color and complex molasses aroma.',
      steps: [
        'Caramelize organic Kampot palm sugar in claypot until rich mahogany reddish-amber.',
        'Sear pork belly chunks, garlic cloves, and whole black Kampot peppercorns in the hot caramel.',
        'Pour in fresh coconut water and braise with duck eggs for 2 hours until melt-in-your-mouth tender.',
      ],
    },
    zh: {
      name: '瓦煲古法焦糖棕榈糖慢卤五花肉焖鸭蛋 (ខសាច់ជ្រូកពងទា)',
      description: '大块五花肉以传统纯正棕榈糖精心炒出红亮焦糖色，注入整颗新鲜椰青水、整粒贡布黑胡椒与整瓣大蒜，与老卤鸭蛋文火慢煲2小时。',
      category: '农家瓦煲慢卤',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: '棕榈糖纯手工干熬出深红褐焦糖色，全用椰青水代替清水慢炖，肉块软糯弹牙，肥而不腻。',
      steps: [
        '砂锅慢火将纯正高棉棕榈糖炒至如琥珀般的红亮焦糖色。',
        '下五花肉块、大蒜瓣与整粒贡布黑胡椒翻炒均匀裹糖色。',
        '倒入整颗新鲜椰青水，放入煮熟去壳本地鸭蛋，文火慢炖2小时至肉质入口即化。',
      ],
    },
    km: {
      name: 'ខសាច់ជ្រូកបីជាន់ពងទាស្ករត្នោត (Caramelized Braised Pork & Eggs)',
      description: 'សាច់ជ្រូកបីជាន់ខជាមួយស្ករត្នោតឡើងពណ៌ក្រហមឈ្ងុយ ទឹកដូងស្រស់ គ្រាប់ម្រេចកំពតខ្មៅ ខ្ទឹមស និងពងទាស្ងោរផុយស្រួយ។',
      category: 'ម្ហូបឆ្នាំងដីស្រុកស្រែ',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'កូរស្ករត្នោតឲ្យឡើងពណ៌ជើងក្អែកទើបដាក់សាច់ជ្រូកឆា និងចាក់ទឹកដូងស្រស់រំងាស់។',
      steps: [
        'កូរស្ករត្នោតក្នុងឆ្នាំងឲ្យឡើងពណ៌ក្រហមក្រមៅឈ្ងុយ។',
        'ដាក់សាច់ជ្រូកបីជាន់ ខ្ទឹមស និងគ្រាប់ម្រេចកំពតចូលឆាឲ្យចូលពណ៌។',
        'ចាក់ទឹកដូងស្រស់ចូល និងដាក់ពងទាស្ងោរ រំងាស់ ២ ម៉ោងឲ្យផុយទន់ល្មើយ។',
      ],
    },
  },

  'dish-bt-504': {
    en: {
      name: 'Bok Lahong Khmer Spicy Green Papaya Salad with Salted Crab (បុកល្ហុងខ្មែរ)',
      description: "Mortar & pestle pounded green papaya ribbons with salted river crab, garlic, bird's eye chilies, sweet palm sugar, cherry tomatoes, and roasted crushed peanuts.",
      category: 'Prahok Dips & Salads',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'Crushing raw salted river crabs in the clay mortar releases their umami brine directly into the palm sugar and fresh lime dressing.',
      steps: [
        'Pound fresh garlic, bird’s eye chilies, Kampot palm sugar, and lime wedges in an earthen pestle.',
        'Crush salted black river crabs to release savory juices.',
        'Toss shredded crisp green papaya ribbons, yardlong beans, and roasted peanuts, bruising lightly.',
      ],
    },
    zh: {
      name: '传统石臼手舂黑咸蟹青木瓜沙拉 Bok Lahong (បុកល្ហុងខ្មែរ)',
      description: '高棉传统土陶石臼现舂冰脆青木瓜丝，配发酵黑咸小河蟹、鲜大蒜、红鸟眼椒、纯正棕榈糖、小番茄与现烤碎花生。',
      category: '古法香鱼酱佐蔬与沙拉',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: '石臼现舂发酵黑咸蟹，蟹膏鲜卤汁与棕榈糖、现挤青柠汁激烈碰撞，鲜辣甘爽。',
      steps: [
        '土陶石臼中捣碎鲜蒜瓣、小米椒、棕榈糖与青柠角。',
        '下入发酵熟咸河蟹粗捣，析出极其浓郁的天然海盐鲜汁。',
        '倒入冰镇青木瓜细丝、小番茄段与花生碎，轻舂慢拌至完全入味。',
      ],
    },
    km: {
      name: 'បុកល្ហុងខ្មែរក្តាមប្រៃរសជាតិដើម (Bok Lahong Green Papaya Salad)',
      description: 'ល្ហុងខ្ចីសាប់ស្រួយបុកក្នុងត្បាល់ជាមួយក្តាមប្រៃ ខ្ទឹមស ម្ទេសអាចម៍សត្វ ស្ករត្នោត ប៉េងប៉ោះ និងសណ្តែកដីលីងបុកឈ្ងុយហឹរជូរអែម។',
      category: 'ប្រហុកខ្ទិះ & ញាំបុក',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'បុកក្តាមប្រៃក្នុងត្បាល់ឲ្យបែកសាច់ដើម្បីឲ្យជាតិប្រៃផ្អែមជ្រាបចូលក្នុងទឹកបុកល្ហុង។',
      steps: [
        'បុកខ្ទឹមស ម្ទេសហឹរ ស្ករត្នោត និងក្រូចឆ្មាក្នុងត្បាល់ដី។',
        'ដាក់ក្តាមប្រៃចូលបុកបំបែកយកជាតិផ្អែមប្រៃ។',
        'ដាក់សរសៃល្ហុងស្រួយ សណ្តែកកួរ ប៉េងប៉ោះ និងសណ្តែកដីបុកច្របល់ឲ្យចូលជាតិ។',
      ],
    },
  },

  'dish-ds-601': {
    en: {
      name: 'Chek Ktis Sweet Banana in Coconut Cream & Sago (ចេកខ្ទិះ)',
      description: 'Warm sweet baby bananas simmered in thick salted coconut cream, soft tapioca sago pearls, and toasted white sesame seeds.',
      category: 'Warm Coconut Desserts',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: 'Using naturally sweet ripe Namwa baby bananas and simmering them in first-press coconut cream prevents the fruit from becoming sour.',
      steps: [
        'Peel ripe baby bananas and poach gently in light palm sugar syrup.',
        'Boil delicate tapioca sago pearls until translucent.',
        'Combine in thick salted coconut cream, heating gently and topping with roasted sesame seeds.',
      ],
    },
    zh: {
      name: '温润香浓椰浆芭蕉西米甜汤 Chek Ktis (ចេកខ្ទិះ)',
      description: '精选熟透热带小芭蕉，在温热初榨浓椰浆中慢煨，搭配晶莹弹牙小西米，撒上一层现炒香白芝麻，温润暖胃。',
      category: '温热浓椰浆甜羹',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: '严格选用熟透高棉香蕉，小火温煨，椰浆加少许海盐衬托出自然的果实清甜。',
      steps: [
        '熟透小芭蕉剥皮切块，在棕榈糖水中稍加浸泡锁甜。',
        '小火煮沸小西米至中心完全透明透亮。',
        '倒入浓厚鲜椰浆中同煨，微加少许海盐调和，出锅撒上现焙白芝麻。',
      ],
    },
    km: {
      name: 'បង្អែមចេកខ្ទិះគ្រាប់សាគូ (Chek Ktis Banana Sago)',
      description: 'ចេកណាំវ៉ាទុំផ្អែមស្រទន់រំងាស់ក្នុងទឹកខ្ទិះដូងដើមខាប់ គ្រាប់សាគូទន់រអិល និងរោយល្ងសលីងឈ្ងុយឆ្ងាញ់។',
      category: 'បង្អែមខ្ទិះដូងក្តៅៗ',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: 'ប្រើប្រាស់ចេកណាំវ៉ាទុំល្អ និងបន្ថែមអំបិលបន្តិចក្នុងខ្ទិះដូងដើម្បីបានរសជាតិផ្អែមមុត។',
      steps: [
        'បកសំបកចេកណាំវ៉ាទុំ រួចកាត់ជាកង់ៗល្មមញ៉ាំ។',
        'ស្ងោរគ្រាប់សាគូក្នុងទឹកពុះឲ្យរីកថ្លាល្អ។',
        'ដាក់ចេក និងគ្រាប់សាគូរំងាស់ក្នុងខ្ទិះដូងដើមខាប់ រោយល្ងសលីងពីលើ។',
      ],
    },
  },

  'dish-ds-602': {
    en: {
      name: 'Phnom Penh Iced Drip Coffee with Sweet Condensed Milk (កាហ្វេទឹកដោះគោទឹកកក)',
      description: 'Slow dark roasted Cambodian coffee beans brewed via traditional phin drip, sweetened with rich condensed milk over crushed mountain ice.',
      category: 'Khmer Artisanal Coffee',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'Roasting Mondulkiri robusta beans with butter and dark caramel before slow dripping produces the rich chocolatey body.',
      steps: [
        'Pack coarsely ground Mondulkiri butter-roasted coffee into traditional metal phin filter.',
        'Slowly drip boiling water through the grounds over a layer of thick sweet condensed milk.',
        'Stir thoroughly and pour over a tall glass brimming with crushed crystal ice.',
      ],
    },
    zh: {
      name: '正宗金边传统慢滴漏浓甜炼乳冰咖啡 (កាហ្វេទឹកដោះគោទឹកកក)',
      description: '蒙多基里高原自烘重度烘焙咖啡豆，以传统金属滴滤壶慢滴慢萃，融入醇厚甜炼乳，倾入盛满碎冰的高杯中，冰爽醇烈。',
      category: '高棉传统滴滤冰咖',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: '咖啡豆在慢焙时加入微量天然黄油与焦糖，滴滤萃取出如黑巧般的醇厚可可回韵。',
      steps: [
        '将高地深烘咖啡粉装入传统高棉金属滴滤壶 (Phin) 中轻压。',
        '分次注入滚水慢速滴滤，咖啡液滴落于杯底厚浓甜炼乳之上。',
        '充分搅拌至均匀浓滑，浇入装满剔透碎冰的高冰杯中。',
      ],
    },
    km: {
      name: 'កាហ្វេទឹកដោះគោទឹកកកភ្នំពេញ (Phnom Penh Iced Coffee)',
      description: 'គ្រាប់កាហ្វេមណ្ឌលគិរីលីងឈ្ងុយស្រក់តាមតម្រងកាហ្វេបុរាណ ជាមួយទឹកដោះគោខាប់ផ្អែមឈ្ងុយ និងទឹកកកឈូសត្រជាក់ស្រេង។',
      category: 'កាហ្វេទឹកដោះគោខ្មែរ',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'ប្រើប្រាស់កាហ្វេមណ្ឌលគិរីលីងជាមួយប៊ឺដើម្បីទទួលបានរសជាតិឈ្ងុយដូចសូកូឡា។',
      steps: [
        'ដាក់កាហ្វេម៉ត់ក្នុងពែងតម្រងកាហ្វេបុរាណសង្កត់ឲ្យណែនល្មម។',
        'ចាក់ទឹកក្តៅពុះស្រក់យឺតៗចូលទៅក្នុងកែវដែលមានទឹកដោះគោខាប់។',
        'កូរឲ្យសព្វរួចចាក់ចូលក្នុងកែវទឹកកកត្រជាក់ស្រស់ស្រាយ។',
      ],
    },
  },

  'dish-ds-603': {
    en: {
      name: 'Pandan Green Sticky Rice with Egg Custard Sangkhya (បាយដំណើបសង់ខ្យា)',
      description: 'Aromatic pandan-steamed sticky rice topped with velvety steamed coconut egg custard and coconut flakes.',
      category: 'Sweet Sticky Rice & Cakes',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: 'Using fresh crushed pandan leaf juice rather than artificial extract gives the sticky rice its vibrant jade color and soothing aroma.',
      steps: [
        'Steep glutinous rice in fresh emerald pandan juice and steam with salted coconut milk.',
        'Whisk farm duck eggs, rich coconut cream, and golden palm sugar into a silky custard, steaming gently.',
        'Cut a slice of warm custard and crown the fragrant green sticky rice.',
      ],
    },
    zh: {
      name: '翡翠香兰椰香糯米饭配高棉蛋羹 Sangkhya (បាយដំណើបសង់ខ្យា)',
      description: '纯天然鲜榨斑斓汁慢蒸翡翠绿糯米饭，覆上一大块温火慢蒸滑嫩如布丁的椰浆鸭蛋羹 (Sangkhya) 与烤椰丝。',
      category: '香糯米饭与糕点',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: '采用新鲜香兰叶鲜榨原汁浸米，无任何人工色素，清甜香兰气息与蛋羹完美呼应。',
      steps: [
        '香糯米浸润于现捣纯天然香兰汁中，加入浓椰浆慢火蒸熟。',
        '鸭蛋黄、纯椰浆与棕榈糖充分打发，文火慢蒸出如布丁般细嫩的蛋羹。',
        '切下一厚块温热蛋羹盖于翠绿糯米饭上，撒上烤香椰丝。',
      ],
    },
    km: {
      name: 'បាយដំណើបស្លឹកតើយសង់ខ្យាពងទា (Pandan Sticky Rice Sangkhya)',
      description: 'បាយដំណើបចំហុយទឹកស្លឹកតើយពណ៌បៃតងស្រស់ឈ្ងុយ គ្របដោយសង់ខ្យាពងទាខ្ទិះដូងទន់រលោង និងសាច់ដូងឈូស។',
      category: 'បាយដំណើប & នំផ្អែម',
      videoUrl: COOKING_VIDEOS.steamingRice,
      chefSecret: 'បុកស្លឹកតើយស្រស់ច្រោះយកទឹកមកត្រាំអង្ករដំណើបដើម្បីបានពណ៌បៃតងធម្មជាតិ និងក្លិនឈ្ងុយ។',
      steps: [
        'ត្រាំអង្ករដំណើបក្នុងទឹកស្លឹកតើយស្រស់ រួចចំហុយជាមួយខ្ទិះដូង។',
        'វាយពងទា ខ្ទិះដូង និងស្ករត្នោតឲ្យឡើងម៉ត់ រួចយកទៅចំហុយធ្វើជាសង់ខ្យា។',
        'ដួសបាយដំណើបស្លឹកតើយដាក់ចាន រួចកាត់សង់ខ្យាពងទាដាក់ពីលើ។',
      ],
    },
  },

  'dish-101': {
    en: {
      name: 'Truffle Black Garlic Tonkotsu Ramen',
      description: 'Rich 18-hour simmered pork broth, black garlic oil, seared chashu pork belly, ajitama egg, bamboo shoots, and fresh scallions.',
      category: 'Ramen Bowls',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'Simmering Kurobuta pork marrow bones for 18 hours at rolling boil extracts pure collagen for maximum creaminess.',
      steps: [
        'Roll boil pork marrow bones for 18 hours until broth becomes silky white.',
        'Boil craft ramen noodles for exactly 65 seconds to firm al dente texture.',
        'Assemble in bowl with smoky black garlic oil, torch-seared chashu, and ajitama egg.',
      ],
    },
    zh: {
      name: '黑蒜黑松露浓醇原汤豚骨拉面 (Truffle Tonkotsu Ramen)',
      description: '慢炖18小时乳白浓郁纯正黑豚骨高汤、秘制焦香黑蒜油、喷枪多重炙烤叉烧厚片、溏心流心卤蛋、爽脆笋干与香葱丝。',
      category: '招牌豚骨拉面',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: '精选黑猪筒骨大火滚沸18小时，彻底乳化骨胶原蛋白，汤稠而不腻。',
      steps: [
        '大铁锅滚水大火持续滚沸熬煮黑猪筒骨18小时，直至汤色乳白如浓汤。',
        '手工特制细拉面滚水煮65秒，保持最佳“硬面”弹牙劲道。',
        '浇入滚沸高汤，淋上手熬黑蒜油，码入炙烤叉烧与流心溏心蛋。',
      ],
    },
    km: {
      name: 'រ៉ាមេនទឹកស៊ុបឆ្អឹងជ្រូកផ្សិតត្រាហ្វល និងខ្ទឹមសខ្មៅ (Truffle Tonkotsu Ramen)',
      description: 'ទឹកស៊ុបឆ្អឹងជ្រូករំងាស់ ១៨ ម៉ោង ប្រេងខ្ទឹមសខ្មៅឈ្ងុយ សាច់ជ្រូកឆាស៊ូដុតភ្លើង ពងទាប្រឡាក់គ្រឿង ទំពាំងជប៉ុន និងមីរ៉ាមេនស្រស់។',
      category: 'ចានមីរ៉ាមេន',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'ដាំឆ្អឹងជ្រូក ១៨ ម៉ោងលើភ្លើងពុះខ្លាំងដើម្បីឲ្យទឹកស៊ុបឡើងពណ៌សក្បុស និងខាប់ដូចទឹកដោះគោ។',
      steps: [
        'ដាំឆ្អឹងជ្រូក ១៨ ម៉ោងរហូតដល់ទឹករ៉ាមេនឡើងពណ៌សខាប់ឈ្ងុយ។',
        'ស្រុះមីរ៉ាមេនក្នុងទឹកពុះ ៦៥ វិនាទីឲ្យទន់ស្វិតល្អ។',
        'រៀបសាច់ជ្រូកឆាស៊ូដុតភ្លើង ពងទា និងស្រោចប្រេងខ្ទឹមសខ្មៅពីលើ។',
      ],
    },
  },

  'dish-102': {
    en: {
      name: 'Flame-Torched Salmon Aburi Roll (8 pcs)',
      description: 'Pressed sushi roll with Tasmanian salmon, avocado, spicy mayo, unagi reduction glaze, and crispy fried shallots.',
      category: 'Signature Sushi',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'Using binchotan torching melts the salmon belly fat slightly, releasing sweet savory aromas onto seasoned sushi rice.',
      steps: [
        'Roll vinegared sushi rice with ripe avocado and cucumber center.',
        'Drape fatty Tasmanian salmon belly slices over the top.',
        'Torch-sear with open flame, glaze with unagi sauce, and sprinkle golden shallots.',
      ],
    },
    zh: {
      name: '火焰炙烤厚切三文鱼握卷 8贯 (Salmon Aburi Roll)',
      description: '精选手压箱寿司卷，内裹新鲜牛油果与清甜黄瓜，外覆肥美塔斯马尼亚三文鱼腩，明火快速炙烤，淋上特调鳗鱼浓汁与香脆红葱酥。',
      category: '主厨手握寿司',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: '备长炭烈焰短时间炙烤鱼腩表面，融化天然油脂，入口即溶。',
      steps: [
        '以传统手调寿司醋饭紧密卷裹熟牛油果与脆黄瓜。',
        '覆上大片肥美三文鱼腹肉，严密贴合。',
        '明火高温炙烤至油脂滋滋作响，刷上自熬鳗鱼蜜汁并撒红葱酥。',
      ],
    },
    km: {
      name: 'ស៊ូស៊ីត្រីសាម៉ុនដុតភ្លើង ៨ ដុំ (Flame Salmon Aburi Roll)',
      description: 'បាយស៊ូស៊ីរុំផ្លែប័រ និងត្រសក់ គ្របដោយសាច់ត្រីសាម៉ុនខ្លាញ់ដុតភ្លើងឈ្ងុយ ស្រោចទឹកជ្រលក់អ៊ូណាហ្គី និងខ្ទឹមក្រហមបំពងស្រួយ។',
      category: 'ស៊ូស៊ីប្រចាំហាង',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'ដុតភ្លើងលើសាច់ត្រីសាម៉ុនស្រាលៗដើម្បីឲ្យខ្លាញ់ត្រីរលាយចេញក្លិនឈ្ងុយ។',
      steps: [
        'រុំបាយស៊ូស៊ីជាមួយផ្លែប័រ និងត្រសក់ស្រស់។',
        'រៀបសាច់ត្រីសាម៉ុនពីលើឲ្យស្មើស្អាត។',
        'ដុតភ្លើងឲ្យឡើងពណ៌ឈ្ងុយ ស្រោចទឹកស៊ីអ៊ីវអ៊ូណាហ្គីផ្អែម និងរោយខ្ទឹមបំពង។',
      ],
    },
  },

  'dish-kor-201': {
    en: {
      name: 'Crispy Yangnyeom Honey Garlic Korean Fried Chicken',
      description: 'Extra crispy double-fried chicken thigh tossed in sticky Gochujang honey glaze, toasted sesame, and crushed roasted peanuts.',
      category: 'Crispy Korean Chicken',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'Double-frying in potato starch batter expels steam, creating a rock-hard crust that stays crisp for hours under heavy sauce.',
      steps: [
        'Dredge seasoned boneless chicken in ultra-light potato starch slurry.',
        'Double-fry in hot oil for crisp golden shattering skin.',
        'Wok-toss immediately in sticky simmered honey garlic gochujang sauce.',
      ],
    },
    zh: {
      name: '韩式双炸极脆蜂蜜蒜香洋酿炸鸡 (Yangnyeom Fried Chicken)',
      description: '特选鲜嫩去骨鸡腿肉，采用韩式经典双重油炸古法，外壳坚脆酥裂，裹以醇厚甜辣辣酱蜂蜜蒜香汁，撒熟芝麻与炒花生碎。',
      category: '韩式双炸脆皮炸鸡',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: '精细马铃薯淀粉浆经双重油炸，排出内部水汽，即使裹满厚重酱汁依然久放酥脆。',
      steps: [
        '去骨鸡腿肉块充分揉压调味，裹上特调轻薄马铃薯淀粉浆。',
        '两次入锅高温复炸，炸出轻盈而坚硬的网状酥脆金黄外壳。',
        '趁热倒入小铁镬，快速翻裹熬透的蜂蜜蒜香辣酱汁。',
      ],
    },
    km: {
      name: 'មាន់បំពងស្រួយបែបកូរ៉េទឹកឃ្មុំខ្ទឹមស (Korean Fried Chicken)',
      description: 'សាច់មាន់បំពង ២ ដងឲ្យឡើងស្រួយខ្ទប់ ច្របល់ទឹកជ្រលក់កូរ៉េហឹរអែមទឹកឃ្មុំខ្ទឹមស រោយល្ងស និងសណ្តែកដីបុកឈ្ងុយឆ្ងាញ់។',
      category: 'មាន់បំពងស្រួយកូរ៉េ',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'បំពង ២ ដងដើម្បីឲ្យសំបកមាន់ឡើងស្រួយយូរមិនងាយទន់។',
      steps: [
        'ប្រឡាក់សាច់មាន់ និងប្រឡាក់ម្សៅបំពងស្រួយ។',
        'បំពងក្នុងប្រេងក្តៅ ២ ដងឲ្យឡើងពណ៌មាសស្រួយខ្ទប់។',
        'ច្របល់ជាមួយទឹកជ្រលក់កូរ៉េហឹរអែមទឹកឃ្មុំខ្ទឹមស និងរោយល្ងស។',
      ],
    },
  },

  'dish-kor-202': {
    en: {
      name: 'Sizzling Wagyu Beef Dolsot Bibimbap',
      description: 'Steamed short-grain rice topped with marinated Wagyu bulgogi beef, sautéed spinach, shiitake mushrooms, sunny-side egg, and Gochujang chili sauce.',
      category: 'Sizzling Bibimbap',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'Brushing the hot stone pot with toasted sesame oil before packing rice produces the coveted golden crispy rice crust (nurungji).',
      steps: [
        'Coat superheated stone bowl with pure toasted sesame oil.',
        'Pack steamed rice, arranging colorful seasoned namul vegetables and seared Wagyu.',
        'Crown with sunny farm egg and serve sizzling hot with sweet spicy Gochujang paste.',
      ],
    },
    zh: {
      name: '热石锅顶级和牛石锅拌饭 Dolsot Bibimbap (돌솥 비빔밥)',
      description: '高温石锅滋滋作响，短粒香米饭底部结出金黄焦香锅巴。铺满秘制韩式酱烤顶级和牛牛肉片、炒菠菜、香菇丝、流心荷包蛋与特调辣酱。',
      category: '滋滋滚烫石锅拌饭',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: '热石锅底部刷一层纯芝麻油再铺饭，米饭底部能烙出酥脆不粘牙的金黄焦香锅巴 (Nurungji)。',
      steps: [
        '高温烧灼天然厚石锅，内壁均匀涂抹纯正浓香熟芝麻香油。',
        '压入热腾腾米饭，依次码入五色时令拌菜与大火滑炒和牛肉。',
        '正中落入新鲜溏心蛋，热气腾腾伴随滋滋声上桌，配自调韩式拌饭酱。',
      ],
    },
    km: {
      name: 'បាយឆាថ្មក្តៅសាច់គោវ៉ាហ្គ្យូបែបកូរ៉េ (Wagyu Dolsot Bibimbap)',
      description: 'បាយឆាថ្មក្តៅឡើងស្រួយបាតឆ្នាំង ជាមួយសាច់គោវ៉ាហ្គ្យូប្រឡាក់ផ្អែម ស្ពៃពួយឡេង ផ្សិត ស៊ុតពងទាចៀន និងទឹកម្ទេសកូរ៉េហឹរឆ្ងាញ់។',
      category: 'បាយឆាថ្មក្តៅ',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'លាបប្រេងល្ងក្នុងឆ្នាំងថ្មក្តៅមុននឹងដាក់បាយដើម្បីឲ្យបាតបាយឡើងស្រួយឈ្ងុយ។',
      steps: [
        'ដុតឆ្នាំងថ្មឲ្យក្តៅខ្លាំង លាបប្រេងល្ងឈ្ងុយនៅបាតឆ្នាំង។',
        'ដាក់បាយក្តៅៗ រៀបបន្លែចម្រុះ និងសាច់គោវ៉ាហ្គ្យូជុំវិញ។',
        'ដាក់ពងទាចៀនពីលើ ញ៉ាំដោយច្របល់ជាមួយទឹកម្ទេសកូរ៉េ។',
      ],
    },
  },

  'dish-vn-301': {
    en: {
      name: 'Wagyu Beef Pho Dac Biet (24-Hour Broth)',
      description: 'Rich, fragrant bone broth simmered for 24 hours with star anise and cinnamon. Sliced Wagyu beef, tender brisket, and fresh rice noodles.',
      category: 'Artisan Pho',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'Charring whole ginger root and sweet yellow onions over open flame before adding to broth gives Pho its sweet smoky depth.',
      steps: [
        'Char whole onions and ginger roots over coals until fragrant and caramelized.',
        'Simmer with beef marrow bones, star anise, cinnamon, and cloves for 24 continuous hours.',
        'Assemble delicate artisanal pho noodles, top with raw thinly sliced Wagyu, and pour boiling broth.',
      ],
    },
    zh: {
      name: '24小时慢炖和牛生牛特色越南米粉 Pho Dac Biet',
      description: '文火慢熬24小时牛筒骨清甜高汤，散发八角与西贡肉桂暖香。现切特级薄和牛生牛肉片、软烂牛腩肉与爽滑新鲜河粉。',
      category: '传统匠心越南河粉',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: '整颗老姜与洋葱必须炭火直接明火烤至表皮焦黑，刷洗干净入汤，赋予高汤深邃自然的烟熏甘甜。',
      steps: [
        '炭火直烤整姜块与大洋葱至焦香泛甜，洗净投入大骨汤桶。',
        '牛筒骨配八角、肉桂棒、丁香持续文火微沸慢煲24小时澄澈高汤。',
        '热烫弹滑鲜河粉，铺上粉嫩薄切生和牛肉片，浇入滚烫浓汤瞬间烫熟锁汁。',
      ],
    },
    km: {
      name: 'ហ្វឺសាច់គោវ៉ាហ្គ្យូពិសេសទឹកស៊ុបដាំ ២៤ ម៉ោង (Wagyu Beef Pho)',
      description: 'ទឹកស៊ុបឆ្អឹងគោដាំ ២៤ ម៉ោងជាមួយផ្កាចន្ទន៍ និងឈើអែមឈ្ងុយ សាច់គោវ៉ាហ្គ្យូស្រស់ហាន់ស្តើងៗ សាច់ទ្រូងគោផុយ និងសរសៃហ្វឺស្រស់។',
      category: 'ហ្វឺសាច់គោប្រណិត',
      videoUrl: COOKING_VIDEOS.potBoiling,
      chefSecret: 'អាំងខ្ញី និងខ្ទឹមបារាំងលើភ្លើងឲ្យឡើងក្រៀមឈ្ងុយមុននឹងយកទៅដាំទឹកស៊ុប។',
      steps: [
        'អាំងខ្ទឹមបារាំង និងខ្ញីលើធ្យូងឲ្យឡើងឈ្ងុយ។',
        'ដាំឆ្អឹងគោជាមួយផ្កាចន្ទន៍ និងឈើអែម ២៤ ម៉ោងឲ្យទឹកស៊ុបថ្លាផ្អែម។',
        'ស្រុះសរសៃហ្វឺ រៀបសាច់គោវ៉ាហ្គ្យូស្តើងៗពីលើ រួចដួសទឹកស៊ុបក្តៅៗស្រោចឲ្យឆ្អិនទន់ល្មម។',
      ],
    },
  },

  'dish-201': {
    en: {
      name: 'Bufala Margherita D.O.P.',
      description: 'San Marzano D.O.P. tomato sauce, fresh buffalo mozzarella from Campania, fresh basil, and extra virgin olive oil.',
      category: 'Artisan Pizza',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'Baking for exactly 90 seconds in a 900°F woodfired volcanic stone oven yields the iconic leopard-spotted charred crust.',
      steps: [
        'Hand-stretch 48-hour slow fermented sourdough dough using Italian Caputo flour.',
        'Ladle sweet San Marzano tomato sauce and tear fresh creamy buffalo mozzarella.',
        'Bake for 90 seconds in 900°F oak wood stone oven, finishing with sweet basil leaves and olive oil.',
      ],
    },
    zh: {
      name: '坎帕尼亚水牛芝士玛格丽特窑烤披萨 D.O.P.',
      description: '意大利圣马扎诺原产认证番茄酱 (D.O.P.)、坎帕尼亚新鲜水牛莫扎里拉芝士、手工揉摘新鲜罗勒叶与初榨橄榄油。',
      category: '那不勒斯窑烤披萨',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: '900°F火山石木柴窑炉极速烤制仅90秒，饼边瞬间蓬发膨胀，形成标志性的“豹纹焦斑”。',
      steps: [
        '手工开揉经48小时低温慢发酵的传统天然酸种披萨面团。',
        '均匀铺抹手工研磨的意大利原产圣马扎诺番茄汁，手撕新鲜水牛奶酪。',
        '送入900度橡木柴火石炉急烤90秒，出炉撒上新鲜绿罗勒叶与初榨橄榄油。',
      ],
    },
    km: {
      name: 'ភីហ្សាដុតអុសម៉ាហ្គារីតាឈីសទឹកដោះក្របី D.O.P. (Bufala Margherita)',
      description: 'ទឹកប៉េងប៉ោះអ៊ីតាលី ឈីសទឹកដោះក្របីស្រស់ពីតំបន់កាំប៉ាញ៉ា ស្លឹកបាស៊ីលស្រស់ និងប្រេងអូលីវព្រហ្មចារី ដុតក្នុងឡថ្មអុស ៩០០ អង្សា។',
      category: 'ភីហ្សាដុតអុសប្រណិត',
      videoUrl: COOKING_VIDEOS.panSearing,
      chefSecret: 'ដុតក្នុងឡថ្មអុស ៩០ វិនាទីដើម្បីទទួលបានសំបកភីហ្សាឡើងក្រៀមស្រួយ និងឈ្ងុយផ្សែងអុស។',
      steps: [
        'ពង្រីកម្សៅភីហ្សាដែលផ្អាប់ ៤៨ ម៉ោងដោយដៃ។',
        'លាបទឹកប៉េងប៉ោះអ៊ីតាលី និងរោយឈីសទឹកដោះក្របីស្រស់ៗ។',
        'ដាក់ដុតក្នុងឡថ្មអុស ៩០ វិនាទីឲ្យឡើងពណ៌ស្រួយ រួចដាក់ស្លឹកបាស៊ីលពីលើ។',
      ],
    },
  },
};
