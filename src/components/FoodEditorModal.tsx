import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useDelivery } from '../context/DeliveryContext';
import { MenuItem } from '../types';
import {
  X,
  Image as ImageIcon,
  Save,
  Plus,
  Flame,
  Clock,
  Sparkles,
  Check,
  RotateCcw,
} from 'lucide-react';
import { soundFx } from '../utils/audioFx';

const FOOD_PHOTO_PRESETS = [
  // Cambodian / Khmer Specialties
  { label: '🇰🇭 Royal Fish Amok (អាម៉ុកត្រី)', url: '/images/dishes/amok_trey.jpg' },
  { label: '🇰🇭 Beef Lok Lak (ឡុកឡាក់សាច់គោ)', url: '/images/dishes/beef_lok_lak.jpg' },
  { label: '🇰🇭 Phnom Penh Kuy Teav (គុយទាវ)', url: '/images/dishes/kuy_teav.jpg' },
  { label: '🇰🇭 Num Banh Chok Noodles (នំបញ្ចុក)', url: '/images/dishes/nom_banh_chok.jpg' },
  { label: '🇰🇭 Khmer Lemongrass Skewers (សាច់គោអាំង)', url: '/images/dishes/beef_skewers.jpg' },
  { label: '🇰🇭 Crispy Banh Chaev Crepes (នំបាញ់ឆែវ)', url: '/images/dishes/banh_chaev.jpg' },
  { label: '🇰🇭 Kep Green Pepper Crab (ក្តាមឆាម្រេច)', url: '/images/dishes/kep_crab_pepper.jpg' },
  { label: '🇰🇭 Prahok Ktis Dip & Veggies (ប្រហុកខ្ទិះ)', url: '/images/dishes/prahok_ktis.jpg' },
  { label: '🇰🇭 Mango Sticky Rice with Coconut (នំអន្សម)', url: '/images/dishes/mango_sticky_rice.jpg' },

  // International Specialties
  { label: '🇯🇵 Tonkotsu Ramen Bowl', url: '/images/dishes/tonkotsu_ramen.jpg' },
  { label: '🇯🇵 Flame-Torched Salmon Aburi Roll', url: '/images/dishes/aburi_salmon.jpg' },
  { label: '🇮🇹 Woodfired Margherita Pizza', url: '/images/dishes/margherita_pizza.jpg' },
  { label: '🇰🇷 Korean Crispy Fried Chicken', url: '/images/dishes/yangnyeom_chicken.jpg' },
  { label: '🇰🇷 Stone Pot Bibimbap', url: '/images/dishes/dolsot_bibimbap.jpg' },
  { label: '🇻🇳 Hanoi Pho Bo with Brisket', url: '/images/dishes/beef_pho.jpg' },
];

const DIETARY_OPTIONS = ['Chef Special', 'Spicy', 'Vegetarian', 'Vegan', 'Gluten-Free', 'Halal', 'Eco Packaging'];

