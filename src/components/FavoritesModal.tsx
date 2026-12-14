import React, { useEffect } from 'react';
import { motion } from 'motion/react';
import { X, Heart, Star, Plus } from 'lucide-react';
import { useDelivery } from '../context/DeliveryContext';
import { SafeImage } from './SafeImage';
import { formatCurrency } from '../utils/geoUtils';
import { soundFx } from '../utils/audioFx';
import { getLocalizedDish, getLocalizedRestaurant } from '../utils/localizedMenu';

export const FavoritesModal: React.FC = () => {
  const {
    isFavoritesModalOpen,
    setIsFavoritesModalOpen,
    favorites,
    toggleFavorite,
    restaurants,
    setSelectedRestaurantModal,
    setSelectedDishModal,
    addToCart,
    language,
  } = useDelivery();

  useEffect(() => {
    if (!isFavoritesModalOpen) return;
    const handleEsc = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setIsFavoritesModalOpen(false);
    };
    window.addEventListener('keydown', handleEsc);
    return () => window.removeEventListener('keydown', handleEsc);
  }, [isFavoritesModalOpen, setIsFavoritesModalOpen]);

  if (!isFavoritesModalOpen) return null;

  // Resolve favorite restaurants and dishes
  const favoriteRestaurants = restaurants.filter(r =>
    favorites.some(f => f.id === r.id && f.type === 'restaurant')
  );

  const favoriteDishes = restaurants.flatMap(r =>
    r.menu.filter(d => favorites.some(f => f.id === d.id && f.type === 'dish'))
  );

  const hasFavorites = favoriteRestaurants.length > 0 || favoriteDishes.length > 0;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4">
      {/* Backdrop */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={() => setIsFavoritesModalOpen(false)}
        className="fixed inset-0 bg-stone-950/80 backdrop-blur-sm"
      />

      {/* Modal Dialog */}
      <motion.div
        initial={{ opacity: 0, scale: 0.95, y: 15 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.95, y: 15 }}
        role="dialog"
        aria-modal="true"
        aria-labelledby="fav-modal-title"
        className="relative bg-white rounded-3xl max-w-2xl w-full max-h-[88vh] shadow-2xl border border-stone-200 overflow-hidden flex flex-col z-10"
      >
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-stone-200 flex items-center justify-between bg-stone-900 text-white">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-rose-500/20 text-rose-400 flex items-center justify-center">
              <Heart className="w-5 h-5 fill-rose-500" />
            </div>
            <div>
              <h3 id="fav-modal-title" className="text-base font-black font-display text-white">
                {language === 'km' ? 'មុខម្ហូប និងភោជនីយដ្ឋានពេញចិត្ត' : language === 'zh' ? '已收藏的美食与餐厅' : 'Saved Favorites'}
              </h3>
              <p className="text-[11px] text-stone-400">
                {favoriteRestaurants.length} {language === 'km' ? 'ភោជនីយដ្ឋាន' : language === 'zh' ? '家餐厅' : 'Restaurants'} • {favoriteDishes.length} {language === 'km' ? 'មុខម្ហូប' : language === 'zh' ? '道菜品' : 'Dishes'}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setIsFavoritesModalOpen(false)}
            aria-label="Close favorites"
            className="w-8 h-8 rounded-full bg-stone-800 hover:bg-stone-700 text-stone-300 hover:text-white flex items-center justify-center transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-4 sm:p-6 space-y-6">
          {!hasFavorites ? (
            <div className="py-14 text-center space-y-3">
              <div className="w-16 h-16 rounded-full bg-stone-100 mx-auto flex items-center justify-center text-stone-300">
                <Heart className="w-8 h-8 stroke-stone-300" />
              </div>
              <h4 className="text-base font-bold text-stone-800">
                {language === 'km' ? 'មិនទាន់មានមុខម្ហូបពេញចិត្តនៅឡើយ' : language === 'zh' ? '暂无收藏的美食或餐厅' : 'No favorites saved yet'}
              </h4>
              <p className="text-xs text-stone-500 max-w-xs mx-auto leading-relaxed">
                {language === 'km'
                  ? 'ចុចលើរូបបេះដូងលើភោជនីយដ្ឋាន ឬមុខម្ហូបណាមួយ ដើម្បីរក្សាទុក!'
                  : language === 'zh'
                  ? '点击任何餐厅或菜品上的心形图标，即可收藏并快捷再次点购！'
                  : 'Tap the heart icon on any restaurant or dish to quickly reorder your top choices!'}
              </p>
              <button
                type="button"
                onClick={() => setIsFavoritesModalOpen(false)}
                className="mt-2 px-4 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-stone-950 font-black text-xs transition-colors cursor-pointer shadow-sm"
              >
                {language === 'km' ? 'ស្វែងរកភោជនីយដ្ឋាន' : language === 'zh' ? '探索精选餐厅' : 'Explore Restaurants'}
              </button>
            </div>
          ) : (
            <>
              {/* Favorite Restaurants */}
              {favoriteRestaurants.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-stone-400">
                    {language === 'km' ? 'ភោជនីយដ្ឋានពេញចិត្ត' : language === 'zh' ? '心选收藏餐厅' : 'Favorite Restaurants'}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {favoriteRestaurants.map(rest => {
                      const locRest = getLocalizedRestaurant(rest, language);
                      return (
                        <div
                          key={rest.id}
                          onClick={() => {
                            soundFx.playTap();
                            setIsFavoritesModalOpen(false);
                            setSelectedRestaurantModal(rest);
                          }}
                          className="p-3 rounded-2xl border border-stone-200 hover:border-amber-400 bg-white hover:bg-amber-50/20 transition-all cursor-pointer flex items-center gap-3 group shadow-2xs"
                        >
                          <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-stone-900">
                            <SafeImage
                              src={rest.coverImage}
                              alt={locRest.name}
                              fallbackType={rest.cuisine}
                              wrapperClassName="w-full h-full"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h5 className="text-xs font-black text-stone-900 group-hover:text-amber-800 truncate">
                              {locRest.name}
                            </h5>
                            <div className="flex items-center gap-2 text-[10px] text-stone-500 mt-1">
                              <span className="flex items-center gap-0.5 text-amber-600 font-bold">
                                <Star className="w-3 h-3 fill-amber-400" />
                                {rest.rating}
                              </span>
                              <span>•</span>
                              <span>{rest.cuisine}</span>
                            </div>
                          </div>
                          <button
                            type="button"
                            onClick={(e) => {
                              e.stopPropagation();
                              soundFx.playTap();
                              toggleFavorite(rest.id, 'restaurant');
                            }}
                            aria-label="Remove from favorites"
                            className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors"
                          >
                            <Heart className="w-4 h-4 fill-rose-500" />
                          </button>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {/* Favorite Dishes */}
              {favoriteDishes.length > 0 && (
                <div className="space-y-3">
                  <h4 className="text-xs font-black uppercase tracking-wider text-stone-400">
                    {language === 'km' ? 'មុខម្ហូបពេញចិត្ត' : language === 'zh' ? '心选收藏菜品' : 'Favorite Dishes'}
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {favoriteDishes.map(dish => {
                      const locDish = getLocalizedDish(dish, language);
                      return (
                        <div
                          key={dish.id}
                          onClick={() => {
                            soundFx.playTap();
                            setIsFavoritesModalOpen(false);
                            setSelectedDishModal(dish);
                          }}
                          className="p-3 rounded-2xl border border-stone-200 hover:border-amber-400 bg-white hover:bg-amber-50/20 transition-all cursor-pointer flex items-center gap-3 group shadow-2xs"
                        >
                          <div className="w-14 h-14 rounded-xl overflow-hidden shrink-0 bg-stone-900">
                            <SafeImage
                              src={dish.image}
                              alt={locDish.name}
                              fallbackType="default"
                              wrapperClassName="w-full h-full"
                              className="w-full h-full object-cover group-hover:scale-105 transition-transform"
                            />
                          </div>
                          <div className="flex-1 min-w-0">
                            <h5 className="text-xs font-black text-stone-900 group-hover:text-amber-800 truncate">
                              {locDish.name}
                            </h5>
                            <span className="text-xs font-black text-amber-600 font-mono tabular-nums mt-0.5 block">
                              {formatCurrency(dish.price)}
                            </span>
                          </div>
                          <div className="flex items-center gap-1">
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                soundFx.playAddToCart();
                                addToCart(dish, 1, [], '');
                              }}
                              aria-label="Add favorite to cart"
                              className="p-1.5 rounded-lg bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold transition-transform active:scale-95"
                              title="Add to Bag"
                            >
                              <Plus className="w-3.5 h-3.5" />
                            </button>
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                soundFx.playTap();
                                toggleFavorite(dish.id, 'dish');
                              }}
                              aria-label="Remove from favorites"
                              className="p-1.5 rounded-lg text-rose-500 hover:bg-rose-50 transition-colors"
                            >
                              <Heart className="w-4 h-4 fill-rose-500" />
                            </button>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>
              )}
            </>
          )}
        </div>
      </motion.div>
    </div>
  );
};
