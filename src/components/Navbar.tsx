import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { useDelivery } from '../context/DeliveryContext';
import {
  MapPin,
  ShoppingBag,
  History,
  Navigation,
  Sparkles,
  ChevronDown,
  Volume2,
  VolumeX,
  Check,
  Heart,
  Radio,
  Search,
  X,
} from 'lucide-react';
import { formatCurrency } from '../utils/geoUtils';
import { soundFx } from '../utils/audioFx';
import { Language } from '../utils/translations';
import { getLocalizedDish } from '../utils/localizedMenu';

export const Navbar: React.FC = () => {
  const {
    language,
    setLanguage,
    t,
    restaurants,
    selectedAddress,
    setIsAddressModalOpen,
    cartCount,
    cartSubtotal,
    setIsCartOpen,
    activeOrder,
    setIsTrackingModalOpen,
    setIsHistoryModalOpen,
    orders,
    favorites,
    setIsFavoritesModalOpen,
    setIsAiModalOpen,
    setSelectedDishModal,
    searchQuery,
    setSearchQuery,
    setSelectedCuisine,
  } = useDelivery();

  const [soundEnabled, setSoundEnabled] = useState(soundFx.isEnabled());
  const [isLangMenuOpen, setIsLangMenuOpen] = useState(false);
  const [isSearchFocused, setIsSearchFocused] = useState(false);
  const langMenuRef = useRef<HTMLDivElement>(null);
  const searchContainerRef = useRef<HTMLDivElement>(null);
  const searchInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (langMenuRef.current && !langMenuRef.current.contains(event.target as Node)) {
        setIsLangMenuOpen(false);
      }
      if (searchContainerRef.current && !searchContainerRef.current.contains(event.target as Node)) {
        setIsSearchFocused(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (
        event.key === '/' &&
        document.activeElement?.tagName !== 'INPUT' &&
        document.activeElement?.tagName !== 'TEXTAREA'
      ) {
        event.preventDefault();
        searchInputRef.current?.focus();
        setIsSearchFocused(true);
      } else if (event.key === 'Escape') {
        setIsSearchFocused(false);
        setIsLangMenuOpen(false);
        searchInputRef.current?.blur();
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleToggleSound = () => {
    const next = soundFx.toggleSound();
    setSoundEnabled(next);
  };

  const handleSelectLanguage = (lang: Language) => {
    if (lang === 'km') {
      soundFx.playGoldDing();
    } else {
      soundFx.playPop();
    }
    setLanguage(lang);
    setIsLangMenuOpen(false);
  };

  const isLiveDelivering =
    activeOrder && activeOrder.status !== 'delivered' && activeOrder.status !== 'cancelled';

  // Live matching dishes for instant dropdown
  const searchResultsDishes = React.useMemo(() => {
    const q = searchQuery.toLowerCase().trim();
    if (!q) return [];
    const allDishes = (restaurants || []).flatMap(r =>
      (r.menu || []).map(d => ({ ...d, restaurantName: r.name, restaurant: r }))
    );
    return allDishes
      .filter(d => {
        const loc = getLocalizedDish(d, language);
        return (
          d.name.toLowerCase().includes(q) ||
          loc.name.toLowerCase().includes(q) ||
          d.description.toLowerCase().includes(q) ||
          loc.description.toLowerCase().includes(q) ||
          d.category.toLowerCase().includes(q) ||
          loc.category.toLowerCase().includes(q)
        );
      })
      .slice(0, 5);
  }, [restaurants, searchQuery, language]);

  const quickSearchShortcuts = [
    'Fish Amok',
    'Beef Lok Lak',
    'Tonkotsu Ramen',
    'Margherita Pizza',
    'Banh Mi',
    'Wagyu Burger',
    'Birria Tacos',
    'Desserts',
  ];

  return (
    <header className="sticky top-0 z-30 bg-stone-950/95 backdrop-blur-xl border-b border-stone-800 shadow-xl text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20 gap-3 lg:gap-4">
          
          {/* Zone 1: Brand Wordmark & Emblem */}
          <div className="flex items-center gap-3 shrink-0">
            <motion.a
              href="#top"
              id="brand-logo"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              onClick={e => {
                e.preventDefault();
                soundFx.playTap();
                setSearchQuery('');
                setSelectedCuisine('All');
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="flex items-center gap-2.5 sm:gap-3 group cursor-pointer"
            >
              <div className="w-10 h-10 sm:w-11 sm:h-11 rounded-2xl bg-gradient-to-tr from-amber-500 via-orange-500 to-amber-400 flex items-center justify-center text-stone-950 shadow-lg shadow-amber-500/25 group-hover:shadow-amber-500/50 transition-all shrink-0">
                <Navigation className="w-5 h-5 sm:w-6 sm:h-6 rotate-45" />
              </div>
              <div className="flex flex-col">
                <span className="text-xl sm:text-2xl font-black tracking-tight font-display bg-gradient-to-r from-white via-stone-100 to-amber-400 bg-clip-text text-transparent">
                  FoodCraft
                </span>
                <span className="text-[10px] sm:text-[11px] font-bold tracking-wider uppercase text-amber-400">
                  {t.brandSubtitle}
                </span>
              </div>
            </motion.a>
          </div>

          {/* Zone 2: Delivery Location & Search Bar */}
          <div className="flex-1 flex items-center justify-center gap-2 max-w-2xl mx-auto">
            
            {/* Delivery Address Pill */}
            <motion.button
              id="btn-address-picker"
              whileHover={{ scale: 1.02, borderColor: 'rgb(245 158 11 / 0.5)' }}
              whileTap={{ scale: 0.98 }}
              onClick={() => {
                soundFx.playTap();
                setIsAddressModalOpen(true);
              }}
              className="hidden md:flex items-center gap-2.5 px-3 py-2 rounded-2xl bg-stone-900/90 hover:bg-stone-850 border border-stone-800 hover:border-amber-500/40 text-stone-200 transition-all cursor-pointer text-left shadow-inner shrink-0 group max-w-[210px]"
            >
              <div className="w-7 h-7 rounded-xl bg-amber-500/15 group-hover:bg-amber-500/25 flex items-center justify-center text-amber-400 transition-colors shrink-0">
                <MapPin className="w-3.5 h-3.5" />
              </div>
              <div className="flex flex-col min-w-0 pr-1">
                <span className="text-[9px] font-extrabold text-amber-400/90 uppercase tracking-widest leading-none">
                  {t.deliverTo}
                </span>
                <span className="text-xs font-bold text-white truncate mt-0.5">
                  {selectedAddress?.name || t.deliverTo}
                </span>
              </div>
              <ChevronDown className="w-3.5 h-3.5 text-stone-400 group-hover:text-amber-400 shrink-0 transition-colors" />
            </motion.button>

            {/* Interactive Search Bar Option */}
            <div className="relative flex-1 max-w-md w-full" ref={searchContainerRef}>
              <div className="relative flex items-center">
                <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-stone-400 pointer-events-none" />
                <input
                  ref={searchInputRef}
                  id="navbar-search-input"
                  type="text"
                  value={searchQuery}
                  onFocus={() => setIsSearchFocused(true)}
                  onChange={e => setSearchQuery(e.target.value)}
                  onKeyDown={e => {
                    if (e.key === 'Enter') {
                      setIsSearchFocused(false);
                    }
                  }}
                  placeholder={t.searchPlaceholder}
                  className="w-full pl-10 pr-10 py-2 rounded-2xl bg-stone-900/90 hover:bg-stone-900 border border-stone-800 focus:border-amber-500/60 focus:bg-stone-900 text-xs sm:text-sm text-white placeholder-stone-400 focus:outline-hidden transition-all shadow-inner"
                />
                {searchQuery ? (
                  <button
                    type="button"
                    aria-label="Clear search"
                    onClick={() => {
                      soundFx.playTap();
                      setSearchQuery('');
                    }}
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-stone-400 hover:text-white p-1 cursor-pointer transition-colors"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <kbd className="hidden lg:inline-flex items-center justify-center absolute right-3 top-1/2 -translate-y-1/2 px-1.5 py-0.5 rounded bg-stone-800 border border-stone-700 text-[10px] font-mono text-stone-400 pointer-events-none">
                    /
                  </kbd>
                )}
              </div>

              {/* Instant Search Suggestions & Results Popover */}
              <AnimatePresence>
                {isSearchFocused && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.98 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.98 }}
                    transition={{ duration: 0.15 }}
                    className="absolute left-0 right-0 mt-2 p-3 rounded-2xl bg-stone-900 border border-stone-700 shadow-2xl z-50 text-xs space-y-3"
                  >
                    {/* Quick Shortcuts */}
                    <div>
                      <span className="text-[10px] font-black uppercase tracking-wider text-amber-400/90 block mb-1.5">
                        {language === 'km' ? 'មុខម្ហូបពេញនិយម' : language === 'zh' ? '热门推荐' : 'Popular Searches'}
                      </span>
                      <div className="flex flex-wrap gap-1.5">
                        {quickSearchShortcuts.map((chip, idx) => (
                          <button
                            key={idx}
                            type="button"
                            onMouseDown={e => {
                              e.preventDefault();
                              soundFx.playTap();
                              setSearchQuery(chip);
                              setIsSearchFocused(false);
                            }}
                            className="px-2.5 py-1 rounded-lg bg-stone-800 hover:bg-amber-500/20 text-stone-300 hover:text-amber-300 transition-colors cursor-pointer text-[11px]"
                          >
                            {chip}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Instant Matching Dishes List */}
                    {searchResultsDishes.length > 0 && (
                      <div className="pt-2 border-t border-stone-800">
                        <span className="text-[10px] font-black uppercase tracking-wider text-stone-400 block mb-1.5">
                          {language === 'km' ? 'មុខម្ហូបដែលត្រូវគ្នា' : language === 'zh' ? '匹配菜品' : 'Matching Dishes'}
                        </span>
                        <div className="space-y-1">
                          {searchResultsDishes.map(dish => {
                            const loc = getLocalizedDish(dish, language);
                            return (
                              <div
                                key={dish.id}
                                onMouseDown={e => {
                                  e.preventDefault();
                                  soundFx.playTap();
                                  setSelectedDishModal(dish);
                                  setIsSearchFocused(false);
                                }}
                                className="p-1.5 rounded-xl hover:bg-stone-800 flex items-center justify-between gap-2.5 cursor-pointer group transition-colors"
                              >
                                <div className="flex items-center gap-2.5 min-w-0">
                                  <div className="w-8 h-8 rounded-lg overflow-hidden bg-stone-800 shrink-0">
                                    <img src={dish.image} alt={loc.name} className="w-full h-full object-cover" />
                                  </div>
                                  <div className="min-w-0">
                                    <p className="text-xs font-bold text-white group-hover:text-amber-300 truncate transition-colors">
                                      {loc.name}
                                    </p>
                                    <span className="text-[10px] text-stone-400 truncate block">
                                      {dish.restaurantName}
                                    </span>
                                  </div>
                                </div>
                                <span className="text-xs font-mono font-black text-amber-400 shrink-0">
                                  {formatCurrency(dish.price)}
                                </span>
                              </div>
                            );
                          })}
                        </div>
                      </div>
                    )}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </div>

          {/* Zone 3: Actions, Language Switcher & Bag (Group Order Removed) */}
          <div className="flex items-center gap-2 sm:gap-2.5 shrink-0">
            
            {/* AI Assistant Button (visible across all screen sizes) */}
            <motion.button
              type="button"
              id="btn-ai-sommelier"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                soundFx.playTap();
                setIsAiModalOpen(true);
              }}
              title="AI Sommelier & Food Matcher"
              aria-label="Open AI Sommelier"
              className="flex items-center gap-1.5 p-2.5 lg:px-3 lg:py-2 rounded-xl bg-amber-500/15 hover:bg-amber-500/25 text-amber-300 border border-amber-500/35 text-xs font-bold transition-all cursor-pointer shadow-xs shrink-0"
            >
              <Sparkles className="w-4 h-4 lg:w-3.5 lg:h-3.5 text-amber-400" />
              <span className="hidden lg:inline whitespace-nowrap">{t.aiAssistant}</span>
            </motion.button>

            {/* Favorites Button */}
            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                soundFx.playTap();
                setIsFavoritesModalOpen(true);
              }}
              title={t.favorites}
              className="relative p-2.5 rounded-xl text-stone-300 hover:text-rose-400 hover:bg-stone-850 transition-all cursor-pointer border border-stone-800"
            >
              <Heart className={`w-4 h-4 ${favorites.length > 0 ? 'fill-rose-500 text-rose-500' : ''}`} />
              {favorites.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-white text-[9px] font-black flex items-center justify-center">
                  {favorites.length}
                </span>
              )}
            </motion.button>

            {/* Language Switcher Dropdown */}
            <div className="relative" ref={langMenuRef}>
              <motion.button
                id="btn-language-switcher"
                type="button"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  soundFx.playTap();
                  setIsLangMenuOpen(!isLangMenuOpen);
                }}
                className="flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-bold border border-stone-800 bg-stone-900 hover:bg-stone-850 text-stone-200 hover:text-white transition-all cursor-pointer"
                title="Switch Language / ប្តូរភាសា"
              >
                <span className="text-sm leading-none">
                  {language === 'km' ? '🇰🇭' : language === 'zh' ? '🇨🇳' : '🇬🇧'}
                </span>
                <span className="font-sans font-bold hidden sm:inline">
                  {language === 'km' ? 'ភាសាខ្មែរ' : language === 'zh' ? '中文' : 'EN'}
                </span>
                <ChevronDown className={`w-3.5 h-3.5 text-stone-400 transition-transform duration-200 ${isLangMenuOpen ? 'rotate-180' : ''}`} />
              </motion.button>

              <AnimatePresence>
                {isLangMenuOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8, scale: 0.95 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 5, scale: 0.95 }}
                    transition={{ duration: 0.15, ease: 'easeOut' }}
                    className="absolute right-0 mt-2 w-52 rounded-2xl bg-stone-900 border border-stone-700 shadow-2xl p-1.5 z-50 overflow-hidden"
                  >
                    <div className="px-3 py-1.5 text-[10px] font-black uppercase tracking-wider text-stone-400 border-b border-stone-800">
                      {t.language}
                    </div>

                    <button
                      type="button"
                      id="lang-opt-en"
                      onClick={() => handleSelectLanguage('en')}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all text-left cursor-pointer ${
                        language === 'en'
                          ? 'bg-amber-500 text-stone-950 font-black'
                          : 'text-stone-300 hover:bg-stone-800 hover:text-white'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-base">🇬🇧</span>
                        <span>English (EN)</span>
                      </span>
                      {language === 'en' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>

                    <button
                      type="button"
                      id="lang-opt-km"
                      onClick={() => handleSelectLanguage('km')}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all text-left mt-1 cursor-pointer ${
                        language === 'km'
                          ? 'bg-amber-500 text-stone-950 font-black shadow-md shadow-amber-500/20'
                          : 'text-stone-300 hover:bg-stone-800 hover:text-amber-300'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-base">🇰🇭</span>
                        <span>ភាសាខ្មែរ (Khmer)</span>
                      </span>
                      {language === 'km' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>

                    <button
                      type="button"
                      id="lang-opt-zh"
                      onClick={() => handleSelectLanguage('zh')}
                      className={`w-full flex items-center justify-between px-3 py-2 rounded-xl text-xs font-bold transition-all text-left mt-1 cursor-pointer ${
                        language === 'zh'
                          ? 'bg-amber-500 text-stone-950 font-black shadow-md shadow-amber-500/20'
                          : 'text-stone-300 hover:bg-stone-800 hover:text-amber-300'
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <span className="text-base">🇨🇳</span>
                        <span>中文 (Mandarin)</span>
                      </span>
                      {language === 'zh' && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Audio Sound FX Toggle */}
            <button
              id="btn-sound-toggle"
              type="button"
              onClick={handleToggleSound}
              title={soundEnabled ? t.soundOn : t.soundOff}
              className="p-2.5 rounded-xl bg-stone-900 hover:bg-stone-850 text-stone-300 hover:text-amber-400 border border-stone-800 transition-colors cursor-pointer"
            >
              {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4 text-stone-500" />}
            </button>

            {/* Live GPS Active Order Indicator Button */}
            {isLiveDelivering && (
              <motion.button
                id="btn-active-tracking"
                whileHover={{ scale: 1.03 }}
                whileTap={{ scale: 0.97 }}
                onClick={() => {
                  soundFx.playTap();
                  setIsTrackingModalOpen(true);
                }}
                className="flex items-center gap-2 px-3 py-2 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 text-stone-950 font-black text-xs shadow-lg shadow-amber-500/30 hover:brightness-110 transition-all cursor-pointer"
              >
                <Radio className="w-4 h-4 animate-pulse text-stone-950" />
                <span className="hidden sm:inline">{t.tracking}</span>
                <span className="bg-stone-950/20 text-stone-950 px-1.5 py-0.5 rounded-md text-[10px] uppercase font-black tracking-wider">
                  GPS
                </span>
              </motion.button>
            )}

            {/* Order History Button */}
            <motion.button
              id="btn-order-history"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => {
                soundFx.playTap();
                setIsHistoryModalOpen(true);
              }}
              title={t.history}
              className="relative p-2.5 rounded-xl text-stone-300 hover:text-white hover:bg-stone-850 transition-all cursor-pointer border border-stone-800"
            >
              <History className="w-4 h-4" />
              {orders.length > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-amber-500 text-stone-950 text-[10px] font-extrabold flex items-center justify-center shadow-xs">
                  {orders.length}
                </span>
              )}
            </motion.button>

            {/* Shopping Bag Button with Live Counter and Subtotal */}
            <motion.button
              id="btn-open-cart"
              whileHover={{ scale: 1.03 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => {
                soundFx.playTap();
                setIsCartOpen(true);
              }}
              className="flex items-center gap-2.5 px-3.5 sm:px-4 py-2.5 rounded-2xl bg-gradient-to-r from-amber-500 to-amber-400 hover:from-amber-400 hover:to-amber-300 text-stone-950 font-extrabold text-sm shadow-lg shadow-amber-500/25 transition-all cursor-pointer"
            >
              <div className="relative">
                <ShoppingBag className="w-4 h-4 text-stone-950" />
                {cartCount > 0 && (
                  <motion.span
                    initial={{ scale: 0 }}
                    animate={{ scale: [1, 1.25, 1] }}
                    className="absolute -top-2 -right-2.5 px-1.5 py-0.2 rounded-full bg-stone-950 text-amber-400 text-[10px] font-black"
                  >
                    {cartCount}
                  </motion.span>
                )}
              </div>
              <span className="hidden sm:inline font-bold">{t.bag}</span>
              <span className="text-stone-950 font-black border-l border-stone-950/20 pl-2 font-mono tabular-nums">
                {formatCurrency(cartSubtotal)}
              </span>
            </motion.button>

          </div>
        </div>

        {/* Mobile Delivery Address Bar (< md) */}
        <div className="md:hidden pb-2.5">
          <button
            type="button"
            onClick={() => {
              soundFx.playTap();
              setIsAddressModalOpen(true);
            }}
            className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-xl bg-stone-900/90 border border-stone-800 text-xs text-stone-200 cursor-pointer"
          >
            <span className="flex items-center gap-2 min-w-0">
              <MapPin className="w-3.5 h-3.5 text-amber-400 shrink-0" />
              <span className="text-amber-400 font-bold uppercase tracking-wider text-[10px] shrink-0">
                {t.deliverTo}:
              </span>
              <span className="font-semibold text-white truncate">
                {selectedAddress?.name || t.deliverTo}
              </span>
            </span>
            <ChevronDown className="w-3.5 h-3.5 text-stone-400 shrink-0" />
          </button>
        </div>
      </div>
    </header>
  );
};