export const FoodEditorModal: React.FC = () => {
  const {
    isFoodEditorOpen,
    setIsFoodEditorOpen,
    foodToEdit,
    setFoodToEdit,
    updateMenuItem,
    addMenuItem,
    restaurants,
    selectedRestaurantModal,
    language,
    t,
  } = useDelivery();

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [price, setPrice] = useState(14.99);
  const [originalPrice, setOriginalPrice] = useState<number | undefined>(undefined);
  const [image, setImage] = useState('');
  const [category, setCategory] = useState('Specialties');
  const [calories, setCalories] = useState(650);
  const [prepTimeMinutes, setPrepTimeMinutes] = useState(10);
  const [dietary, setDietary] = useState<string[]>([]);
  const [restaurantId, setRestaurantId] = useState(restaurants[0]?.id || 'rest-1');
  const [isSavedToast, setIsSavedToast] = useState(false);

  // Sync when foodToEdit changes
  useEffect(() => {
    if (foodToEdit) {
      setName(foodToEdit.name);
      setDescription(foodToEdit.description);
      setPrice(foodToEdit.price);
      setOriginalPrice(foodToEdit.originalPrice);
      setImage(foodToEdit.image);
      setCategory(foodToEdit.category);
      setCalories(foodToEdit.calories || 600);
      setPrepTimeMinutes(foodToEdit.prepTimeMinutes || 10);
      setDietary(foodToEdit.dietary || []);
      setRestaurantId(foodToEdit.restaurantId);
    } else {
      // New dish mode
      setName('Chef Special Truffle Delight');
      setDescription('Handcrafted fresh ingredients, gourmet seasoning, and artisan presentation.');
      setPrice(16.50);
      setOriginalPrice(19.00);
      setImage(FOOD_PHOTO_PRESETS[0].url);
      setCategory('Chef Specials');
      setCalories(580);
      setPrepTimeMinutes(12);
      setDietary(['Chef Special']);
      if (selectedRestaurantModal) {
        setRestaurantId(selectedRestaurantModal.id);
      } else if (restaurants.length > 0) {
        setRestaurantId(restaurants[0].id);
      }
    }
  }, [foodToEdit, isFoodEditorOpen, selectedRestaurantModal, restaurants]);

  if (!isFoodEditorOpen) return null;

  const toggleDietaryTag = (tag: string) => {
    setDietary(prev => (prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]));
  };

  const handleSave = () => {
    soundFx.playAddToCart();
    if (foodToEdit) {
      updateMenuItem(foodToEdit.id, {
        name,
        description,
        price: Number(price),
        originalPrice: originalPrice ? Number(originalPrice) : undefined,
        image,
        category,
        calories: Number(calories),
        prepTimeMinutes: Number(prepTimeMinutes),
        dietary: dietary as MenuItem['dietary'],
      });
    } else {
      const newDish: MenuItem = {
        id: `dish-custom-${Date.now()}`,
        restaurantId,
        name: name || 'Custom Dish',
        description: description || 'Delicious custom-crafted gourmet item.',
        price: Number(price) || 12.00,
        originalPrice: originalPrice ? Number(originalPrice) : undefined,
        image: image || FOOD_PHOTO_PRESETS[0].url,
        category: category || 'Specials',
        calories: Number(calories) || 500,
        prepTimeMinutes: Number(prepTimeMinutes) || 10,
        dietary: dietary as MenuItem['dietary'],
        isPopular: true,
      };
      addMenuItem(restaurantId, newDish);
    }

    setIsSavedToast(true);
    setTimeout(() => {
      setIsSavedToast(false);
      setIsFoodEditorOpen(false);
      setFoodToEdit(null);
    }, 700);
  };

  return (
    <div className="fixed inset-0 z-55 overflow-y-auto flex items-center justify-center p-3 sm:p-4">
      {/* Smooth Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => {
          soundFx.playTap();
          setIsFoodEditorOpen(false);
          setFoodToEdit(null);
        }}
        className="fixed inset-0 bg-stone-950/75 backdrop-blur-xs"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        className="relative bg-white rounded-3xl max-w-2xl w-full shadow-2xl overflow-hidden border border-stone-200 z-10 my-auto"
      >
        
        {/* Header */}
        <div className="px-6 py-4 bg-stone-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-400 flex items-center justify-center">
              <ImageIcon className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base font-extrabold font-display">
                {foodToEdit
                  ? (language === 'km' ? 'កែប្រែព័ត៌មាន និងរូបភាពម្ហូប' : language === 'zh' ? '编辑菜品详情与图片' : 'Edit Dish Details & Image')
                  : (language === 'km' ? 'បង្កើត និងបន្ថែមមុខម្ហូបថ្មី' : language === 'zh' ? '创建并添加自选新菜品' : 'Create & Add New Custom Dish')}
              </h3>
              <p className="text-xs text-stone-400">
                {language === 'km'
                  ? 'អ្នកអាចកែសម្រួលរូបភាព តម្លៃ និងព័ត៌មានម្ហូបបានដោយសេរី'
                  : language === 'zh'
                  ? '您可以自由编辑餐品美图、定价、卡路里与烹饪时长'
                  : 'You have full interactive control over dish photos, pricing, and ingredients'}
              </p>
            </div>
          </div>

          <motion.button
            id="btn-close-food-editor"
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => {
              soundFx.playTap();
              setIsFoodEditorOpen(false);
              setFoodToEdit(null);
            }}
            className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </motion.button>
        </div>

        {/* Content Body */}
        <div className="p-6 space-y-6 max-h-[78vh] overflow-y-auto">
          
          {/* Live Image Preview & Control */}
          <div className="space-y-3">
            <label className="text-xs font-extrabold uppercase tracking-wider text-stone-700 flex items-center justify-between">
              <span>{language === 'km' ? 'រូបភាពម្ហូប និងការតុបតែង' : language === 'zh' ? '餐品美图与视觉呈现' : 'Food Image & Presentation'}</span>
              <span className="text-[11px] font-normal text-amber-600">
                {language === 'km' ? 'ជ្រើសរូបគំរូ ឬបិទភ្ជាប់តំណ URL' : language === 'zh' ? '选择预设或粘贴图片网址' : 'Select preset or paste URL'}
              </span>
            </label>

            <div className="relative rounded-2xl overflow-hidden aspect-video bg-stone-100 border border-stone-200 group">
              <img
                src={image || FOOD_PHOTO_PRESETS[0].url}
                alt={name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                onError={e => {
                  (e.currentTarget as HTMLImageElement).src = FOOD_PHOTO_PRESETS[0].url;
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-transparent to-black/20 pointer-events-none" />
              
              <div className="absolute bottom-3 left-3 right-3 text-white flex items-end justify-between">
                <div>
                  <span className="text-[10px] font-black uppercase tracking-wider bg-amber-500 text-stone-950 px-2 py-0.5 rounded-md">
                    {language === 'km' ? 'មើលរូបភាពផ្ទាល់' : language === 'zh' ? '实时效果预览' : 'Live Photo Preview'}
                  </span>
                  <h4 className="text-base font-extrabold font-display drop-shadow mt-1">{name || (language === 'km' ? 'ឈ្មោះម្ហូប' : language === 'zh' ? '菜品名称' : 'Dish Name')}</h4>
                </div>
                <span className="text-lg font-black text-amber-300 font-mono">${Number(price).toFixed(2)}</span>
              </div>
            </div>

            {/* Photo Preset Selector */}
            <div>
              <p className="text-[11px] font-bold text-stone-500 mb-2">
                {language === 'km' ? 'រូបភាពគំរូកម្រិតច្បាស់ HD:' : language === 'zh' ? '高清特色美食实拍图库：' : 'High-Res Food Photo Presets:'}
              </p>
              <div className="grid grid-cols-3 sm:grid-cols-4 gap-2">
                {FOOD_PHOTO_PRESETS.map(p => (
                  <button
                    key={p.label}
                    type="button"
                    onClick={() => setImage(p.url)}
                    className={`p-1.5 rounded-xl border text-left flex items-center gap-2 text-xs transition-all cursor-pointer ${
                      image === p.url
                        ? 'border-amber-500 bg-amber-50 text-amber-900 font-bold shadow-xs'
                        : 'border-stone-200 hover:border-stone-300 bg-stone-50 text-stone-700'
                    }`}
                  >
                    <img
                      src={p.url}
                      alt={p.label}
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-lg object-cover shrink-0"
                    />
                    <span className="truncate text-[11px]">{p.label}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Custom Photo URL Input */}
            <div className="flex items-center gap-2">
              <input
                type="url"
                id="input-dish-custom-image-url"
                placeholder={
                  language === 'km'
                    ? 'ឬបិទភ្ជាប់តំណរូបភាពផ្ទាល់ខ្លួន (https://...)'
                    : language === 'zh'
                    ? '或粘贴任意自定义图片网址 (https://...)'
                    : 'Or paste any custom food image URL (https://...)'
                }
                value={image}
                onChange={e => setImage(e.target.value)}
                className="flex-1 px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-mono focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
              <button
                type="button"
                onClick={() => setImage(FOOD_PHOTO_PRESETS[Math.floor(Math.random() * FOOD_PHOTO_PRESETS.length)].url)}
                className="px-3 py-2.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 text-xs font-bold flex items-center gap-1 shrink-0"
              >
                <RotateCcw className="w-3.5 h-3.5" />
                <span>{language === 'km' ? 'ចៃដន្យ' : language === 'zh' ? '随机挑选' : 'Random'}</span>
              </button>
            </div>
          </div>

          {/* Dish Basic Fields */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="space-y-1.5">
              <label htmlFor="input-dish-name" className="text-xs font-bold text-stone-700">
                {language === 'km' ? 'ឈ្មោះមុខម្ហូប' : language === 'zh' ? '菜品名称' : 'Dish Title'}
              </label>
              <input
                id="input-dish-name"
                type="text"
                value={name}
                onChange={e => setName(e.target.value)}
                placeholder={
                  language === 'km'
                    ? 'ឧ. អាម៉ុកត្រីបុរាណស្លឹកចេក'
                    : language === 'zh'
                    ? '例如：松露黑蒜浓汤拉面'
                    : 'e.g. Truffle Black Garlic Tonkotsu'
                }
                className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>

            <div className="space-y-1.5">
              <label htmlFor="input-dish-category" className="text-xs font-bold text-stone-700">
                {language === 'km' ? 'ប្រភេទម្ហូប' : language === 'zh' ? '菜单类别' : 'Menu Category'}
              </label>
              <input
                id="input-dish-category"
                type="text"
                value={category}
                onChange={e => setCategory(e.target.value)}
                placeholder={
                  language === 'km'
                    ? 'ឧ. ម្ហូបប្រចាំហាង'
                    : language === 'zh'
                    ? '例如：招牌主食'
                    : 'e.g. Signature Mains'
                }
                className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
              />
            </div>
          </div>

          {/* Description */}
          <div className="space-y-1.5">
            <label htmlFor="input-dish-description" className="text-xs font-bold text-stone-700">
              {language === 'km' ? 'ការពិពណ៌នា និងគ្រឿងផ្សំ' : language === 'zh' ? '菜品描述与配料' : 'Description & Ingredients'}
            </label>
            <textarea
              id="input-dish-description"
              rows={2}
              value={description}
              onChange={e => setDescription(e.target.value)}
              placeholder={
                language === 'km'
                  ? 'រៀបរាប់ពីរសជាតិ គ្រឿងទេសពិសេស និងភាពឈ្ងុយឆ្ងាញ់...'
                  : language === 'zh'
                  ? '描述菜品风味、口感、匠心调味与搭配...'
                  : 'Describe the flavors, texture, and artisan toppings...'
              }
              className="w-full px-3.5 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs font-medium focus:outline-none focus:ring-2 focus:ring-amber-500 focus:bg-white"
            />
          </div>

          {/* Price, Calories, Prep Time */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="space-y-1">
              <label htmlFor="input-dish-price" className="text-xs font-bold text-stone-700">
                {language === 'km' ? 'តម្លៃ ($)' : language === 'zh' ? '原价 ($)' : 'Price ($)'}
              </label>
              <input
                id="input-dish-price"
                type="number"
                step="0.25"
                min="1"
                value={price}
                onChange={e => setPrice(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs font-bold font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="input-dish-original-price" className="text-xs font-bold text-stone-700">
                {language === 'km' ? 'តម្លៃបញ្ចុះ ($)' : language === 'zh' ? '特惠促销价 ($)' : 'Discount Price ($)'}
              </label>
              <input
                id="input-dish-original-price"
                type="number"
                step="0.25"
                min="1"
                placeholder={language === 'km' ? 'ជាជម្រើស' : language === 'zh' ? '选填' : 'Optional'}
                value={originalPrice || ''}
                onChange={e => setOriginalPrice(e.target.value ? Number(e.target.value) : undefined)}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs font-medium font-mono focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="input-dish-calories" className="text-xs font-bold text-stone-700">
                {language === 'km' ? 'កាឡូរី (kcal)' : language === 'zh' ? '卡路里 (kcal)' : 'Calories (kcal)'}
              </label>
              <input
                id="input-dish-calories"
                type="number"
                step="10"
                min="0"
                value={calories}
                onChange={e => setCalories(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="input-dish-prep-time" className="text-xs font-bold text-stone-700">
                {language === 'km' ? 'ពេលចម្អិន (នាទី)' : language === 'zh' ? '出餐时长 (分)' : 'Prep Time (min)'}
              </label>
              <input
                id="input-dish-prep-time"
                type="number"
                step="1"
                min="1"
                value={prepTimeMinutes}
                onChange={e => setPrepTimeMinutes(Number(e.target.value))}
                className="w-full px-3 py-2 rounded-xl bg-stone-50 border border-stone-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              />
            </div>
          </div>

          {/* Restaurant Target (if adding new dish) */}
          {!foodToEdit && (
            <div className="space-y-1.5">
              <label htmlFor="select-dish-restaurant" className="text-xs font-bold text-stone-700">
                {language === 'km' ? 'ជ្រើសរើសផ្ទះបាយភោជនីយដ្ឋាន' : language === 'zh' ? '分配至所属商家厨房' : 'Assign to Restaurant Kitchen'}
              </label>
              <select
                id="select-dish-restaurant"
                value={restaurantId}
                onChange={e => setRestaurantId(e.target.value)}
                className="w-full px-3.5 py-2.5 rounded-xl bg-stone-50 border border-stone-200 text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
              >
                {restaurants.map(r => (
                  <option key={r.id} value={r.id}>
                    {r.name} ({r.cuisine})
                  </option>
                ))}
              </select>
            </div>
          )}

          {/* Dietary & Badges */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-700">
              {language === 'km' ? 'ស្លាកសម្គាល់អាហារូបត្ថម្ភ និងចំណូលចិត្ត' : language === 'zh' ? '饮食特色与品质认证标签' : 'Dietary & Highlight Tags'}
            </label>
            <div className="flex flex-wrap gap-1.5">
              {DIETARY_OPTIONS.map(tag => {
                const active = dietary.includes(tag);
                return (
                  <button
                    key={tag}
                    type="button"
                    onClick={() => toggleDietaryTag(tag)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-semibold transition-all cursor-pointer ${
                      active
                        ? 'bg-amber-500 text-stone-950 font-bold shadow-xs'
                        : 'bg-stone-100 text-stone-600 hover:bg-stone-200'
                    }`}
                  >
                    {active ? '✓ ' : '+ '}
                    {tag}
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-stone-50 border-t border-stone-200 flex items-center justify-between">
          <motion.button
            type="button"
            whileTap={{ scale: 0.95 }}
            onClick={() => {
              soundFx.playTap();
              setIsFoodEditorOpen(false);
              setFoodToEdit(null);
            }}
            className="px-4 py-2.5 rounded-xl text-xs font-bold text-stone-600 hover:bg-stone-200 transition-colors cursor-pointer"
          >
            {language === 'km' ? 'បោះបង់' : language === 'zh' ? '取消' : 'Cancel'}
          </motion.button>

          <motion.button
            id="btn-save-dish-changes"
            type="button"
            whileHover={{ scale: 1.03 }}
            whileTap={{ scale: 0.97 }}
            onClick={handleSave}
            className="px-6 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-extrabold text-xs flex items-center gap-2 shadow-md shadow-amber-500/20 transition-all cursor-pointer"
          >
            {isSavedToast ? (
              <>
                <Check className="w-4 h-4 text-emerald-950 stroke-[3]" />
                <span>{language === 'km' ? 'រក្សាទុកជោគជ័យ!' : language === 'zh' ? '已成功保存！' : 'Saved Successfully!'}</span>
              </>
            ) : (
              <>
                <Save className="w-4 h-4" />
                <span>
                  {foodToEdit
                    ? (language === 'km' ? 'រក្សាទុកការកែប្រែ' : language === 'zh' ? '保存修改' : 'Save Changes')
                    : (language === 'km' ? 'បន្ថែមមុខម្ហូបទៅម៉ឺនុយ' : language === 'zh' ? '添加到菜单' : 'Add Dish to Menu')}
                </span>
              </>
            )}
          </motion.button>
        </div>

      </motion.div>
    </div>
  );
};
