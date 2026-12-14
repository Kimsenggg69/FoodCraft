import React from 'react';
import { motion } from 'motion/react';
import { useDelivery } from '../context/DeliveryContext';
import { CategoryFilter } from './CategoryFilter';
import { RestaurantCard } from './RestaurantCard';
import { SafeImage } from './SafeImage';
import {
  Sparkles,
  ShieldCheck,
  Navigation,
  Clock,
  Tag,
  Radio,
  Plus,
  Edit3,
  Sliders,
  Utensils,
  RotateCcw,
  Heart,
  Search,
  X,
} from 'lucide-react';
import { PROMO_CODES } from '../data/mockData';
import { formatCurrency } from '../utils/geoUtils';
import { soundFx } from '../utils/audioFx';
import { getLocalizedDish, getLocalizedRestaurant } from '../utils/localizedMenu';

export const DiscoveryView: React.FC = () => {
  const {
    t,
    language,
    restaurants,
    searchQuery,
    setSearchQuery,
    selectedCuisine,
    setSelectedCuisine,
    selectedDietary,
    toggleDietary,
    sortBy,
    activeOrder,
    setIsTrackingModalOpen,
    applyPromoCode,
    setIsCartOpen,
    setIsAiModalOpen,
    setSelectedDishModal,
    setFoodToEdit,
    setIsFoodEditorOpen,
    addToCart,
    cart,
    orders,
    favorites,
    toggleFavorite,
    isFavorite,
  } = useDelivery();

  const dishQtyInBag = React.useMemo(() => {
    const counts = new Map<string, number>();
    (cart || []).forEach(item => {
      if (item?.menuItem?.id) {
        counts.set(item.menuItem.id, (counts.get(item.menuItem.id) || 0) + (item.quantity || 1));
      }
    });
    return counts;
  }, [cart]);

  const handleResetFilters = () => {
    soundFx.playTap();
    setSelectedCuisine('All');
    selectedDietary.forEach(d => toggleDietary(d));
  };

  const isLiveDelivering =
    activeOrder && activeOrder.status !== 'delivered' && activeOrder.status !== 'cancelled';

  // Filter restaurants with null-safety
  const safeRestaurants = Array.isArray(restaurants) ? restaurants : [];

  // Find all dishes matching query across ALL restaurants
  const matchingDishes = React.useMemo(() => {
    const q = (searchQuery || '').toLowerCase().trim();
    if (!q) return [];
    return safeRestaurants.flatMap(r => {
      const rName = r.name || '';
      const locR = getLocalizedRestaurant(r, language);
      return (Array.isArray(r.menu) ? r.menu : [])
        .filter(d => {
          if (!d) return false;
          const locD = getLocalizedDish(d, language);
          return (
            (d.name || '').toLowerCase().includes(q) ||
            (locD.name || '').toLowerCase().includes(q) ||
            (d.description || '').toLowerCase().includes(q) ||
            (locD.description || '').toLowerCase().includes(q) ||
            (d.category || '').toLowerCase().includes(q) ||
            (locD.category || '').toLowerCase().includes(q) ||
            (r.cuisine || '').toLowerCase().includes(q) ||
            rName.toLowerCase().includes(q) ||
            (locR.name || '').toLowerCase().includes(q) ||
            (Array.isArray(d.dietary) && d.dietary.some((diet: string) => diet.toLowerCase().includes(q)))
          );
        })
        .map(d => ({ ...d, restaurantName: r.name, restaurant: r }));
    });
  }, [safeRestaurants, searchQuery, language]);

  const filteredRestaurants = safeRestaurants.filter(r => {
    if (!r) return false;
    const rTags = Array.isArray(r.tags) ? r.tags : [];
    const rMenu = Array.isArray(r.menu) ? r.menu : [];

    const q = (searchQuery || '').toLowerCase().trim();
    const locR = getLocalizedRestaurant(r, language);
    const locRTags = Array.isArray(locR.tags) ? locR.tags : [];

    // When actively searching, search across all cuisines; otherwise respect selectedCuisine
    const matchesCuisine = Boolean(q) || selectedCuisine === 'All' || r.cuisine === selectedCuisine;

    // Search match (name, tagline, or any dish name/description - multilingual)
    const matchesSearch =
      !q ||
      (r.name || '').toLowerCase().includes(q) ||
      (locR.name || '').toLowerCase().includes(q) ||
      (r.cuisine || '').toLowerCase().includes(q) ||
      (locR.cuisine || '').toLowerCase().includes(q) ||
      rTags.some(t => typeof t === 'string' && t.toLowerCase().includes(q)) ||
      locRTags.some(t => typeof t === 'string' && t.toLowerCase().includes(q)) ||
      rMenu.some(d => {
        if (!d) return false;
        const locD = getLocalizedDish(d, language);
        return (
          (d.name || '').toLowerCase().includes(q) ||
          (locD.name || '').toLowerCase().includes(q) ||
          (d.description || '').toLowerCase().includes(q) ||
          (locD.description || '').toLowerCase().includes(q) ||
          (d.category || '').toLowerCase().includes(q) ||
          (locD.category || '').toLowerCase().includes(q) ||
          (Array.isArray(d.dietary) && d.dietary.some((diet: string) => diet.toLowerCase().includes(q)))
        );
      });

    // Dietary match (must match all selected dietary filters in at least one dish or restaurant tag)
    const matchesDietary =
      selectedDietary.length === 0 ||
      selectedDietary.every(
        diet =>
          rTags.includes(diet) ||
          rMenu.some(d => Array.isArray(d?.dietary) && (d.dietary as string[]).includes(diet))
      );

    return matchesCuisine && matchesDietary && matchesSearch;
  });

  // Sort
  const sortedRestaurants = [...filteredRestaurants].sort((a, b) => {
    if (sortBy === 'rating') return (b.rating || 0) - (a.rating || 0);
    if (sortBy === 'fastest') return (a.deliveryTimeMin || 0) - (b.deliveryTimeMin || 0);
    if (sortBy === 'price') return (a.deliveryFee || 0) - (b.deliveryFee || 0);
    return (b.reviewCount || 0) - (a.reviewCount || 0); // recommended
  });

  // Curate a vibrant international showcase of 20 dishes across 10 cuisines, dynamically filtered when cuisine/dietary filters are active
  const mixedGlobalDishes = React.useMemo(() => {
    const hasFilter = selectedCuisine !== 'All' || selectedDietary.length > 0;

    if (hasFilter) {
      return safeRestaurants
        .filter(r => r && (selectedCuisine === 'All' || r.cuisine === selectedCuisine))
        .flatMap(r =>
          (Array.isArray(r.menu) ? r.menu : []).map(d => ({
            ...d,
            restaurantName: r.name,
            restaurant: r,
            cuisine: r.cuisine || 'International',
          }))
        )
        .filter(d =>
          selectedDietary.length === 0 ||
          selectedDietary.every(diet =>
            (Array.isArray(d.dietary) && (d.dietary as string[]).includes(diet)) ||
            (Array.isArray(d.restaurant?.tags) && d.restaurant.tags.includes(diet))
          )
        )
        .slice(0, 20);
    }

    const cuisineOrder = [
      'Japanese',
      'Italian',
      'American',
      'Mexican',
      'Korean',
      'Thai',
      'Chinese',
      'Indian',
      'Vietnamese',
      'Cambodian',
    ];

    const dishesByCuisine = new Map<string, any[]>();
    cuisineOrder.forEach(c => dishesByCuisine.set(c, []));

    safeRestaurants.forEach(r => {
      const c = r.cuisine || 'Other';
      if (!dishesByCuisine.has(c)) {
        dishesByCuisine.set(c, []);
      }
      (Array.isArray(r.menu) ? r.menu : []).forEach(d => {
        dishesByCuisine.get(c)!.push({
          ...d,
          restaurantName: r.name,
          restaurant: r,
          cuisine: c,
        });
      });
    });

    const result: any[] = [];
    // Round 1: Top signature popular dish from each of the 10 cuisines (10 dishes)
    cuisineOrder.forEach(c => {
      const list = dishesByCuisine.get(c) || [];
      const popular = list.find(d => d.isPopular) || list[0];
      if (popular && !result.some(x => x.id === popular.id)) {
        result.push(popular);
      }
    });

    // Round 2: Second mouth-watering dish from each of the 10 cuisines (20 dishes total)
    cuisineOrder.forEach(c => {
      const list = dishesByCuisine.get(c) || [];
      const second = list.find(d => !result.some(x => x.id === d.id));
      if (second) {
        result.push(second);
      }
    });

    return result.slice(0, 20);
  }, [safeRestaurants, selectedCuisine, selectedDietary]);

  // Recommendations: Order again items (from order history)
  const orderAgainDishes = React.useMemo(() => {
    if (!orders || orders.length === 0) return [];
    const map = new Map<string, any>();
    orders.forEach(o => {
      if (!o || !Array.isArray(o.items)) return;
      o.items.forEach(i => {
        if (i?.menuItem?.id && !map.has(i.menuItem.id)) {
          map.set(i.menuItem.id, {
            ...i.menuItem,
            restaurantName: o.restaurant?.name || 'Restaurant',
            restaurant: o.restaurant,
          });
        }
      });
    });
    return Array.from(map.values()).slice(0, 4);
  }, [orders]);

  // Recommendations: Because you liked... (active only when user has favorited a restaurant or dish)
  const becauseYouLikedData = React.useMemo(() => {
    if (!favorites || favorites.length === 0) {
      return { sourceName: '', targetCuisine: '', dishes: [] };
    }
    let targetCuisine = 'Japanese';
    let sourceName = 'Tokyo Umami & Ramen Lab';
    const favRest = safeRestaurants.find(r => r && favorites.some(f => f.id === r.id && f.type === 'restaurant'));
    if (favRest && favRest.name) {
      targetCuisine = favRest.cuisine || targetCuisine;
      sourceName = favRest.name.split('(')[0]?.trim() || favRest.name;
    }
    const dishes = safeRestaurants
      .flatMap(r => (Array.isArray(r.menu) ? r.menu : []).map(d => ({ ...d, restaurantName: r.name, restaurant: r, cuisine: r.cuisine })))
      .filter(d => d.cuisine === targetCuisine)
      .slice(0, 4);

    return { sourceName, targetCuisine, dishes };
  }, [favorites, safeRestaurants]);

  const isSearchActive = Boolean(searchQuery && searchQuery.trim().length > 0);

  return (
    <motion.main
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-8"
    >
      
      {/* Floating Active Order Tracker Banner (when an active order is in flight) */}
      {isLiveDelivering && (
        <motion.div
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          whileHover={{ scale: 1.01 }}
          onClick={() => {
            soundFx.playTap();
            setIsTrackingModalOpen(true);
          }}
          className="relative overflow-hidden p-5 rounded-3xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 text-stone-950 shadow-2xl shadow-amber-500/30 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 cursor-pointer hover:brightness-105 transition-all"
        >
          <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full animate-shimmer" />

          <div className="flex items-center gap-4 relative z-10">
            <div className="w-13 h-13 rounded-2xl bg-stone-950 flex items-center justify-center text-amber-400 shadow-md shrink-0">
              <Radio className="w-6 h-6 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-[11px] font-black uppercase tracking-wider bg-stone-950 text-amber-400 px-2.5 py-0.5 rounded-lg shadow-xs">
                  Active Live Delivery
                </span>
                <span className="text-xs font-mono font-bold text-stone-900">#{activeOrder.id}</span>
              </div>
              <h4 className="text-lg font-black font-display mt-0.5 text-stone-950">
                {activeOrder.restaurant.name} • ETA {activeOrder.estimatedDeliveryTime}
              </h4>
              <p className="text-xs text-stone-900 font-medium">
                Courier {activeOrder.driver?.name} is on the road with live GPS telemetry. Tap to track on map!
              </p>
            </div>
          </div>

          <button
            id="btn-open-active-tracking-hero"
            className="px-4 py-2.5 rounded-xl bg-stone-950 text-white text-xs font-extrabold flex items-center gap-2 shadow-lg shrink-0 hover:bg-stone-900 transition-all relative z-10 cursor-pointer"
          >
            <Navigation className="w-4 h-4 text-amber-400" />
            <span>Open Real-Time Map</span>
          </button>
        </motion.div>
      )}

      {/* DEDICATED SEARCH RESULTS VIEW (when user is searching) */}
      {isSearchActive ? (
        <section className="space-y-6">
          {/* Active Search Results Header */}
          <div className="p-6 rounded-3xl bg-white border border-stone-200 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-2.5">
                <div className="w-9 h-9 rounded-xl bg-amber-500/20 text-amber-600 flex items-center justify-center font-bold shrink-0">
                  <Search className="w-4 h-4" />
                </div>
                <h2 className="text-xl sm:text-2xl font-black text-stone-900 font-display">
                  {language === 'km' ? 'លទ្ធផលស្វែងរក:' : language === 'zh' ? '搜索结果:' : 'Search Results for'} "{searchQuery}"
                </h2>
              </div>
              <p className="text-xs text-stone-500 font-medium">
                {matchingDishes.length} {language === 'km' ? 'មុខម្ហូបត្រូវបានរកឃើញ' : language === 'zh' ? '道菜品' : 'matching dishes'} • {sortedRestaurants.length} {language === 'km' ? 'ហាងអាហារ' : language === 'zh' ? '家餐厅' : 'stores'}
              </p>
            </div>

            <div className="flex items-center gap-3">
              <div className="relative">
                <input
                  type="text"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  className="pl-9 pr-8 py-2 rounded-xl bg-stone-100 text-xs text-stone-900 placeholder-stone-400 focus:outline-hidden focus:ring-2 focus:ring-amber-500 w-48 sm:w-64"
                />
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-stone-400" />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-800 p-0.5 cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <button
                type="button"
                onClick={() => setSearchQuery('')}
                className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition-all cursor-pointer shrink-0 shadow-xs"
              >
                {language === 'km' ? 'សម្អាតការស្វែងរក' : language === 'zh' ? '清除搜索' : 'Clear Search'}
              </button>
            </div>
          </div>

          {/* Matching Dishes Showcase */}
          {matchingDishes.length > 0 && (
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-stone-900 font-display flex items-center gap-2">
                  <Utensils className="w-4 h-4 text-amber-500" />
                  <span>{language === 'km' ? 'មុខម្ហូបដែលត្រូវគ្នា' : language === 'zh' ? '匹配菜品' : 'Matching Dishes'}</span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-100 text-amber-900 font-bold">
                    {matchingDishes.length}
                  </span>
                </h3>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {matchingDishes.map((dish, idx) => {
                  const locDish = getLocalizedDish(dish, language);
                  return (
                    <motion.div
                      key={`search-dish-${dish.id}-${idx}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      whileHover={{ y: -4 }}
                      onClick={() => {
                        soundFx.playTap();
                        setSelectedDishModal(dish);
                      }}
                      className="bg-white rounded-2xl border border-stone-200 p-3.5 shadow-xs hover:shadow-lg transition-all cursor-pointer flex flex-col justify-between group"
                    >
                      <div className="space-y-2.5">
                        <div className="relative aspect-4/3 rounded-xl overflow-hidden bg-stone-100">
                          <SafeImage
                            src={dish.image}
                            alt={locDish.name}
                            className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                          />
                          <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-stone-950/80 text-white text-[10px] font-bold backdrop-blur-xs">
                            {dish.restaurantName}
                          </span>
                        </div>

                        <div>
                          <h4 className="text-xs font-black text-stone-900 group-hover:text-amber-600 transition-colors line-clamp-1">
                            {locDish.name}
                          </h4>
                          <p className="text-[11px] text-stone-500 line-clamp-2 mt-0.5">
                            {locDish.description}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 pt-2.5 border-t border-stone-100 flex items-center justify-between">
                        <span className="text-sm font-black font-mono tabular-nums text-stone-900">
                          {formatCurrency(dish.price)}
                        </span>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              soundFx.playAddToCart();
                              addToCart(dish, 1, [], '');
                            }}
                            className="px-2.5 py-1 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-black transition-colors cursor-pointer"
                          >
                            {dishQtyInBag.get(dish.id) ? `${t.addDish} (${dishQtyInBag.get(dish.id)})` : t.addDish}
                          </button>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              soundFx.playTap();
                              setSelectedDishModal(dish);
                            }}
                            className="p-1 rounded-lg bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors cursor-pointer"
                            title={t.customize}
                            aria-label={t.customize}
                          >
                            <Sliders className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Matching Restaurants Showcase */}
          {sortedRestaurants.length > 0 && (
            <div className="space-y-4 pt-4 border-t border-stone-200">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-stone-900 font-display flex items-center gap-2">
                  <span>{language === 'km' ? 'ហាងដែលត្រូវគ្នា' : language === 'zh' ? '匹配餐厅' : 'Matching Stores'}</span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-stone-100 text-stone-700 font-bold">
                    {sortedRestaurants.length}
                  </span>
                </h3>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedRestaurants.map(rest => (
                  <RestaurantCard key={rest.id} restaurant={rest} />
                ))}
              </div>
            </div>
          )}

          {/* Empty Search State */}
          {matchingDishes.length === 0 && sortedRestaurants.length === 0 && (
            <div className="py-16 text-center bg-white rounded-3xl border border-dashed border-stone-200 p-8 space-y-4 shadow-sm">
              <div className="w-16 h-16 rounded-full bg-amber-100 text-amber-600 flex items-center justify-center mx-auto">
                <Search className="w-8 h-8" />
              </div>
              <div className="space-y-1">
                <h4 className="text-lg font-bold text-stone-900">
                  {language === 'km' ? `មិនមានមុខម្ហូបត្រូវគ្នា "${searchQuery}"` : language === 'zh' ? `未找到与 "${searchQuery}" 相关的结果` : `No results found for "${searchQuery}"`}
                </h4>
                <p className="text-xs text-stone-500 max-w-md mx-auto">
                  {language === 'km' ? 'សូមសាកល្បងពាក្យគន្លឹះពេញនិយមខាងក្រោម ឬត្រឡប់ទៅបញ្ជីពេញលេញ:' : language === 'zh' ? '请尝试点击以下热门菜品推荐，或重置搜索：' : 'Try searching with popular culinary keywords below, or browse all stores:'}
                </p>
              </div>

              <div className="flex flex-wrap justify-center gap-2 max-w-lg mx-auto pt-2">
                {['Fish Amok', 'Beef Lok Lak', 'Tonkotsu Ramen', 'Margherita Pizza', 'Banh Mi', 'Smash Burger', 'Birria Tacos', 'Dim Sum', 'Tiramisu'].map(term => (
                  <button
                    key={term}
                    type="button"
                    onClick={() => setSearchQuery(term)}
                    className="px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-amber-100 text-stone-800 hover:text-amber-900 text-xs font-bold transition-all cursor-pointer"
                  >
                    {term}
                  </button>
                ))}
              </div>

              <div>
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  className="mt-3 px-5 py-2.5 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-extrabold transition-all cursor-pointer shadow-md"
                >
                  {language === 'km' ? 'ត្រឡប់ទៅទំព័រដើម' : language === 'zh' ? '浏览全部美食' : 'Browse All Cuisines'}
                </button>
              </div>
            </div>
          )}
        </section>
      ) : (
        /* STANDARD HOMEPAGE & DISCOVERY CATALOG (when not searching) */
        <>
          {/* Hero Welcome Banner */}
          <section className="relative rounded-3xl overflow-hidden bg-gradient-to-br from-stone-950 via-stone-900 to-stone-950 text-white p-7 sm:p-12 shadow-2xl border border-stone-800">
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 rounded-full bg-amber-500/10 blur-3xl pointer-events-none" />
            <div className="absolute bottom-0 left-1/3 -mb-20 w-80 h-80 rounded-full bg-orange-600/10 blur-3xl pointer-events-none" />

            <div className="relative z-10 max-w-3xl space-y-4">
              <p className="text-xs font-extrabold uppercase tracking-[0.18em] text-amber-400">
                {t.telemetryMichelin}
              </p>

              <h1 className="text-3xl sm:text-5xl lg:text-6xl font-black font-display tracking-tight leading-[1.08]">
                {t.heroTitle1}, <br />
                <span className="bg-gradient-to-r from-amber-400 via-orange-400 to-amber-200 bg-clip-text text-transparent drop-shadow-sm">
                  {t.heroTitle2}
                </span>
              </h1>

              <p className="text-sm sm:text-base text-stone-300 max-w-2xl leading-relaxed font-normal">
                {t.heroSubtitle}
              </p>

              {/* In-Banner Search Bar + Direct AI Sommelier CTA */}
              <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center gap-3 max-w-2xl">
                <div className="relative flex-1 flex items-center">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400 pointer-events-none" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={e => setSearchQuery(e.target.value)}
                    placeholder={t.searchPlaceholder}
                    className="w-full pl-11 pr-10 py-3 rounded-2xl bg-stone-900/95 border border-stone-700/80 focus:border-amber-400 focus:bg-stone-900 text-sm text-white placeholder-stone-400 focus:outline-hidden transition-all shadow-xl"
                  />
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      aria-label="Clear search"
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white p-1 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  id="btn-hero-ai-sommelier"
                  onClick={() => {
                    soundFx.playTap();
                    setIsAiModalOpen(true);
                  }}
                  className="px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-sm flex items-center justify-center gap-2 transition-all cursor-pointer shrink-0 shadow-lg shadow-amber-500/20"
                >
                  <Sparkles className="w-4 h-4 text-stone-950" />
                  <span>{t.aiAssistant}</span>
                </button>
              </div>

              {/* Clean Editorial Service Highlights */}
              <div className="pt-2 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs text-stone-300 font-semibold">
                <span className="flex items-center gap-1.5">
                  <Clock className="w-3.5 h-3.5 text-amber-400" />
                  <span>15–30 min Express</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <Navigation className="w-3.5 h-3.5 text-emerald-400" />
                  <span>{t.telemetryGps}</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-sky-400" />
                  <span>{t.telemetryEco}</span>
                </span>
              </div>
            </div>

            {/* Promo Code Flash Pill Ticker */}
            <div className="mt-8 pt-5 border-t border-stone-800 flex flex-wrap items-center gap-2.5">
              <span className="text-xs text-stone-400 font-extrabold uppercase tracking-wider flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-amber-400" />
                {t.promoCode}:
              </span>
              {PROMO_CODES.map(p => (
                <motion.button
                  key={p.code}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    soundFx.playAddToCart();
                    applyPromoCode(p.code);
                    setIsCartOpen(true);
                  }}
                  className="px-3 py-1 rounded-xl bg-stone-800 hover:bg-amber-500 hover:text-stone-950 border border-stone-700 text-amber-300 text-xs font-mono font-extrabold transition-all cursor-pointer shadow-xs"
                >
                  {p.code} ({p.description})
                </motion.button>
              ))}
            </div>
          </section>

          {/* Recommendations: Order Again */}
          {orderAgainDishes.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-black text-stone-900 font-display flex items-center gap-2">
                  <RotateCcw className="w-4 h-4 text-amber-500" />
                  <span>{t.orderAgain}</span>
                </h3>
                <span className="text-xs text-stone-400 font-medium">{t.quickReorder}</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {orderAgainDishes.map((dish) => {
                  const locDish = getLocalizedDish(dish, language);
                  return (
                    <div
                      key={dish.id}
                      onClick={() => {
                        soundFx.playTap();
                        setSelectedDishModal(dish);
                      }}
                      className="p-3 rounded-2xl bg-white border border-stone-200 hover:border-amber-400 shadow-2xs hover:shadow-md transition-all flex items-center gap-3 cursor-pointer group"
                    >
                      <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-stone-100">
                        <SafeImage
                          src={dish.image}
                          alt={locDish.name}
                          fallbackType="default"
                          wrapperClassName="w-full h-full"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-xs font-bold text-stone-900 truncate">{locDish.name}</p>
                        <p className="text-[11px] text-amber-600 font-mono font-black mt-0.5">
                          {formatCurrency(dish.price)}
                        </p>
                        <button
                          type="button"
                          onClick={(e) => {
                            e.stopPropagation();
                            soundFx.playAddToCart();
                            addToCart(dish, 1, [], '');
                          }}
                          className="mt-1 px-2.5 py-0.5 rounded-lg bg-stone-900 hover:bg-stone-800 text-white text-[10px] font-black cursor-pointer"
                        >
                          {t.addDish}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Category Filter & Cuisines Carousel (controls both Global Showcase & Stores below) */}
          <CategoryFilter />

          {/* GLOBAL GOURMET FEAST: 20 MIXED WORLD DISHES ACROSS 10 CUISINES */}
          <section className="space-y-5">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 p-6 rounded-3xl bg-gradient-to-r from-stone-900 via-stone-950 to-stone-900 border border-stone-800 shadow-xl text-white">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-extrabold uppercase tracking-[0.14em] text-amber-400">
                  {selectedCuisine === 'All' && selectedDietary.length === 0
                    ? (language === 'km' ? 'មុខម្ហូបចម្រុះពិភពលោក ២០ មុខ • ១០ ប្រទេស' : language === 'zh' ? '全球精选20道招牌名菜 • 10大菜系' : 'Global Feast • 20 Mixed Dishes from 10 Cuisines')
                    : `${selectedCuisine === 'All' ? 'All Cuisines' : selectedCuisine}${selectedDietary.length > 0 ? ` • ${selectedDietary.join(', ')}` : ''} • ${mixedGlobalDishes.length} dishes`}
                </p>
                <h2 className="text-2xl sm:text-3xl font-black font-display text-white">
                  {selectedCuisine === 'All'
                    ? (language === 'km' ? 'មុខម្ហូបចម្រុះឆ្ងាញ់ៗទូទាំងពិភពលោក' : language === 'zh' ? '环球风味饕餮盛宴' : "Chef's Global Gourmet Showcase")
                    : `${selectedCuisine} Signature Dishes`}
                </h2>
                <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
                  {language === 'km'
                    ? 'រីករាយជាមួយមុខម្ហូបឆ្ងាញ់ៗមកពីជប៉ុន អ៊ីតាលី អាមេរិក ម៉ិកស៊ិក កូរ៉េ ថៃ ចិន ឥណ្ឌា វៀតណាម និងកម្ពុជា!'
                    : language === 'zh'
                    ? '汇聚日料拉面、意式披萨、美式和牛堡、墨西哥塔克、韩式炸鸡、泰式炒粉、粤式点心、印度咖喱、越南河粉与高棉美食！'
                    : 'Handpicked culinary masterpieces from Japanese, Italian, American, Mexican, Korean, Thai, Chinese, Indian, Vietnamese, and Cambodian kitchens.'}
                </p>
              </div>

              <div className="flex items-center gap-2.5 shrink-0">
                <motion.button
                  type="button"
                  id="btn-create-dish-discovery"
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => {
                    soundFx.playTap();
                    setFoodToEdit(null);
                    setIsFoodEditorOpen(true);
                  }}
                  className="px-4 py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-extrabold flex items-center gap-1.5 shadow-lg shadow-amber-500/20 cursor-pointer transition-all"
                >
                  <Plus className="w-4 h-4 text-stone-950" />
                  <span>{t.addNewFoodItem}</span>
                </motion.button>
              </div>
            </div>

            {/* Filtered or 20 Mixed World Dishes Grid (4 columns) */}
            {mixedGlobalDishes.length === 0 ? (
              <div className="py-12 text-center bg-white rounded-3xl border border-dashed border-stone-200 space-y-3">
                <Utensils className="w-8 h-8 text-stone-400 mx-auto" />
                <h4 className="text-base font-bold text-stone-800">No dishes match these filters</h4>
                <p className="text-xs text-stone-500 max-w-sm mx-auto">
                  Try clearing one of your dietary tags or switching back to all cuisines.
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition-all cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                {mixedGlobalDishes.map((dish, idx) => {
                  const locDish = getLocalizedDish(dish, language);
                  const cuisineName = dish.cuisine || 'International';
                  const qtyInBag = dishQtyInBag.get(dish.id) || 0;
                  const favorited = isFavorite(dish.id);

                  const CUISINE_BADGES: Record<string, { flag: string; label: string; bg: string }> = {
                    Japanese: { flag: '🇯🇵', label: 'Japanese', bg: 'bg-red-600/90 text-white' },
                    Italian: { flag: '🇮🇹', label: 'Italian', bg: 'bg-emerald-600/90 text-white' },
                    American: { flag: '🍔', label: 'American', bg: 'bg-amber-600/90 text-white' },
                    Mexican: { flag: '🌮', label: 'Mexican', bg: 'bg-orange-600/90 text-white' },
                    Korean: { flag: '🇰🇷', label: 'Korean', bg: 'bg-rose-600/90 text-white' },
                    Thai: { flag: '🇹🇭', label: 'Thai', bg: 'bg-yellow-600/90 text-white' },
                    Chinese: { flag: '🇨🇳', label: 'Chinese', bg: 'bg-red-700/90 text-white' },
                    Indian: { flag: '🇮🇳', label: 'Indian', bg: 'bg-amber-700/90 text-white' },
                    Vietnamese: { flag: '🇻🇳', label: 'Vietnamese', bg: 'bg-teal-600/90 text-white' },
                    Cambodian: { flag: '🇰🇭', label: 'Cambodian', bg: 'bg-blue-600/90 text-white' },
                  };

                  const badge = CUISINE_BADGES[cuisineName] || { flag: '🍽️', label: cuisineName, bg: 'bg-stone-800 text-white' };

                  return (
                    <motion.div
                      key={`mixed-dish-${dish.id}-${idx}`}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: Math.min(idx * 0.025, 0.3), type: 'spring', stiffness: 350, damping: 25 }}
                      whileHover={{ y: -6, transition: { duration: 0.2 } }}
                      onClick={() => {
                        soundFx.playTap();
                        setSelectedDishModal(dish);
                      }}
                      className="bg-white rounded-3xl border border-stone-200/90 overflow-hidden shadow-xs hover:shadow-2xl transition-all cursor-pointer group flex flex-col justify-between"
                    >
                      <div className="relative aspect-4/3 overflow-hidden bg-stone-900">
                        <SafeImage
                          src={dish.image}
                          alt={locDish.name}
                          fallbackType={cuisineName as any}
                          wrapperClassName="w-full h-full"
                          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-transparent to-transparent pointer-events-none" />

                        {/* Top Left Badge */}
                        <div className="absolute top-3 left-3 z-10 flex items-center gap-1.5">
                          <span className={`px-2.5 py-1 rounded-xl text-[10px] font-black uppercase tracking-wider shadow-md backdrop-blur-xs flex items-center gap-1 ${badge.bg}`}>
                            <span>{badge.flag}</span>
                            <span>{badge.label}</span>
                          </span>
                          {qtyInBag > 0 && (
                            <span className="px-2 py-1 rounded-xl bg-amber-400 text-stone-950 text-[10px] font-black tabular-nums shadow-md">
                              {qtyInBag} in bag
                            </span>
                          )}
                        </div>

                        {/* Top Right Actions: Favorite & Photo Edit */}
                        <div className="absolute top-3 right-3 z-10 flex items-center gap-1.5">
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.12 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              toggleFavorite(dish.id, 'dish');
                            }}
                            title={favorited ? 'Remove from Favorites' : 'Save to Favorites'}
                            aria-label={favorited ? 'Remove from Favorites' : 'Save to Favorites'}
                            className={`w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-md transition-colors shadow-md cursor-pointer ${
                              favorited
                                ? 'bg-rose-500 text-white'
                                : 'bg-stone-950/75 hover:bg-rose-500 text-white'
                            }`}
                          >
                            <Heart className={`w-3.5 h-3.5 ${favorited ? 'fill-white' : ''}`} />
                          </motion.button>
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.12 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => {
                              e.stopPropagation();
                              soundFx.playTap();
                              setFoodToEdit(dish);
                              setIsFoodEditorOpen(true);
                            }}
                            title="Edit Dish Photo"
                            aria-label="Edit Dish Photo"
                            className="w-8 h-8 rounded-full bg-stone-950/75 hover:bg-amber-500 hover:text-stone-950 text-white flex items-center justify-center backdrop-blur-md transition-colors shadow-md cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </motion.button>
                        </div>

                        {/* Restaurant & Dish Name Overlay */}
                        <div className="absolute bottom-3 left-3.5 right-3.5 text-white z-10">
                          <span className="text-[11px] text-amber-300 font-bold tracking-wide block truncate">
                            {dish.restaurant ? getLocalizedRestaurant(dish.restaurant, language).name : dish.restaurantName}
                          </span>
                          <h4 className="text-sm font-extrabold font-display leading-tight truncate">{locDish.name}</h4>
                        </div>
                      </div>

                      <div className="p-4 flex-1 flex flex-col justify-between space-y-3">
                        <div>
                          <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed font-normal">
                            {locDish.description}
                          </p>
                          <div className="flex items-center gap-3 mt-2 text-[10px] font-mono tabular-nums text-stone-400">
                            {dish.calories && <span>🔥 {dish.calories} kcal</span>}
                            {dish.prepTimeMinutes && <span>⏱️ {dish.prepTimeMinutes} min</span>}
                          </div>
                        </div>

                        <div className="flex items-center justify-between pt-3 border-t border-stone-100">
                          <div className="tabular-nums">
                            <span className="text-base font-black text-stone-900 font-mono">
                              {formatCurrency(dish.price)}
                            </span>
                            {dish.originalPrice && (
                              <span className="text-xs text-stone-400 line-through ml-1.5 font-mono">
                                {formatCurrency(dish.originalPrice)}
                              </span>
                            )}
                          </div>

                          <div className="flex items-center gap-1.5">
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.92 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                soundFx.playAddToCart();
                                addToCart(dish, 1, [], '');
                              }}
                              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-black shadow-xs transition-colors cursor-pointer"
                            >
                              {t.addDish}
                            </motion.button>
                            <motion.button
                              type="button"
                              whileHover={{ scale: 1.05 }}
                              whileTap={{ scale: 0.92 }}
                              onClick={(e) => {
                                e.stopPropagation();
                                soundFx.playTap();
                                setSelectedDishModal(dish);
                              }}
                              className="p-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 transition-colors cursor-pointer"
                              title={t.customize}
                              aria-label={t.customize}
                            >
                              <Sliders className="w-3.5 h-3.5" />
                            </motion.button>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            )}
          </section>

          {/* Recommendations: Because You Liked... */}
          {becauseYouLikedData.dishes.length > 0 && (
            <section className="space-y-3">
              <div className="flex items-center justify-between">
                <div>
                  <h3 className="text-lg font-black text-stone-900 font-display flex items-center gap-2">
                    <Heart className="w-4 h-4 text-rose-500 fill-rose-500" />
                    <span>{t.becauseYouLiked} {becauseYouLikedData.sourceName}</span>
                  </h3>
                  <p className="text-xs text-stone-500">{t.curatedPairings}</p>
                </div>
                <span className="text-xs px-2.5 py-1 rounded-full bg-rose-50 text-rose-700 font-bold border border-rose-200">
                  {becauseYouLikedData.targetCuisine}
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {becauseYouLikedData.dishes.map((dish) => {
                  const locDish = getLocalizedDish(dish, language);
                  const dishRestName = dish.restaurant ? getLocalizedRestaurant(dish.restaurant, language).name : dish.restaurantName;
                  return (
                    <motion.div
                      key={`byl-${dish.id}`}
                      whileHover={{ y: -3 }}
                      onClick={() => {
                        soundFx.playTap();
                        setSelectedDishModal(dish);
                      }}
                      className="p-3 rounded-2xl bg-white border border-stone-200 hover:border-amber-400 shadow-2xs hover:shadow-md transition-all flex items-center gap-3 cursor-pointer group"
                    >
                      <div className="w-16 h-16 rounded-xl overflow-hidden shrink-0 bg-stone-100">
                        <SafeImage
                          src={dish.image}
                          alt={locDish.name}
                          fallbackType="default"
                          wrapperClassName="w-full h-full"
                          className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <span className="text-[10px] text-amber-600 font-bold block truncate">{dishRestName}</span>
                        <p className="text-xs font-bold text-stone-900 truncate">{locDish.name}</p>
                        <div className="flex items-center justify-between mt-1">
                          <span className="text-xs font-mono font-black text-stone-900">
                            {formatCurrency(dish.price)}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              soundFx.playAddToCart();
                              addToCart(dish, 1, [], '');
                            }}
                            className="px-2 py-0.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 text-[10px] font-black cursor-pointer shadow-2xs"
                          >
                            {t.addDish}
                          </button>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </section>
          )}

          {/* Restaurants Discovery Grid */}
          <section className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <h3 className="text-lg font-black text-stone-900 font-display">
                  {selectedCuisine === 'All' ? t.allRestaurants : `${selectedCuisine} ${t.allRestaurants}`}
                </h3>
                <span className="text-xs px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 font-bold tabular-nums">
                  {sortedRestaurants.length}
                </span>
              </div>

              <span className="text-xs text-stone-400 font-medium">
                {t.liveGpsTelemetry}
              </span>
            </div>

            {sortedRestaurants.length === 0 ? (
              <div className="py-16 text-center bg-stone-50 rounded-3xl border border-dashed border-stone-200 space-y-3">
                <Utensils className="w-8 h-8 text-stone-400 mx-auto" />
                <h4 className="text-base font-bold text-stone-700">{t.noRestaurantsFound}</h4>
                <p className="text-xs text-stone-500 max-w-sm mx-auto">
                  {t.clearFilters}
                </p>
                <button
                  type="button"
                  onClick={handleResetFilters}
                  className="px-4 py-2 rounded-xl bg-stone-900 hover:bg-stone-800 text-white text-xs font-bold transition-all cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {sortedRestaurants.map(rest => (
                  <RestaurantCard key={rest.id} restaurant={rest} />
                ))}
              </div>
            )}
          </section>
        </>
      )}

    </motion.main>
  );
};
