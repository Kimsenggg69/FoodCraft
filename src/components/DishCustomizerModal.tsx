import React, { useState, useMemo, useEffect } from 'react';
import { motion } from 'motion/react';
import { useDelivery } from '../context/DeliveryContext';
import {
  X,
  Plus,
  Minus,
  Check,
  ShoppingBag,
  Flame,
  Camera,
  Layers,
  Edit3,
  Sparkles,
  Heart,
} from 'lucide-react';
import { MenuItem, SelectedOptionItem } from '../types';
import { formatCurrency } from '../utils/geoUtils';
import { soundFx } from '../utils/audioFx';
import { getLocalizedDish } from '../utils/localizedMenu';
import { SafeImage } from './SafeImage';
import { ErrorBoundary } from './ErrorBoundary';

type PhotoFilter = 'normal' | 'vivid' | 'warm' | 'studio';
type CameraAngle = 'plated' | 'topdown' | 'macro' | 'prep';

interface DishCustomizerContentProps {
  dish: MenuItem;
}

const DishCustomizerContent: React.FC<DishCustomizerContentProps> = ({ dish }) => {
  const {
    setSelectedDishModal,
    addToCart,
    setIsCartOpen,
    setFoodToEdit,
    setIsFoodEditorOpen,
    toggleFavorite,
    isFavorite,
    language,
    t,
  } = useDelivery();

  const favorited = isFavorite(dish.id);

  useEffect(() => {
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedDishModal(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [setSelectedDishModal]);

  const localized = useMemo(() => getLocalizedDish(dish, language), [dish, language]);

  // Initialize selected options with defaults per dish
  const [selectedOptionsMap, setSelectedOptionsMap] = useState<Record<string, string[]>>(() => {
    if (!dish.customizationGroups) return {};
    const init: Record<string, string[]> = {};
    dish.customizationGroups.forEach(group => {
      const choices = group.choices || [];
      const defaultChoice = choices.find(c => c.isDefault) || (group.type === 'single' ? choices[0] : null);
      if (defaultChoice) {
        init[group.id] = [defaultChoice.id];
      } else {
        init[group.id] = [];
      }
    });
    return init;
  });

  const [quantity, setQuantity] = useState(1);
  const [specialInstructions, setSpecialInstructions] = useState('');
  const [removedIngredients, setRemovedIngredients] = useState<string[]>([]);

  // Interactive Food Control states
  const [photoFilter, setPhotoFilter] = useState<PhotoFilter>('normal');
  const [cameraAngle, setCameraAngle] = useState<CameraAngle>('plated');
  const [spiceLevel, setSpiceLevel] = useState<number>(1);
  const [sugarLevel, setSugarLevel] = useState<number>(2); // 0: 0%, 1: 50%, 2: 100%
  const [portionSize, setPortionSize] = useState<'standard' | 'large' | 'supreme'>('standard');
  const [showGarnishOverlay, setShowGarnishOverlay] = useState(true);
  const [showPremiumFinish, setShowPremiumFinish] = useState(false);

  // Food classification: Strictly separate savoury foods (Spice Level) from genuine desserts (Sugar Level)
  const isDessert = useMemo(() => {
    if (!dish) return false;
    // Explicit override if specified
    if (dish.flavorControl === 'sugar') return true;
    if (dish.flavorControl === 'spice') return false;

    // Genuine dessert categories
    const cat = dish.category || '';
    if (
      dish.restaurantId === 'rest-desserts' ||
      cat === 'Italian Dolci' ||
      cat === 'Khmer Heritage Desserts' ||
      cat === 'Sweet Sticky Rice & Cakes' ||
      cat === 'Warm Coconut Desserts' ||
      cat === 'Khmer Artisanal Coffee'
    ) {
      return true;
    }

    // ALL other foods (Beef Lok Lak, Fish Amok, Samlor Korko, Ramen, Pizza, Burgers, Tacos, Curries, etc.) are savoury and get Spice Level!
    return false;
  }, [dish]);

  const removableOptions = useMemo(() => {
    if (isDessert) {
      if (language === 'km') {
        return [
          'កុំដាក់គ្រាប់ធញ្ញជាតិ 🥜',
          'កុំដាក់គ្រីម 🍦',
          'ទឹកកកតិច 🧊',
          'ដាក់ទឹកស៊ីរ៉ូដោយឡែក 🍯',
          'កុំដាក់ម្សៅកាកាវ 🍫',
        ];
      }
      if (language === 'zh') {
        return [
          '不加坚果 🥜',
          '不要奶油 🍦',
          '少冰 🧊',
          '糖浆分装 🍯',
          '不加可可粉 🍫',
        ];
      }
      return [
        'No Nuts 🥜',
        'No Whipped Cream 🍦',
        'Less Ice 🧊',
        'Syrup on Side 🍯',
        'No Cocoa Powder 🍫',
      ];
    }

    if (language === 'km') {
      return [
        'កុំដាក់ខ្ទឹមបារាំង 🧅',
        'កុំដាក់ជីរវ៉ាន់ស៊ុយ 🌿',
        'កុំដាក់ខ្ទឹមស 🧄',
        'កុំដាក់សណ្ដែកដី 🥜',
        'កុំដាក់គ្រាប់ម្ទេស 🌶️',
        'ដាក់ទឹកជ្រលក់ដោយឡែក 🥣',
      ];
    }
    if (language === 'zh') {
      return [
        '不加洋葱 🧅',
        '不要香菜 🌿',
        '不要大蒜 🧄',
        '花生忌口 🥜',
        '去除辣椒籽 🌶️',
        '酱汁分装 🥣',
      ];
    }
    return [
      'No Onions 🧅',
      'No Cilantro 🌿',
      'No Garlic 🧄',
      'No Peanuts 🥜',
      'No Chili Seeds 🌶️',
      'Sauce on Side 🥣',
    ];
  }, [language, isDessert]);

  const handleToggleRemove = (item: string) => {
    soundFx.playTap();
    setRemovedIngredients(prev =>
      prev.includes(item) ? prev.filter(i => i !== item) : [...prev, item]
    );
  };

  const handleSingleSelect = (groupId: string, choiceId: string) => {
    soundFx.playTap();
    setSelectedOptionsMap(prev => ({
      ...prev,
      [groupId]: [choiceId],
    }));
  };

  const handleMultipleToggle = (groupId: string, choiceId: string) => {
    soundFx.playTap();
    setSelectedOptionsMap(prev => {
      const current = prev[groupId] || [];
      const updated = current.includes(choiceId)
        ? current.filter(id => id !== choiceId)
        : [...current, choiceId];
      return {
        ...prev,
        [groupId]: updated,
      };
    });
  };

  // Convert map to SelectedOptionItem array
  const activeSelectedOptions: SelectedOptionItem[] = useMemo(() => {
    if (!dish.customizationGroups) return [];
    const list: SelectedOptionItem[] = [];

    dish.customizationGroups.forEach(group => {
      const selectedIds = selectedOptionsMap[group.id] || [];
      selectedIds.forEach(id => {
        const choice = group.choices?.find(c => c.id === id);
        if (choice) {
          list.push({
            groupId: group.id,
            groupTitle: group.title,
            choiceId: choice.id,
            choiceName: choice.name,
            price: choice.price || 0,
          });
        }
      });
    });

    return list;
  }, [dish.customizationGroups, selectedOptionsMap]);

  const portionMultiplier = portionSize === 'large' ? 1.3 : portionSize === 'supreme' ? 1.6 : 1.0;
  const portionPriceAddon = portionSize === 'large' ? 3.50 : portionSize === 'supreme' ? 6.50 : 0.0;
  const premiumFinishPrice = isDessert ? 1.50 : 2.50;
  const premiumFinishAddon = showPremiumFinish ? premiumFinishPrice : 0;

  const optionsTotal = activeSelectedOptions.reduce((sum, opt) => sum + (opt.price || 0), 0);
  const singleItemTotal = (dish.price || 0) + optionsTotal + portionPriceAddon + premiumFinishAddon;
  const grandTotal = singleItemTotal * quantity;

  const handleAddToCart = () => {
    soundFx.playAddToCart();
    const customOptions = [...activeSelectedOptions];
    if (portionSize !== 'standard') {
      customOptions.push({
        groupId: 'portion_size',
        groupTitle: 'Portion Tier',
        choiceId: portionSize,
        choiceName: portionSize === 'large' ? 'Chef Feast (+30%)' : 'Supreme Feast (+60%)',
        price: portionPriceAddon,
      });
    }
    if (showPremiumFinish) {
      customOptions.push({
        groupId: 'gourmet_drizzle',
        groupTitle: isDessert ? 'Sweet Finish' : 'Gourmet Finish',
        choiceId: isDessert ? 'caramel_coconut_glaze' : 'truffle_oil',
        choiceName: isDessert ? 'Warm Coconut & Caramel Glaze' : 'Fresh Truffle Oil Finish',
        price: premiumFinishAddon,
      });
    }

    const removeNotes = removedIngredients.length > 0 ? `[Remove: ${removedIngredients.join(', ')}]` : '';
    const levelNote = isDessert
      ? `[Sugar Lvl: ${sugarLevel === 0 ? '0% No Sugar' : sugarLevel === 1 ? '50% Half Sweet' : '100% Standard Sweet'}]`
      : `[Spice Lvl: ${spiceLevel}/3]`;
    const fullNotes = [levelNote, removeNotes, specialInstructions].filter(Boolean).join(' ').trim();

    addToCart(dish, quantity, customOptions, fullNotes);
    setSelectedDishModal(null);
    setIsCartOpen(true);
  };

  const handleOpenDishEditor = () => {
    soundFx.playTap();
    setFoodToEdit(dish);
    setIsFoodEditorOpen(true);
  };

  // Color grade & lighting filters
  const getFilterStyle = () => {
    if (photoFilter === 'vivid') return 'saturate-150 contrast-110';
    if (photoFilter === 'warm') return 'sepia-25 saturate-125 hue-rotate--10';
    if (photoFilter === 'studio') return 'contrast-125 brightness-95';
    return '';
  };

  // Zoom/Transform for Angle preset
  const getTransformStyle = () => {
    if (cameraAngle === 'macro') return 'scale-125 object-center';
    if (cameraAngle === 'topdown') return 'scale-105 object-center rotate-1';
    if (cameraAngle === 'prep') return 'scale-110 object-bottom';
    return 'scale-100 object-cover';
  };

  return (
    <div className="fixed inset-0 z-55 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      {/* Smooth Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => {
          soundFx.playTap();
          setSelectedDishModal(null);
        }}
        className="fixed inset-0 bg-stone-950/75 backdrop-blur-xs"
      />

      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        className="relative bg-white rounded-3xl max-w-xl w-full max-h-[92vh] shadow-2xl border border-stone-200 overflow-hidden flex flex-col my-auto z-10"
      >
        {/* Interactive Food Stage & Viewport */}
        <div className="relative h-56 sm:h-64 w-full shrink-0 overflow-hidden bg-stone-950 select-none group">
          <SafeImage
            src={dish.image}
            alt={localized?.name || dish.name || 'Gourmet Dish'}
            fallbackType="default"
            wrapperClassName="w-full h-full"
            className={`w-full h-full object-cover transition-all duration-700 ease-out group-hover:scale-105 ${getFilterStyle()} ${getTransformStyle()}`}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-transparent to-stone-950/20 pointer-events-none" />

          {/* Live Garnish & Finish Layer Overlays */}
          {showGarnishOverlay && (
            <div className="absolute top-4 left-4 z-10 animate-in fade-in zoom-in-75 duration-300">
              <span className="px-2.5 py-1 rounded-full bg-emerald-500/90 backdrop-blur-md text-white text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-md">
                {isDessert
                  ? (language === 'km' ? '🍓 ជីរអង្កាម និងផ្លែឈើស្រស់' : language === 'zh' ? '🍓 鲜薄荷与浆果点缀' : '🍓 Fresh Mint & Berry Garnish')
                  : (language === 'km' ? '🌿 ជីរស្រស់ធម្មជាតិ' : language === 'zh' ? '🌿 鲜摘天然香草' : '🌿 Fresh Micro-Herbs Active')}
              </span>
            </div>
          )}

          {showPremiumFinish && (
            <div className="absolute top-11 left-4 z-10 animate-in fade-in zoom-in-75 duration-300">
              <span className="px-2.5 py-1 rounded-full bg-amber-500/90 backdrop-blur-md text-stone-950 text-[10px] font-black uppercase tracking-wider flex items-center gap-1 shadow-md">
                {isDessert
                  ? (language === 'km' ? '🍯 ទឹកដូង និងការ៉ាមែល (+$1.50)' : language === 'zh' ? '🍯 焦糖椰浆淋面 (+$1.50)' : '🍯 Coconut & Caramel Glaze (+$1.50)')
                  : (language === 'km' ? '✨ ប្រេងត្រាហ្វលស (+$2.50)' : language === 'zh' ? '✨ 奢享白松露精油 (+$2.50)' : '✨ White Truffle Glaze (+$2.50)')}
              </span>
            </div>
          )}

          {/* Top Control Buttons */}
          <div
            onClick={e => e.stopPropagation()}
            className="absolute top-4 right-4 z-10 flex items-center gap-2"
          >
            <button
              type="button"
              onClick={() => toggleFavorite(dish.id, 'dish')}
              title={favorited ? 'Remove from Favorites' : 'Save to Favorites'}
              aria-label={favorited ? 'Remove from Favorites' : 'Save to Favorites'}
              className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md border border-white/20 shadow-lg transition-all cursor-pointer ${
                favorited
                  ? 'bg-rose-500 text-white'
                  : 'bg-stone-900/80 hover:bg-rose-500 text-white'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${favorited ? 'fill-white' : ''}`} />
            </button>

            <button
              id="btn-edit-dish-photo-direct"
              type="button"
              onClick={handleOpenDishEditor}
              title="Edit dish photo or name"
              aria-label="Edit dish photo or name"
              className="w-8 h-8 rounded-full bg-stone-900/80 hover:bg-stone-800 text-white flex items-center justify-center backdrop-blur-md border border-white/20 shadow-lg transition-all cursor-pointer"
            >
              <Edit3 className="w-3.5 h-3.5 text-amber-400" />
            </button>

            <button
              id="btn-close-customizer"
              type="button"
              onClick={() => {
                soundFx.playTap();
                setSelectedDishModal(null);
              }}
              aria-label="Close dish customizer"
              className="w-8 h-8 rounded-full bg-stone-900/80 backdrop-blur-md text-white flex items-center justify-center hover:bg-stone-900 transition-all cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Camera Angle & Filter Interactive Bar */}
          <div className="absolute bottom-3 left-3 right-3 flex flex-wrap items-end justify-between gap-2 z-10">
            <div className="space-y-1">
              <h3 className="text-xl sm:text-2xl font-extrabold text-white font-display drop-shadow">
                {localized?.name || dish.name}
              </h3>
              <div className="flex items-center gap-2 text-xs text-stone-300">
                <span className="font-mono text-amber-300 font-bold">{formatCurrency(dish.price || 0)}</span>
                <span>•</span>
                <span>{Math.round((dish.calories || 600) * portionMultiplier)} {t.calories}</span>
                <span>•</span>
                <span>{dish.prepTimeMinutes || 10} {t.mins} {t.prepTime}</span>
              </div>
            </div>

            {/* Interactive Photo Filters Pill */}
            <div className="flex items-center gap-1 bg-black/60 backdrop-blur-md p-1 rounded-xl border border-white/20">
              <button
                type="button"
                onClick={() => {
                  soundFx.playTap();
                  setPhotoFilter('normal');
                }}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                  photoFilter === 'normal' ? 'bg-white text-stone-950' : 'text-stone-300 hover:text-white'
                }`}
              >
                {t.filterNatural}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFx.playTap();
                  setPhotoFilter('vivid');
                }}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                  photoFilter === 'vivid' ? 'bg-amber-400 text-stone-950' : 'text-stone-300 hover:text-white'
                }`}
              >
                {t.filterVivid}
              </button>
              <button
                type="button"
                onClick={() => {
                  soundFx.playTap();
                  setPhotoFilter('warm');
                }}
                className={`px-2 py-0.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer ${
                  photoFilter === 'warm' ? 'bg-orange-400 text-stone-950' : 'text-stone-300 hover:text-white'
                }`}
              >
                {t.filterWarm}
              </button>
            </div>
          </div>
        </div>

        {/* Scrollable Customization Options */}
        <div className="flex-1 p-5 overflow-y-auto space-y-6">
          {/* Interactive Presentation & Angle Selector */}
          <div className="p-3.5 rounded-2xl bg-stone-50 border border-stone-200 space-y-2">
            <div className="flex items-center justify-between text-xs font-bold text-stone-700">
              <span className="flex items-center gap-1.5">
                <Camera className="w-3.5 h-3.5 text-amber-500" />
                <span>{t.cameraAngle}</span>
              </span>
              <span className="text-[11px] text-stone-400 font-normal">
                {language === 'zh' ? '多角度细节赏鉴' : language === 'km' ? 'ប្តូរមុំមើលម្ហូប' : 'Perspective View'}
              </span>
            </div>

            <div className="grid grid-cols-4 gap-1.5">
              {[
                { id: 'plated', label: t.anglePlated },
                { id: 'topdown', label: t.angleOverhead },
                { id: 'macro', label: t.angleMacro },
                { id: 'prep', label: t.angleDetail },
              ].map(angle => (
                <button
                  key={angle.id}
                  type="button"
                  onClick={() => {
                    soundFx.playTap();
                    setCameraAngle(angle.id as CameraAngle);
                  }}
                  className={`py-1.5 px-2 rounded-xl text-[11px] font-bold text-center transition-all cursor-pointer ${
                    cameraAngle === angle.id
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'bg-white text-stone-600 hover:bg-stone-200/70 border border-stone-200'
                  }`}
                >
                  {angle.label}
                </button>
              ))}
            </div>
          </div>

          {/* Interactive Spice Level Slider OR Sugar Level for Desserts */}
          {isDessert ? (
            <div className="space-y-2 p-3.5 rounded-2xl bg-amber-500/10 border border-amber-500/30">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-500" />
                  <span>{t.sugarLevel}</span>
                </span>
                <span className="text-xs font-extrabold text-amber-600 font-mono">
                  {sugarLevel === 0 ? t.sugarZero : sugarLevel === 1 ? t.sugarFifty : t.sugarHundred}
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="2"
                step="1"
                value={sugarLevel}
                onChange={e => {
                  soundFx.playTap();
                  setSugarLevel(Number(e.target.value));
                }}
                className="w-full accent-amber-500 cursor-pointer h-2 bg-stone-200 rounded-lg appearance-none"
              />

              <div className="flex justify-between text-[10px] text-stone-500 font-bold px-0.5">
                <span>0%</span>
                <span>50%</span>
                <span>100%</span>
              </div>
            </div>
          ) : (
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                  <Flame className="w-4 h-4 text-orange-500" />
                  <span>{t.spiceLevel}</span>
                </span>
                <span className="text-xs font-extrabold text-orange-600 font-mono">
                  {spiceLevel === 0 ? t.spiceMild : spiceLevel === 1 ? `${t.spiceMedium} 🔥` : `${t.spiceHot} 🔥🔥`}
                </span>
              </div>

              <input
                type="range"
                min="0"
                max="2"
                step="1"
                value={spiceLevel}
                onChange={e => {
                  soundFx.playTap();
                  setSpiceLevel(Number(e.target.value));
                }}
                className="w-full accent-orange-500 cursor-pointer h-2 bg-stone-200 rounded-lg appearance-none"
              />
            </div>
          )}

          {/* Portion Sizer */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-stone-900 flex items-center gap-1.5">
                <Layers className="w-4 h-4 text-amber-500" />
                <span>{t.portionSize}</span>
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => {
                  soundFx.playTap();
                  setPortionSize('standard');
                }}
                className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  portionSize === 'standard'
                    ? 'border-amber-500 bg-amber-50 text-amber-950 font-bold'
                    : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                }`}
              >
                <div className="text-xs font-bold">{t.portionStandard}</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playTap();
                  setPortionSize('large');
                }}
                className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  portionSize === 'large'
                    ? 'border-amber-500 bg-amber-50 text-amber-950 font-bold'
                    : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                }`}
              >
                <div className="text-xs font-bold">{t.portionLarge}</div>
                <div className="text-[10px] text-amber-600 font-mono">+$3.50</div>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playTap();
                  setPortionSize('supreme');
                }}
                className={`p-2.5 rounded-xl border text-center transition-all cursor-pointer ${
                  portionSize === 'supreme'
                    ? 'border-amber-500 bg-amber-50 text-amber-950 font-bold'
                    : 'border-stone-200 bg-stone-50 text-stone-700 hover:bg-stone-100'
                }`}
              >
                <div className="text-xs font-bold">{t.portionSupreme}</div>
                <div className="text-[10px] text-amber-600 font-mono">+$6.50</div>
              </button>
            </div>
          </div>

          {/* Interactive Garnish & Finish Toggles (strictly tailored to Dessert vs Savoury) */}
          <div className="space-y-2">
            <span className="text-xs font-bold text-stone-900 block">{t.visualFinishing}</span>
            <div className="grid grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => {
                  soundFx.playTap();
                  setShowGarnishOverlay(!showGarnishOverlay);
                }}
                className={`p-2.5 rounded-xl border flex items-center justify-between text-xs transition-all cursor-pointer ${
                  showGarnishOverlay ? 'border-emerald-500 bg-emerald-50 text-emerald-950 font-bold' : 'border-stone-200 bg-stone-50 text-stone-700'
                }`}
              >
                <span className="truncate pr-1">
                  {isDessert
                    ? (language === 'km' ? 'ជីរអង្កាម និងផ្លែឈើ' : language === 'zh' ? '鲜薄荷浆果' : 'Mint & Berry Garnish')
                    : t.microHerbs}
                </span>
                <span className="text-[10px] text-emerald-700 shrink-0">
                  {showGarnishOverlay ? (language === 'km' ? 'បើក' : language === 'zh' ? '已开启' : 'Active') : (language === 'km' ? 'បិទ' : language === 'zh' ? '关闭' : 'Off')}
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  soundFx.playTap();
                  setShowPremiumFinish(!showPremiumFinish);
                }}
                className={`p-2.5 rounded-xl border flex items-center justify-between text-xs transition-all cursor-pointer ${
                  showPremiumFinish ? 'border-amber-500 bg-amber-50 text-amber-950 font-bold' : 'border-stone-200 bg-stone-50 text-stone-700'
                }`}
              >
                <span className="truncate pr-1">
                  {isDessert
                    ? (language === 'km' ? 'ទឹកដូង និងការ៉ាមែល' : language === 'zh' ? '焦糖椰浆淋面' : 'Caramel & Coconut')
                    : t.whiteTruffleOil}
                </span>
                <span className="text-[10px] text-amber-700 font-mono tabular-nums shrink-0">
                  +{formatCurrency(premiumFinishPrice)}
                </span>
              </button>
            </div>
          </div>

          {/* Standard Customization Groups if present */}
          {dish.customizationGroups && dish.customizationGroups.length > 0 && (
            <div className="space-y-5 pt-1">
              {dish.customizationGroups.map(group => (
                <div key={group.id} className="space-y-2.5">
                  <div className="flex items-center justify-between">
                    <h4 className="text-sm font-bold text-stone-900">{group.title}</h4>
                    <span className="text-[11px] font-semibold text-stone-500 uppercase">
                      {group.type === 'single'
                        ? (language === 'km' ? 'ជ្រើសរើស ១' : language === 'zh' ? '单选 1 项' : 'Choose 1')
                        : (language === 'km' ? 'ជម្រើសបន្ថែម' : language === 'zh' ? '可选加料' : 'Optional Add-ons')}
                    </span>
                  </div>

                  <div className="space-y-2">
                    {(group.choices || []).map(choice => {
                      const isSelected = (selectedOptionsMap[group.id] || []).includes(choice.id);

                      return (
                        <button
                          key={choice.id}
                          type="button"
                          onClick={() =>
                            group.type === 'single'
                              ? handleSingleSelect(group.id, choice.id)
                              : handleMultipleToggle(group.id, choice.id)
                          }
                          className={`w-full flex items-center justify-between p-3 rounded-xl border text-left transition-all cursor-pointer ${
                            isSelected
                              ? 'border-amber-500 bg-amber-50/70'
                              : 'border-stone-200 bg-stone-50/40 hover:bg-stone-100/60'
                          }`}
                        >
                          <div className="flex items-center gap-3">
                            <div
                              className={`w-5 h-5 ${group.type === 'single' ? 'rounded-full' : 'rounded-md'} flex items-center justify-center border transition-all ${
                                isSelected
                                  ? 'bg-amber-500 border-amber-500 text-white'
                                  : 'bg-white border-stone-300'
                              }`}
                            >
                              {isSelected && <Check className="w-3 h-3 stroke-[3]" />}
                            </div>
                            <span className="text-xs font-semibold text-stone-800">{choice.name}</span>
                          </div>

                          {(choice.price || 0) > 0 ? (
                            <span className="text-xs font-bold text-amber-700">
                              +{formatCurrency(choice.price)}
                            </span>
                          ) : (
                            <span className="text-xs font-medium text-stone-400">
                              {language === 'km' ? 'រួមបញ្ចូល' : language === 'zh' ? '已包含' : 'Included'}
                            </span>
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* Remove Ingredients / Dietary Exclusions */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <label className="text-xs font-bold text-stone-700 block">
                {t.removeIngredients}
              </label>
              <span className="text-[10px] text-stone-400 font-semibold">{t.selectToOmit}</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {removableOptions.map(opt => {
                const isExcluded = removedIngredients.includes(opt);
                return (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => handleToggleRemove(opt)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold border transition-all cursor-pointer ${
                      isExcluded
                        ? 'bg-rose-500 text-white border-rose-500 line-through shadow-xs'
                        : 'bg-stone-50 text-stone-700 border-stone-200 hover:bg-stone-100'
                    }`}
                  >
                    {opt}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Special Instructions Note */}
          <div className="space-y-2">
            <label className="text-xs font-bold text-stone-700 block">
              {t.specialInstructions}
            </label>
            <textarea
              value={specialInstructions}
              onChange={e => setSpecialInstructions(e.target.value)}
              placeholder={t.specialInstructionsPlaceholder}
              rows={2}
              className="w-full p-3 rounded-xl bg-stone-50 border border-stone-200 text-xs text-stone-800 placeholder-stone-400 focus:bg-white focus:outline-hidden focus:border-amber-500 transition-all resize-none"
            />
          </div>
        </div>

        {/* Footer with Quantity & Add to Cart CTA */}
        <div className="p-4 sm:p-5 border-t border-stone-200 bg-stone-50 flex items-center justify-between gap-4">
          {/* Quantity Controls */}
          <div className="flex items-center gap-3 bg-white px-3 py-1.5 rounded-2xl border border-stone-200 shadow-2xs">
            <button
              type="button"
              onClick={() => {
                soundFx.playTap();
                setQuantity(Math.max(1, quantity - 1));
              }}
              disabled={quantity <= 1}
              className="p-1 rounded-lg text-stone-600 hover:bg-stone-100 disabled:opacity-30 cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>
            <span className="text-sm font-extrabold text-stone-900 w-4 text-center font-mono">
              {quantity}
            </span>
            <button
              type="button"
              onClick={() => {
                soundFx.playTap();
                setQuantity(quantity + 1);
              }}
              className="p-1 rounded-lg text-stone-600 hover:bg-stone-100 cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          {/* Add to Cart Button */}
          <button
            id="btn-confirm-add-to-cart"
            type="button"
            onClick={handleAddToCart}
            className="flex-1 py-3.5 px-4 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-stone-950 font-extrabold text-sm shadow-md shadow-amber-500/20 flex items-center justify-between transition-all cursor-pointer active:scale-98"
          >
            <span className="flex items-center gap-2">
              <ShoppingBag className="w-4 h-4" />
              <span>{t.addToBag}</span>
            </span>
            <span className="bg-stone-950/20 text-stone-950 px-2.5 py-0.5 rounded-lg text-xs font-black">
              {formatCurrency(grandTotal)}
            </span>
          </button>
        </div>
      </motion.div>
    </div>
  );
};

export const DishCustomizerModal: React.FC = () => {
  const { selectedDishModal, setSelectedDishModal } = useDelivery();

  if (!selectedDishModal) return null;

  return (
    <ErrorBoundary
      fallbackTitle="Could not load dish customizer"
      onReset={() => setSelectedDishModal(null)}
    >
      <DishCustomizerContent key={selectedDishModal.id} dish={selectedDishModal} />
    </ErrorBoundary>
  );
};
