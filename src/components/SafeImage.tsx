import React, { useState } from 'react';
import { UtensilsCrossed, Flame, Soup, Pizza } from 'lucide-react';

// Curated high-reliability food placeholder images by cuisine
export const FALLBACK_FOOD_IMAGES: Record<string, string> = {
  default: '/images/dishes/tonkotsu_ramen.jpg',
  Japanese: '/images/dishes/tonkotsu_ramen.jpg',
  Italian: '/images/dishes/margherita_pizza.jpg',
  Korean: '/images/dishes/yangnyeom_chicken.jpg',
  American: '/images/dishes/bacon_burger.jpg',
  Mexican: '/images/dishes/birria_tacos.jpg',
  Thai: '/images/dishes/pad_thai.jpg',
  Chinese: '/images/dishes/xiao_long_bao.jpg',
  Indian: '/images/dishes/butter_chicken.jpg',
  Vietnamese: '/images/dishes/beef_pho.jpg',
  Cambodian: '/images/dishes/amok_trey.jpg',
  curry: '/images/dishes/butter_chicken.jpg',
  noodles: '/images/dishes/tonkotsu_ramen.jpg',
  grill: '/images/dishes/beef_skewers.jpg',
  seafood: '/images/dishes/kep_crab_pepper.jpg',
  dessert: '/images/dishes/tiramisu.jpg',
  ramen: '/images/dishes/tonkotsu_ramen.jpg',
  pizza: '/images/dishes/margherita_pizza.jpg',
  burger: '/images/dishes/bacon_burger.jpg',
};

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackType?: keyof typeof FALLBACK_FOOD_IMAGES;
  fallbackSrc?: string;
  wrapperClassName?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  wrapperClassName = '',
  fallbackType = 'default',
  fallbackSrc,
  ...props
}) => {
  const [imgSrc, setImgSrc] = useState<string>(src || fallbackSrc || FALLBACK_FOOD_IMAGES[fallbackType]);
  const [hasError, setHasError] = useState<boolean>(false);
  const [isFatalError, setIsFatalError] = useState<boolean>(false);
  const [isLoaded, setIsLoaded] = useState<boolean>(false);

  // Update src if prop changes
  React.useEffect(() => {
    if (src) {
      setImgSrc(src);
      setHasError(false);
      setIsFatalError(false);
    }
  }, [src]);

  const handleError = () => {
    if (!hasError) {
      setHasError(true);
      const fallback = fallbackSrc || FALLBACK_FOOD_IMAGES[fallbackType] || FALLBACK_FOOD_IMAGES.default;
      setImgSrc(fallback);
    } else {
      // Both original and fallback URL failed (e.g. offline/network blocked)
      setIsFatalError(true);
    }
  };

  if (isFatalError) {
    return (
      <div className={`relative overflow-hidden bg-gradient-to-br from-stone-900 via-stone-850 to-stone-950 flex flex-col items-center justify-center p-3 text-center border border-stone-800 ${wrapperClassName}`}>
        <div className="w-10 h-10 rounded-2xl bg-amber-500/15 flex items-center justify-center text-amber-400 mb-1.5 shadow-inner">
          {fallbackType === 'pizza' ? (
            <Pizza className="w-5 h-5" />
          ) : fallbackType === 'ramen' || fallbackType === 'noodles' ? (
            <Soup className="w-5 h-5" />
          ) : fallbackType === 'grill' ? (
            <Flame className="w-5 h-5" />
          ) : (
            <UtensilsCrossed className="w-5 h-5" />
          )}
        </div>
        <span className="text-[11px] font-bold text-stone-300 truncate max-w-full px-2">
          {alt || 'Artisan Dish'}
        </span>
        <span className="text-[9px] font-semibold text-amber-400/70 uppercase tracking-wider">
          FoodCraft Fresh
        </span>
      </div>
    );
  }

  return (
    <div className={`relative overflow-hidden bg-stone-900 ${wrapperClassName}`}>
      {/* Loading Shimmer Skeleton */}
      {!isLoaded && !hasError && (
        <div className="absolute inset-0 bg-stone-800 animate-pulse flex items-center justify-center z-0">
          <span className="text-amber-500/30 text-[10px] font-mono font-bold tracking-wider">FOODCRAFT</span>
        </div>
      )}
      <img
        src={imgSrc}
        alt={alt || 'Food image'}
        referrerPolicy="no-referrer"
        loading="lazy"
        decoding="async"
        onLoad={() => setIsLoaded(true)}
        onError={handleError}
        className={`${className} ${!isLoaded ? 'opacity-0' : 'opacity-100'} transition-opacity duration-300`}
        {...props}
      />
    </div>
  );
};

