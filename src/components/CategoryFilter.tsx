import React from 'react';
import { motion } from 'motion/react';
import { useDelivery } from '../context/DeliveryContext';
import {
  Utensils,
  Flame,
  Soup,
  Pizza,
  Salad,
  Sparkles,
  Leaf,
  Globe2,
  Coffee,
  Heart,
} from 'lucide-react';
import { soundFx } from '../utils/audioFx';

export const CategoryFilter: React.FC = () => {
  const {
    t,
    language,
    selectedCuisine,
    setSelectedCuisine,
    selectedDietary,
    toggleDietary,
    sortBy,
    setSortBy,
  } = useDelivery();

  const CUISINES = [
    { id: 'All', label: t.allCuisines, flag: '✨', icon: Utensils },
    { id: 'Japanese', label: t.japanese, flag: '🇯🇵', icon: Soup },
    { id: 'Italian', label: t.italian, flag: '🇮🇹', icon: Pizza },
    { id: 'American', label: language === 'km' ? 'អាមេរិកាំង & ប៊ឺហ្គឺ' : language === 'zh' ? '美式汉堡' : 'American & Burgers', flag: '🍔', icon: Flame },
    { id: 'Mexican', label: t.mexican, flag: '🌮', icon: Sparkles },
    { id: 'Korean', label: t.korean, flag: '🇰🇷', icon: Flame },
    { id: 'Thai', label: t.thai, flag: '🇹🇭', icon: Flame },
    { id: 'Chinese', label: language === 'km' ? 'ចិន' : language === 'zh' ? '中华料理' : 'Chinese Dim Sum', flag: '🇨🇳', icon: Utensils },
    { id: 'Vietnamese', label: t.vietnamese, flag: '🇻🇳', icon: Soup },
    { id: 'Indian', label: t.indian, flag: '🇮🇳', icon: Sparkles },
    { id: 'Cambodian', label: language === 'km' ? 'ម្ហូបខ្មែរ' : language === 'zh' ? '柬埔寨高棉菜' : 'Cambodian', flag: '🇰🇭', icon: Sparkles },
  ];

  const DIETARY_FILTERS = [
    { id: 'Chef Special', label: t.chefSpecial },
    { id: 'Vegetarian', label: t.vegetarian },
    { id: 'Vegan', label: t.vegan },
    { id: 'Gluten-Free', label: t.glutenFree },
    { id: 'Spicy', label: t.spicy },
    { id: 'Halal', label: t.halal },
  ];

  const hasActiveFilters = selectedCuisine !== 'All' || selectedDietary.length > 0;

  const handleResetFilters = () => {
    soundFx.playTap();
    setSelectedCuisine('All');
    selectedDietary.forEach(d => toggleDietary(d));
  };

  return (
    <div className="space-y-4 py-2">
      {/* Cuisines Horizontal Carousel with Smooth Spring Indicator */}
      <div className="relative">
        <div className="flex items-center gap-2 overflow-x-auto pb-2 pt-1 no-scrollbar scroll-smooth">
          {CUISINES.map(c => {
            const isSelected = selectedCuisine === c.id;
            const Icon = c.icon;
            return (
              <motion.button
                key={c.id}
                type="button"
                id={`cuisine-tab-${c.id.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => {
                  soundFx.playTap();
                  setSelectedCuisine(c.id);
                }}
                whileHover={{ y: -1 }}
                whileTap={{ scale: 0.97 }}
                transition={{ duration: 0.15 }}
                className={`relative flex items-center gap-2 px-4 py-2.5 rounded-2xl text-xs font-extrabold whitespace-nowrap transition-colors duration-200 cursor-pointer select-none shrink-0 ${
                  isSelected
                    ? 'text-white shadow-md shadow-stone-950/15'
                    : 'bg-white text-stone-700 hover:bg-stone-100/90 border border-stone-200/90 hover:border-stone-300'
                }`}
              >
                {/* Smooth Animated Active Background */}
                {isSelected && (
                  <motion.div
                    layoutId="activeCuisineIndicator"
                    className="absolute inset-0 bg-stone-900 rounded-2xl -z-10"
                    transition={{ type: 'spring', stiffness: 450, damping: 32 }}
                  />
                )}

                <span className="text-sm leading-none">{c.flag}</span>
                <Icon className={`w-3.5 h-3.5 ${isSelected ? 'text-amber-400' : 'text-stone-500'}`} />
                <span>{c.label}</span>
              </motion.button>
            );
          })}
        </div>
      </div>

      {/* Secondary Bar: Dietary Filters + Sort By Dropdown */}
      <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
        
        {/* Dietary Filters */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs font-bold text-stone-500 flex items-center gap-1 mr-1">
            <Leaf className="w-3.5 h-3.5 text-emerald-600" />
            {t.dietary}:
          </span>
          {DIETARY_FILTERS.map(diet => {
            const isSelected = selectedDietary.includes(diet.id);
            return (
              <button
                key={diet.id}
                type="button"
                id={`dietary-filter-${diet.id.toLowerCase().replace(/[^a-z0-9]/g, '-')}`}
                onClick={() => {
                  soundFx.playTap();
                  toggleDietary(diet.id);
                }}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer select-none whitespace-nowrap ${
                  isSelected
                    ? 'bg-amber-500 text-stone-950 font-extrabold shadow-xs ring-1 ring-amber-600/30'
                    : 'bg-white text-stone-600 hover:bg-stone-100 border border-stone-200'
                }`}
              >
                {diet.label}
              </button>
            );
          })}
          {hasActiveFilters && (
            <button
              type="button"
              onClick={handleResetFilters}
              className="px-2.5 py-1.5 rounded-xl text-xs font-bold text-stone-500 hover:text-stone-900 hover:bg-stone-200/70 transition-colors cursor-pointer whitespace-nowrap"
            >
              {language === 'km' ? 'សម្អាតតម្រង' : language === 'zh' ? '重置筛选' : 'Reset'}
            </button>
          )}
        </div>

        {/* Sort Selector */}
        <div className="flex items-center gap-2 ml-auto">
          <span className="text-xs font-semibold text-stone-500 whitespace-nowrap">{t.sortBy}:</span>
          <select
            id="sort-select-dropdown"
            value={sortBy}
            onChange={e => {
              soundFx.playTap();
              setSortBy(e.target.value as any);
            }}
            aria-label="Sort restaurants by"
            className="bg-white border border-stone-200 text-stone-800 text-xs font-bold rounded-xl px-3 py-1.5 focus:outline-hidden focus:border-amber-500 cursor-pointer hover:border-stone-300 transition-colors"
          >
            <option value="recommended">{t.sortRecommended}</option>
            <option value="rating">{t.sortRating}</option>
            <option value="fastest">{t.sortFastest}</option>
            <option value="price">{t.sortPrice}</option>
          </select>
        </div>

      </div>
    </div>
  );
};

