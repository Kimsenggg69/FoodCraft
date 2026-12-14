import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { useDelivery } from '../context/DeliveryContext';
import {
  X,
  Star,
  Clock,
  Bike,
  ShieldCheck,
  MapPin,
  Plus,
  Minus,
  Edit3,
  Heart,
  Search,
  ShoppingBag,
  ArrowRight,
} from 'lucide-react';
import { calculateDistanceKm, formatCurrency } from '../utils/geoUtils';
import { soundFx } from '../utils/audioFx';
import { SafeImage } from './SafeImage';
import { getLocalizedDish, getLocalizedRestaurant, getLocalizedDietaryTag } from '../utils/localizedMenu';

export const RestaurantDetailModal: React.FC = () => {
  const {
    selectedRestaurantModal,
    setSelectedRestaurantModal,
    setSelectedDishModal,
    selectedAddress,
    cart,
    cartCount,
    cartSubtotal,
    setIsCartOpen,
    addToCart,
    updateCartQuantity,
    setFoodToEdit,
    setIsFoodEditorOpen,
    toggleFavorite,
    isFavorite,
    language,
    t,
  } = useDelivery();

  const [activeCategory, setActiveCategory] = useState<string>('All');
  const [menuSearch, setMenuSearch] = useState<string>('');

  // Reset active category and menu search whenever a different restaurant opens
  useEffect(() => {
    setActiveCategory('All');
    setMenuSearch('');
  }, [selectedRestaurantModal?.id]);

  // Close modal on Escape key
  useEffect(() => {
    if (!selectedRestaurantModal) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSelectedRestaurantModal(null);
      }
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [selectedRestaurantModal, setSelectedRestaurantModal]);

  if (!selectedRestaurantModal) return null;

  const restaurant = selectedRestaurantModal;
  const locRest = getLocalizedRestaurant(restaurant, language);
  const distanceKm = calculateDistanceKm(restaurant.coordinates, selectedAddress.coordinates);
  const favorited = isFavorite(restaurant.id);

  const normalizedSearch = menuSearch.toLowerCase().trim();
  const filteredDishes = restaurant.menu.filter(dish => {
    const locDish = getLocalizedDish(dish, language);
    const matchesCat =
      activeCategory === 'All' || dish.category === activeCategory || locDish.category === activeCategory;
    const matchesQuery =
      !normalizedSearch ||
      (dish.name || '').toLowerCase().includes(normalizedSearch) ||
      (locDish.name || '').toLowerCase().includes(normalizedSearch) ||
      (dish.description || '').toLowerCase().includes(normalizedSearch) ||
      (locDish.description || '').toLowerCase().includes(normalizedSearch);
    return matchesCat && matchesQuery;
  });

  const getCartItemForDish = (dishId: string) => {
    return cart.find(c => c.menuItem.id === dishId);
  };

  const handleEditDish = (e: React.MouseEvent, dish: any) => {
    e.stopPropagation();
    soundFx.playTap();
    setFoodToEdit(dish);
    setIsFoodEditorOpen(true);
  };

  const handleQuickAdd = (e: React.MouseEvent, dish: any) => {
    e.stopPropagation();
    soundFx.playAddToCart();
    addToCart(dish, 1, [], '');
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 overflow-y-auto">
      {/* Smooth Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        onClick={() => {
          soundFx.playTap();
          setSelectedRestaurantModal(null);
        }}
        className="fixed inset-0 bg-stone-950/75 backdrop-blur-xs"
      />

      {/* Smooth Modal Dialog Container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.94, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ type: 'spring', stiffness: 380, damping: 28 }}
        role="dialog"
        aria-modal="true"
        aria-label={locRest.name}
        className="relative bg-white rounded-3xl max-w-4xl w-full max-h-[92vh] shadow-2xl border border-stone-200 overflow-hidden flex flex-col my-auto z-10"
      >
        {/* Cover Hero Banner */}
        <div className="relative h-52 sm:h-64 w-full shrink-0 bg-stone-900">
          <SafeImage
            src={restaurant.coverImage}
            alt={restaurant.name}
            fallbackType={restaurant.cuisine}
            wrapperClassName="w-full h-full"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-stone-950 via-stone-950/40 to-transparent pointer-events-none" />

          {/* Top Right Controls: Favorite + Close */}
          <div className="absolute top-4 right-4 z-10 flex items-center gap-2">
            <motion.button
              type="button"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => toggleFavorite(restaurant.id, 'restaurant')}
              aria-label={favorited ? 'Remove from Favorites' : 'Save to Favorites'}
              title={favorited ? 'Remove from Favorites' : 'Save to Favorites'}
              className={`w-10 h-10 rounded-full flex items-center justify-center backdrop-blur-md transition-colors cursor-pointer shadow-lg ${
                favorited
                  ? 'bg-rose-500 text-white'
                  : 'bg-stone-900/80 hover:bg-rose-500 text-white'
              }`}
            >
              <Heart className={`w-4 h-4 ${favorited ? 'fill-white' : ''}`} />
            </motion.button>

            <motion.button
              type="button"
              id="btn-close-restaurant-modal"
              whileHover={{ scale: 1.08 }}
              whileTap={{ scale: 0.92 }}
              onClick={() => {
                soundFx.playTap();
                setSelectedRestaurantModal(null);
              }}
              aria-label="Close restaurant menu"
              className="w-10 h-10 rounded-full bg-stone-900/80 backdrop-blur-md text-white flex items-center justify-center hover:bg-stone-900 transition-all cursor-pointer shadow-lg"
            >
              <X className="w-5 h-5" />
            </motion.button>
          </div>

          {/* Bottom Hero Info */}
          <div className="absolute bottom-4 left-4 right-4 text-white">
            <div className="flex flex-wrap items-center gap-2 mb-2">
              <span className="px-3 py-1 rounded-xl bg-amber-500 text-stone-900 text-xs font-black uppercase tracking-wide shadow-md">
                {locRest.cuisine}
              </span>
              <span className="px-3 py-1 rounded-xl bg-white/20 backdrop-blur-md text-white text-xs font-bold shadow-md">
                {restaurant.priceRange}
              </span>
              <span className="px-3 py-1 rounded-xl bg-emerald-500/90 text-white text-xs font-bold flex items-center gap-1 shadow-md tabular-nums">
                <ShieldCheck className="w-3.5 h-3.5" />
                {restaurant.hygieneScore}% {t.hygieneGrade}
              </span>
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold font-display leading-tight">
              {locRest.name}
            </h2>
            <p className="text-xs sm:text-sm text-stone-200 mt-1 max-w-2xl">
              {locRest.tagline}
            </p>
          </div>
        </div>

        {/* Quick Restaurant Specs Bar */}
        <div className="px-6 py-3 bg-stone-50 border-b border-stone-200 flex flex-wrap items-center justify-between gap-4 text-xs font-medium text-stone-600 tabular-nums shrink-0">
          <div className="flex items-center gap-1.5 text-stone-900 font-bold">
            <Star className="w-4 h-4 text-amber-500 fill-amber-500" />
            <span>{restaurant.rating}</span>
            <span className="text-stone-500 font-normal">({restaurant.reviewCount} {t.reviews})</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Clock className="w-4 h-4 text-amber-600" />
            <span>{restaurant.deliveryTimeMin}-{restaurant.deliveryTimeMax} {t.mins}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <Bike className="w-4 h-4 text-emerald-600" />
            <span>{restaurant.deliveryFee === 0 ? t.freeDelivery : `${formatCurrency(restaurant.deliveryFee)} ${t.deliveryFee}`}</span>
          </div>

          <div className="flex items-center gap-1.5">
            <MapPin className="w-4 h-4 text-rose-500" />
            <span className="truncate max-w-[260px]">{distanceKm} km ({restaurant.address})</span>
          </div>
        </div>

        {/* Category Navigation, In-Menu Search & Add Custom Dish CTA */}
        <div className="p-4 sm:px-6 border-b border-stone-200 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3 bg-white shrink-0">
          <div className="flex items-center gap-2 overflow-x-auto pb-1 sm:pb-0 no-scrollbar">
            <motion.button
              type="button"
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                soundFx.playTap();
                setActiveCategory('All');
              }}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap ${
                activeCategory === 'All'
                  ? 'bg-stone-900 text-white shadow-xs'
                  : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
              }`}
            >
              {t.allDishes} ({restaurant.menu.length})
            </motion.button>
            {(locRest.categories && locRest.categories.length > 0 ? locRest.categories : restaurant.categories).map((cat, cIdx) => {
              const origCat = restaurant.categories[cIdx] || cat;
              const isSelected = activeCategory === origCat || activeCategory === cat;
              return (
                <motion.button
                  type="button"
                  key={cat}
                  whileTap={{ scale: 0.95 }}
                  onClick={() => {
                    soundFx.playTap();
                    setActiveCategory(origCat);
                  }}
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer shrink-0 whitespace-nowrap ${
                    isSelected
                      ? 'bg-stone-900 text-white shadow-xs'
                      : 'bg-stone-100 text-stone-700 hover:bg-stone-200'
                  }`}
                >
                  {cat}
                </motion.button>
              );
            })}
          </div>

          <div className="flex items-center gap-2 shrink-0">
            <div className="relative flex-1 sm:w-44">
              <Search className="w-3.5 h-3.5 text-stone-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                type="text"
                value={menuSearch}
                onChange={e => setMenuSearch(e.target.value)}
                placeholder="Search menu..."
                className="w-full pl-8 pr-7 py-1.5 rounded-xl bg-stone-100 border border-stone-200 focus:bg-white focus:border-amber-500 text-xs text-stone-800 placeholder-stone-400 focus:outline-hidden transition-all"
              />
              {menuSearch && (
                <button
                  type="button"
                  onClick={() => setMenuSearch('')}
                  aria-label="Clear menu search"
                  className="absolute right-2 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                >
                  <X className="w-3 h-3" />
                </button>
              )}
            </div>

            <motion.button
              type="button"
              id="btn-add-custom-dish"
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => {
                soundFx.playTap();
                setFoodToEdit(null);
                setIsFoodEditorOpen(true);
              }}
              className="px-3 py-1.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 text-xs font-black flex items-center gap-1 shadow-xs shrink-0 whitespace-nowrap cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>{t.addNewFoodItem}</span>
            </motion.button>
          </div>
        </div>

        {/* Menu Items Grid */}
        <div className="flex-1 min-h-0 p-4 sm:p-6 overflow-y-auto">
          {filteredDishes.length === 0 ? (
            <div className="py-12 text-center text-stone-500 space-y-2.5">
              <p className="text-sm font-bold text-stone-700">No matching dishes in this category</p>
              <button
                type="button"
                onClick={() => {
                  setActiveCategory('All');
                  setMenuSearch('');
                }}
                className="px-4 py-1.5 rounded-xl bg-stone-900 text-white text-xs font-bold cursor-pointer"
              >
                Show All Dishes
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {filteredDishes.map((dish, idx) => {
                const cartItem = getCartItemForDish(dish.id);
                const locDish = getLocalizedDish(dish, language);

                return (
                  <motion.div
                    key={dish.id}
                    id={`dish-card-${dish.id}`}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: Math.min(idx * 0.03, 0.25), type: 'spring', stiffness: 350, damping: 25 }}
                    whileHover={{ y: -3 }}
                    onClick={() => {
                      soundFx.playTap();
                      setSelectedDishModal(dish);
                    }}
                    className="p-3.5 rounded-2xl border border-stone-200/90 hover:border-amber-400 bg-white hover:bg-amber-50/20 transition-all cursor-pointer flex gap-3.5 group shadow-2xs hover:shadow-md relative"
                  >
                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex flex-wrap items-center gap-1.5 mb-1">
                          {dish.isPopular && (
                            <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-900 text-[10px] font-bold">
                              ★ {t.chefChoice}
                            </span>
                          )}
                          {(dish.dietary || []).slice(0, 2).map(d => (
                            <span
                              key={d}
                              className="px-1.5 py-0.5 rounded-md bg-stone-100 text-stone-600 text-[10px] font-medium"
                            >
                              {getLocalizedDietaryTag(d, language)}
                            </span>
                          ))}
                        </div>

                        <div className="flex items-start justify-between gap-1">
                          <h4 className="font-bold text-stone-900 text-sm group-hover:text-amber-700 transition-colors truncate">
                            {locDish.name}
                          </h4>

                          {/* Edit Dish Photo icon button */}
                          <motion.button
                            type="button"
                            whileHover={{ scale: 1.15 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={(e) => handleEditDish(e, dish)}
                            title="Edit dish photo or price"
                            aria-label="Edit dish photo or price"
                            className="p-1 rounded-lg text-stone-400 hover:text-amber-600 hover:bg-amber-100/50 transition-colors shrink-0 cursor-pointer"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </motion.button>
                        </div>

                        <p className="text-xs text-stone-500 line-clamp-2 mt-1">
                          {locDish.description}
                        </p>
                      </div>

                      <div className="flex items-center justify-between mt-3 pt-2 border-t border-stone-100">
                        <div className="flex items-baseline gap-1.5 tabular-nums">
                          <span className="text-sm font-extrabold text-stone-900 font-mono">
                            {formatCurrency(dish.price)}
                          </span>
                          {dish.originalPrice && (
                            <span className="text-xs text-stone-400 line-through font-mono">
                              {formatCurrency(dish.originalPrice)}
                            </span>
                          )}
                        </div>

                        {/* Interactive Quantity Stepper or Add Button */}
                        {cartItem ? (
                          <div
                            onClick={e => e.stopPropagation()}
                            className="flex items-center gap-2 bg-amber-500 text-stone-950 px-2 py-1 rounded-xl shadow-xs"
                          >
                            <button
                              type="button"
                              aria-label="Decrease quantity"
                              onClick={() => {
                                soundFx.playTap();
                                updateCartQuantity(cartItem.cartItemId, -1);
                              }}
                              className="p-0.5 hover:bg-black/10 rounded cursor-pointer"
                            >
                              <Minus className="w-3.5 h-3.5" />
                            </button>
                            <span className="text-xs font-black px-1 font-mono tabular-nums">{cartItem.quantity}</span>
                            <button
                              type="button"
                              aria-label="Increase quantity"
                              onClick={() => {
                                soundFx.playAddToCart();
                                updateCartQuantity(cartItem.cartItemId, 1);
                              }}
                              className="p-0.5 hover:bg-black/10 rounded cursor-pointer"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        ) : (
                          <div className="flex items-center gap-1.5">
                            <motion.button
                              type="button"
                              whileTap={{ scale: 0.92 }}
                              onClick={(e) => handleQuickAdd(e, dish)}
                              title="Quick 1-Click Add"
                              className="text-[11px] font-bold text-stone-700 hover:text-stone-950 bg-stone-100 hover:bg-stone-200 px-2 py-1 rounded-lg transition-colors cursor-pointer"
                            >
                              {language === 'km' ? '+ បន្ថែមរហ័ស' : language === 'zh' ? '+ 快速加购' : '+ Quick Add'}
                            </motion.button>
                            <span className="text-[11px] font-bold text-amber-700 bg-amber-100 px-2 py-1 rounded-lg flex items-center gap-1">
                              {t.customize}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Food Image */}
                    <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-xl overflow-hidden shrink-0 bg-stone-900 border border-stone-200">
                      <SafeImage
                        src={dish.image}
                        alt={locDish.name}
                        fallbackType={restaurant.cuisine}
                        wrapperClassName="w-full h-full"
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                      />
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}
        </div>

        {/* Sticky View Bag Footer when items are in bag */}
        {cartCount > 0 && (
          <div className="p-4 sm:px-6 bg-stone-50 border-t border-stone-200 shrink-0">
            <button
              type="button"
              onClick={() => {
                soundFx.playTap();
                setSelectedRestaurantModal(null);
                setIsCartOpen(true);
              }}
              className="w-full py-3.5 px-5 rounded-2xl bg-stone-950 hover:bg-stone-800 text-white font-black text-sm flex items-center justify-between transition-all cursor-pointer shadow-lg"
            >
              <span className="flex items-center gap-2.5">
                <span className="px-2 py-0.5 rounded-lg bg-amber-500 text-stone-950 text-xs font-black tabular-nums">
                  {cartCount}
                </span>
                <ShoppingBag className="w-4 h-4 text-amber-400" />
                <span>{t.yourBag}</span>
              </span>
              <span className="flex items-center gap-1.5 font-mono tabular-nums text-amber-400">
                <span>{formatCurrency(cartSubtotal)}</span>
                <ArrowRight className="w-4 h-4" />
              </span>
            </button>
          </div>
        )}
      </motion.div>
    </div>
  );
};
