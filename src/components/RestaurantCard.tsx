import React, { useState } from 'react';
import { motion } from 'motion/react';
import { Restaurant } from '../types';
import { useDelivery } from '../context/DeliveryContext';
import { Star, Clock, ShieldCheck, Bike, ChevronRight, Plus, Heart, Check } from 'lucide-react';
import { calculateDistanceKm, formatCurrency } from '../utils/geoUtils';
import { soundFx } from '../utils/audioFx';
import { SafeImage } from './SafeImage';
import { getLocalizedDish, getLocalizedRestaurant } from '../utils/localizedMenu';

interface RestaurantCardProps {
  restaurant: Restaurant;
}

export const RestaurantCard: React.FC<RestaurantCardProps> = ({ restaurant }) => {
  const {
    t,
    language,
    selectedAddress,
    setSelectedRestaurantModal,
    setSelectedDishModal,
    addToCart,
    toggleFavorite,
    isFavorite,
  } = useDelivery();

  const [recentlyAddedId, setRecentlyAddedId] = useState<string | null>(null);
  const favorited = isFavorite(restaurant.id);

  const locRest = getLocalizedRestaurant(restaurant, language);
  const distanceKm = restaurant?.coordinates && selectedAddress?.coordinates
    ? calculateDistanceKm(restaurant.coordinates, selectedAddress.coordinates)
    : 2.1;

  const handleOpenRestaurant = () => {
    soundFx.playTap();
    setSelectedRestaurantModal(restaurant);
  };

  const handleQuickAddDish = (e: React.MouseEvent, dish: Restaurant['menu'][number]) => {
    e.stopPropagation();
    soundFx.playAddToCart();
    addToCart(dish, 1, [], '');
    setRecentlyAddedId(dish.id);
    window.setTimeout(() => {
      setRecentlyAddedId(prev => (prev === dish.id ? null : prev));
    }, 950);
  };

  return (
    <motion.div
      id={`restaurant-card-${restaurant.id}`}
      whileHover={{ y: -6 }}
      transition={{ type: 'spring', stiffness: 350, damping: 25 }}
      className="group bg-white rounded-3xl overflow-hidden border border-stone-200 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between"
    >
      {/* Cover Image & Badges */}
      <div
        className="relative h-52 w-full overflow-hidden cursor-pointer bg-stone-900"
        onClick={handleOpenRestaurant}
      >
        <SafeImage
          src={restaurant.coverImage}
          alt={restaurant.name}
          fallbackType={restaurant.cuisine}
          wrapperClassName="w-full h-full"
          className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-700 ease-out"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-stone-950/80 via-stone-950/10 to-transparent pointer-events-none" />

        {/* Top Left Delivery Badge */}
        <div className="absolute top-3.5 left-3.5 flex items-center gap-1.5 z-10">
          {restaurant.deliveryFee === 0 ? (
            <span className="px-3 py-1 rounded-xl bg-emerald-500 text-white text-[11px] font-black uppercase tracking-wider shadow-lg">
              {t.freeDelivery}
            </span>
          ) : (
            <span className="px-3 py-1 rounded-xl bg-stone-950/85 backdrop-blur-md text-amber-300 text-[11px] font-bold shadow-lg flex items-center gap-1 border border-white/10 tabular-nums">
              <Bike className="w-3.5 h-3.5" />
              {formatCurrency(restaurant.deliveryFee)} Express
            </span>
          )}
        </div>

        {/* Top Right Favorite Toggle */}
        <motion.button
          type="button"
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
          onClick={e => {
            e.stopPropagation();
            toggleFavorite(restaurant.id, 'restaurant');
          }}
          title={favorited ? 'Remove from Favorites' : 'Save to Favorites'}
          aria-label={favorited ? `Remove ${locRest.name} from Favorites` : `Save ${locRest.name} to Favorites`}
          className={`absolute top-3.5 right-3.5 z-10 w-9 h-9 rounded-full flex items-center justify-center backdrop-blur-md shadow-lg transition-colors cursor-pointer ${
            favorited
              ? 'bg-rose-500 text-white'
              : 'bg-stone-950/75 hover:bg-rose-500 text-white border border-white/15'
          }`}
        >
          <Heart className={`w-4 h-4 ${favorited ? 'fill-white' : ''}`} />
        </motion.button>

        {/* ETA & Distance Pill (Bottom-right inside cover) */}
        <div className="absolute bottom-3.5 right-3.5 flex items-center gap-2 bg-stone-950/90 backdrop-blur-md px-3.5 py-1.5 rounded-xl text-white text-xs font-black shadow-lg border border-white/10 z-10 tabular-nums">
          <Clock className="w-3.5 h-3.5 text-amber-400" />
          <span>{restaurant.deliveryTimeMin}-{restaurant.deliveryTimeMax} {t.mins}</span>
          <span className="text-stone-500">•</span>
          <span className="text-stone-300">{distanceKm} km</span>
        </div>
      </div>

      {/* Main Details Body */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Title & Rating */}
        <div
          className="flex items-start justify-between gap-2 cursor-pointer"
          onClick={handleOpenRestaurant}
        >
          <div className="min-w-0">
            <h3 className="text-lg font-black text-stone-900 font-display group-hover:text-amber-600 transition-colors truncate">
              {locRest.name}
            </h3>
            <p className="text-xs text-stone-500 line-clamp-1 mt-0.5">{locRest.tagline}</p>
          </div>

          <div className="flex items-center gap-1 bg-amber-50 border border-amber-200 px-2.5 py-1 rounded-xl shrink-0 tabular-nums">
            <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
            <span className="text-xs font-black text-amber-900">{restaurant.rating}</span>
            <span className="text-[10px] text-amber-700 font-bold">({restaurant.reviewCount})</span>
          </div>
        </div>

        {/* Hygiene & Tags Meta */}
        <div className="flex items-center gap-3 my-3 text-xs text-stone-500 tabular-nums">
          <span className="font-bold text-stone-800">{locRest.cuisine}</span>
          <span>•</span>
          <span className="font-bold text-stone-800">{restaurant.priceRange}</span>
          <span>•</span>
          <span className="flex items-center gap-1 text-emerald-700 font-bold">
            <ShieldCheck className="w-3.5 h-3.5" />
            {restaurant.hygieneScore}% {t.hygieneGrade}
          </span>
        </div>

        {/* Popular Dish Snippet Previews */}
        <div className="mt-2 pt-3 border-t border-stone-100 space-y-2">
          <span className="text-[11px] font-black text-stone-400 uppercase tracking-wider">
            {t.featuredDishes}
          </span>
          <div className="space-y-1.5">
            {(restaurant.menu || []).slice(0, 2).map(dish => {
              const locDish = getLocalizedDish(dish, language);
              const isJustAdded = recentlyAddedId === dish.id;

              return (
                <div
                  key={dish.id}
                  id={`dish-preview-${dish.id}`}
                  onClick={() => {
                    soundFx.playTap();
                    setSelectedDishModal(dish);
                  }}
                  className="flex items-center justify-between p-2 rounded-2xl bg-stone-50 hover:bg-amber-50/80 border border-stone-100 hover:border-amber-200 transition-all cursor-pointer group/dish"
                >
                  <div className="flex items-center gap-2.5 overflow-hidden">
                    <div className="w-10 h-10 rounded-xl overflow-hidden shrink-0 bg-stone-200">
                      <SafeImage
                        src={dish.image}
                        alt={locDish.name}
                        fallbackType={restaurant.cuisine}
                        wrapperClassName="w-full h-full"
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="overflow-hidden">
                      <p className="text-xs font-bold text-stone-800 truncate group-hover/dish:text-amber-800">
                        {locDish.name}
                      </p>
                      <p className="text-[11px] text-stone-500 font-mono font-semibold tabular-nums">
                        {formatCurrency(dish.price)}
                      </p>
                    </div>
                  </div>

                  <motion.button
                    type="button"
                    whileTap={{ scale: 0.88 }}
                    onClick={e => handleQuickAddDish(e, dish)}
                    className={`w-7 h-7 rounded-xl border flex items-center justify-center transition-all shadow-2xs shrink-0 ml-2 cursor-pointer ${
                      isJustAdded
                        ? 'bg-emerald-500 border-emerald-500 text-white'
                        : 'bg-white hover:bg-amber-500 hover:text-stone-950 hover:border-amber-500 border-stone-200 text-stone-700'
                    }`}
                    title={isJustAdded ? 'Added to Bag' : t.addDish}
                    aria-label={`Quick add ${locDish.name} to bag`}
                  >
                    {isJustAdded ? <Check className="w-3.5 h-3.5 stroke-[3]" /> : <Plus className="w-3.5 h-3.5" />}
                  </motion.button>
                </div>
              );
            })}
          </div>
        </div>

        {/* View Full Menu CTA Button */}
        <motion.button
          type="button"
          id={`btn-view-menu-${restaurant.id}`}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.98 }}
          onClick={handleOpenRestaurant}
          className="mt-4 w-full py-2.5 px-4 rounded-2xl bg-stone-100 hover:bg-stone-950 hover:text-white text-stone-900 font-black text-xs flex items-center justify-center gap-1.5 transition-all cursor-pointer"
        >
          <span>{t.viewMenu}</span>
          <ChevronRight className="w-4 h-4" />
        </motion.button>
      </div>
    </motion.div>
  );
};
