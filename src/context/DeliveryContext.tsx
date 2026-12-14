import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react';
import confetti from 'canvas-confetti';
import {
  Restaurant,
  MenuItem,
  CartItem,
  SelectedOptionItem,
  Order,
  OrderStatus,
  AddressPreset,
  PromoCode,
  PaymentMethodType,
  PaymentDetails,
  OrderReview,
  ChatMessage,
  TimelineEvent,
  DriverInfo,
  ToastMessage,
  FavoriteItem,
  GroupOrderState,
} from '../types';
import { ADDRESS_PRESETS, PROMO_CODES, MOCK_DRIVERS, RESTAURANTS } from '../data/mockData';
import { calculateDistanceKm, calculateBearingDegrees, generateRouteWaypoints } from '../utils/geoUtils';
import { Language, Translations, TRANSLATIONS } from '../utils/translations';
import { validateAndCalculatePromo } from '../utils/promoHelper';
import { soundFx } from '../utils/audioFx';

interface DeliveryContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: Translations;
  restaurants: Restaurant[];
  updateMenuItem: (dishId: string, updatedDish: Partial<MenuItem>) => void;
  addMenuItem: (restaurantId: string, newItem: MenuItem) => void;
  selectedAddress: AddressPreset;
  setSelectedAddress: (addr: AddressPreset) => void;
  setUserCurrentGPS: (coords: { lat: number; lng: number; address: string }) => void;
  cart: CartItem[];
  addToCart: (menuItem: MenuItem, quantity: number, options: SelectedOptionItem[], instructions?: string) => void;
  updateCartQuantity: (cartItemId: string, delta: number) => void;
  removeFromCart: (cartItemId: string) => void;
  clearCart: () => void;
  cartSubtotal: number;
  cartCount: number;
  appliedPromo: PromoCode | null;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  tipAmount: number;
  setTipAmount: (tip: number) => void;
  deliveryNotes: string;
  setDeliveryNotes: (notes: string) => void;
  orders: Order[];
  activeOrderId: string | null;
  setActiveOrderId: (id: string | null) => void;
  activeOrder: Order | undefined;
  createOrder: (paymentMethod: PaymentMethodType, cardLast4?: string, cardBrand?: 'visa' | 'mastercard' | 'amex') => Promise<Order>;
  cancelOrder: (orderId: string) => void;
  sendChatMessage: (orderId: string, text: string) => void;
  setOrderSimulationSpeed: (orderId: string, speed: number) => void;
  submitOrderReview: (orderId: string, review: OrderReview) => void;
  jumpOrderToDelivered: (orderId: string) => void;
  setOrderStage: (orderId: string, status: OrderStatus) => void;
  scrubOrderWaypoint: (orderId: string, waypointIndex: number) => void;
  driveCourierManual: (orderId: string, direction: 'forward' | 'backward' | 'left' | 'right' | 'boost') => void;
  triggerSimulatedEvent: (orderId: string, eventType: 'traffic' | 'doorbell' | 'proof_photo' | 'extra_tip') => void;
  isSimulationPaused: boolean;
  setIsSimulationPaused: React.Dispatch<React.SetStateAction<boolean>>;
  // UI Modals state
  isCartOpen: boolean;
  setIsCartOpen: (open: boolean) => void;
  isCheckoutOpen: boolean;
  setIsCheckoutOpen: (open: boolean) => void;
  selectedRestaurantModal: Restaurant | null;
  setSelectedRestaurantModal: (rest: Restaurant | null) => void;
  selectedDishModal: MenuItem | null;
  setSelectedDishModal: (dish: MenuItem | null) => void;
  dishModalError: string | null;
  setDishModalError: (error: string | null) => void;
  fetchDishDetails: (dishId: string) => Promise<{ dish: MenuItem | null; error?: string }>;
  openDishById: (dishId: string) => Promise<void>;
  validateDishRecord: (dish: any) => { isValid: boolean; reason?: string };
  foodToEdit: MenuItem | null;
  setFoodToEdit: (dish: MenuItem | null) => void;
  isFoodEditorOpen: boolean;
  setIsFoodEditorOpen: (open: boolean) => void;
  isAddressModalOpen: boolean;
  setIsAddressModalOpen: (open: boolean) => void;
  isHistoryModalOpen: boolean;
  setIsHistoryModalOpen: (open: boolean) => void;
  isTrackingModalOpen: boolean;
  setIsTrackingModalOpen: (open: boolean) => void;
  // New Modals & Features
  toasts: ToastMessage[];
  addToast: (toast: ToastMessage) => void;
  dismissToast: (id: string) => void;
  favorites: FavoriteItem[];
  toggleFavorite: (id: string, type: 'restaurant' | 'dish') => void;
  isFavorite: (id: string) => boolean;
  isFavoritesModalOpen: boolean;
  setIsFavoritesModalOpen: (open: boolean) => void;
  isAiModalOpen: boolean;
  setIsAiModalOpen: (open: boolean) => void;
  isGroupOrderModalOpen: boolean;
  setIsGroupOrderModalOpen: (open: boolean) => void;
  groupOrder: GroupOrderState;
  startGroupOrder: () => void;
  simulateFriendJoinAndAdd: (friendChoice: string) => void;
  loyaltyPoints: number;
  addLoyaltyPoints: (pts: number) => void;
  // Filtering & Search
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedCuisine: string;
  setSelectedCuisine: (cuisine: string) => void;
  selectedDietary: string[];
  toggleDietary: (diet: string) => void;
  sortBy: 'recommended' | 'rating' | 'fastest' | 'price';
  setSortBy: (sort: 'recommended' | 'rating' | 'fastest' | 'price') => void;
  priceFilter: string | null;
  setPriceFilter: (p: string | null) => void;
  minRating: number;
  setMinRating: (r: number) => void;
  maxDeliveryTime: number;
  setMaxDeliveryTime: (t: number) => void;
  michelinSelectedOnly: boolean;
  setMichelinSelectedOnly: (m: boolean) => void;
  promoAvailableOnly: boolean;
  setPromoAvailableOnly: (p: boolean) => void;
  cartCalculation: {
    subtotal: number;
    tax: number;
    deliveryFee: number;
    serviceFee: number;
    discount: number;
    tip: number;
    total: number;
  };
  reorderPastOrder: (order: Order) => void;
}

/**
 * Validation check for dish records to ensure they are complete and valid.
 * Missing or incomplete dish records trigger a friendly error UI instead of an empty screen.
 */
export const validateDishRecord = (dish: any): { isValid: boolean; reason?: string } => {
  if (!dish || typeof dish !== 'object') {
    return { isValid: false, reason: 'Dish record is missing or not provided.' };
  }
  if (!dish.id || typeof dish.id !== 'string' || !dish.id.trim()) {
    return { isValid: false, reason: 'Dish identifier is missing or incomplete.' };
  }
  if (!dish.name || typeof dish.name !== 'string' || !dish.name.trim()) {
    return { isValid: false, reason: 'Dish name is missing or incomplete.' };
  }
  if (dish.price === undefined || dish.price === null || typeof dish.price !== 'number' || isNaN(dish.price) || dish.price <= 0) {
    return { isValid: false, reason: 'Dish pricing information is invalid or missing.' };
  }
  return { isValid: true };
};

const DeliveryContext = createContext<DeliveryContextType | undefined>(undefined);

const LOCAL_STORAGE_ORDERS_KEY = 'foodcraft_orders_v1';
const LOCAL_STORAGE_CART_KEY = 'foodcraft_cart_v1';
const LOCAL_STORAGE_RESTAURANTS_KEY = 'foodcraft_restaurants_v5';
const LOCAL_STORAGE_LANG_KEY = 'foodcraft_lang_v1';
const LOCAL_STORAGE_FAVORITES_KEY = 'foodcraft_favorites_v1';
const LOCAL_STORAGE_LOYALTY_KEY = 'foodcraft_loyalty_v1';

export const DeliveryProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_LANG_KEY);
      return (saved === 'km' || saved === 'en' || saved === 'zh') ? (saved as Language) : 'en';
    } catch {
      return 'en';
    }
  });

  const setLanguage = useCallback((newLang: Language) => {
    setLanguageState(newLang);
    try {
      localStorage.setItem(LOCAL_STORAGE_LANG_KEY, newLang);
      document.documentElement.lang = newLang;
    } catch {
      // ignore
    }
  }, []);

  const t = useMemo(() => TRANSLATIONS[language] || TRANSLATIONS.en, [language]);

  const [restaurants, setRestaurants] = useState<Restaurant[]>(() => {
    try {
      // First check if v5 already exists
      let saved = localStorage.getItem(LOCAL_STORAGE_RESTAURANTS_KEY);
      if (!saved) {
        // Clear older caches to ensure newly configured flavor profiles and authentic dishes are loaded
        localStorage.removeItem('foodcraft_restaurants_v1');
        localStorage.removeItem('foodcraft_restaurants_v2');
        localStorage.removeItem('foodcraft_restaurants_v3');
        localStorage.removeItem('foodcraft_restaurants_v4');
        return RESTAURANTS;
      }
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed) || parsed.length === 0) return RESTAURANTS;

      // Build lookup for default dishes and covers to guarantee authentic images
      const defaultDishMap = new Map<string, string>();
      const defaultCoverMap = new Map<string, { cover: string; logo: string }>();
      RESTAURANTS.forEach(r => {
        defaultCoverMap.set(r.id, { cover: r.coverImage, logo: r.logoImage });
        (r.menu || []).forEach(d => {
          defaultDishMap.set(d.id, d.image);
        });
      });

      return parsed.map(r => {
        const defCovers = defaultCoverMap.get(r.id);
        const coverImage = (defCovers && (!r.coverImage || r.coverImage.includes('unsplash.com')))
          ? defCovers.cover
          : (r.coverImage || defCovers?.cover || '');
        const logoImage = (defCovers && (!r.logoImage || r.logoImage.includes('unsplash.com')))
          ? defCovers.logo
          : (r.logoImage || defCovers?.logo || '');

        return {
          ...r,
          name: r.name || 'Gourmet Restaurant',
          coverImage,
          logoImage,
          tags: Array.isArray(r.tags) ? r.tags : [],
          categories: Array.isArray(r.categories) ? r.categories : [],
          menu: Array.isArray(r.menu)
            ? r.menu.map(d => {
                const defImg = defaultDishMap.get(d?.id);
                // Upgrade default dish to authentic photo if still using unsplash
                const image = (defImg && (!d.image || d.image.includes('unsplash.com')))
                  ? defImg
                  : (d.image || defImg || '');
                return {
                  ...d,
                  name: d?.name || 'Dish',
                  image,
                  dietary: Array.isArray(d?.dietary) ? d.dietary : [],
                  customizations: Array.isArray(d?.customizations) ? d.customizations : [],
                  removableIngredients: Array.isArray(d?.removableIngredients) ? d.removableIngredients : [],
                };
              })
            : [],
        };
      });
    } catch {
      return RESTAURANTS;
    }
  });

  const [selectedAddress, setSelectedAddress] = useState<AddressPreset>(() => {
    return ADDRESS_PRESETS && ADDRESS_PRESETS.length > 0
      ? ADDRESS_PRESETS[0]
      : {
          id: 'addr-riverside',
          name: 'Riverside Residence, Phnom Penh',
          address: 'Preah Sisowath Quay, Daun Penh, Phnom Penh, Cambodia',
          label: 'Home',
          tag: 'Home',
          coordinates: { lat: 11.5683, lng: 104.9312 },
        };
  });
  
  // Cart state with sanitization
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_CART_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(item => item && item.menuItem && typeof item.itemTotalPrice === 'number' && !isNaN(item.itemTotalPrice));
    } catch {
      return [];
    }
  });


  const [appliedPromo, setAppliedPromo] = useState<PromoCode | null>(null);
  const [tipAmount, setTipAmount] = useState<number>(3.00);
  const [deliveryNotes, setDeliveryNotes] = useState<string>('Please ring bell or leave at front door');

  // Toasts State
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  const addToast = useCallback((toast: ToastMessage) => {
    setToasts(prev => [toast, ...prev.slice(0, 4)]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== toast.id));
    }, 4500);
  }, []);

  const dismissToast = useCallback((id: string) => {
    setToasts(prev => prev.filter(t => t.id !== id));
  }, []);

  // Favorites State with sanitization
  const [favorites, setFavorites] = useState<FavoriteItem[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_FAVORITES_KEY);
      if (!saved) {
        return [
          { id: 'rest-khmer', type: 'restaurant', addedAt: new Date().toISOString() },
          { id: 'dish-khmer-1', type: 'dish', addedAt: new Date().toISOString() },
        ];
      }
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.filter(f => f && typeof f.id === 'string') : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_FAVORITES_KEY, JSON.stringify(favorites));
    } catch (e) {
      console.error(e);
    }
  }, [favorites]);

  const toggleFavorite = useCallback((id: string, type: 'restaurant' | 'dish') => {
    soundFx.playTap();
    setFavorites(prev => {
      const exists = prev.some(f => f.id === id);
      if (exists) {
        addToast({
          id: `toast-${Date.now()}`,
          type: 'info',
          title: 'Removed from Favorites',
          message: 'Item unpinned from your favorites list.',
        });
        return prev.filter(f => f.id !== id);
      } else {
        addToast({
          id: `toast-${Date.now()}`,
          type: 'success',
          title: 'Added to Favorites!',
          message: 'Saved to your quick reorder favorites list.',
        });
        return [...prev, { id, type, addedAt: new Date().toISOString() }];
      }
    });
  }, [addToast]);

  const isFavorite = useCallback((id: string) => {
    return favorites.some(f => f.id === id);
  }, [favorites]);

  // Loyalty Points State
  const [loyaltyPoints, setLoyaltyPoints] = useState<number>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_LOYALTY_KEY);
      return saved ? parseInt(saved, 10) : 420;
    } catch {
      return 420;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_LOYALTY_KEY, loyaltyPoints.toString());
    } catch (e) {
      console.error(e);
    }
  }, [loyaltyPoints]);

  const addLoyaltyPoints = useCallback((pts: number) => {
    setLoyaltyPoints(prev => prev + pts);
  }, []);

  // Group Ordering State
  const [groupOrder, setGroupOrder] = useState<GroupOrderState>({
    isActive: false,
    shareCode: 'FC-8821',
    members: [{ id: 'mem-1', name: 'You', avatar: '', color: '#f59e0b' }],
  });

  const startGroupOrder = useCallback(() => {
    soundFx.playGoldDing();
    setGroupOrder(prev => ({
      ...prev,
      isActive: true,
      shareCode: `FC-${Math.floor(1000 + Math.random() * 9000)}`,
    }));
  }, []);

  const simulateFriendJoinAndAdd = useCallback((friendChoice: string) => {
    const friendNames = [
      { name: 'Sophea', dishId: 'dish-khmer-1', color: '#10b981' },
      { name: 'Dara', dishId: 'dish-khmer-3', color: '#3b82f6' },
      { name: 'Bopha', dishId: 'dish-jp-1', color: '#ec4899' },
    ];
    const match = friendNames.find(f => friendChoice.toLowerCase().includes(f.name.toLowerCase())) || friendNames[0];

    // Add friend to members if not present
    setGroupOrder(prev => {
      const alreadyIn = prev.members.some(m => m.name === match.name);
      if (alreadyIn) return prev;
      return {
        ...prev,
        members: [...prev.members, { id: `mem-${Date.now()}`, name: match.name, avatar: '', color: match.color }],
      };
    });

    // Find dish and add to cart
    const allDishes = restaurants.flatMap(r => r.menu);
    const dish = allDishes.find(d => d.id === match.dishId) || allDishes[0];
    if (dish) {
      addToCart(dish, 1, [], `Added by group member ${match.name}`);
      addToast({
        id: `toast-${Date.now()}`,
        type: 'info',
        title: `${match.name} added to Bag!`,
        message: `${dish.name} was added to your shared group bag.`,
      });
    }
  }, [restaurants, addToast]);


  // Orders State with sanitization
  const [orders, setOrders] = useState<Order[]>(() => {
    try {
      const saved = localStorage.getItem(LOCAL_STORAGE_ORDERS_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      if (!Array.isArray(parsed)) return [];
      return parsed.filter(o => o && Array.isArray(o.items));
    } catch {
      return [];
    }
  });
  const [activeOrderId, setActiveOrderId] = useState<string | null>(null);
  const [isSimulationPaused, setIsSimulationPaused] = useState<boolean>(false);

  // UI Modals
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const [selectedRestaurantModal, setSelectedRestaurantModal] = useState<Restaurant | null>(null);
  const [selectedDishModalState, setSelectedDishModalState] = useState<MenuItem | null>(null);
  const [dishModalError, setDishModalError] = useState<string | null>(null);

  // Safe setter with validation check: if incomplete or missing, sets friendly error
  const setSelectedDishModal = useCallback((dish: MenuItem | null) => {
    if (dish === null) {
      setSelectedDishModalState(null);
      setDishModalError(null);
      return;
    }
    const validation = validateDishRecord(dish);
    if (!validation.isValid) {
      setSelectedDishModalState(null);
      setDishModalError(validation.reason || 'Dish not found');
    } else {
      setDishModalError(null);
      setSelectedDishModalState(dish);
    }
  }, []);

  // Data fetching logic for dish details with validation checks
  const fetchDishDetails = useCallback(
    async (dishId: string): Promise<{ dish: MenuItem | null; error?: string }> => {
      if (!dishId || typeof dishId !== 'string' || !dishId.trim()) {
        return { dish: null, error: 'Dish not found: Invalid or empty dish identifier.' };
      }

      const allDishes = restaurants.flatMap(r => r.menu || []);
      const foundDish = allDishes.find(d => d && d.id === dishId.trim());

      if (!foundDish) {
        return { dish: null, error: 'Dish not found in the restaurant catalog.' };
      }

      // Check if the record is complete
      const validation = validateDishRecord(foundDish);
      if (!validation.isValid) {
        return { dish: null, error: `Dish not found: ${validation.reason}` };
      }

      return { dish: foundDish };
    },
    [restaurants]
  );

  const openDishById = useCallback(
    async (dishId: string) => {
      soundFx.playTap();
      const result = await fetchDishDetails(dishId);
      if (!result.dish) {
        setSelectedDishModalState(null);
        setDishModalError(result.error || 'Dish not found');
      } else {
        setDishModalError(null);
        setSelectedDishModalState(result.dish);
      }
    },
    [fetchDishDetails]
  );
  const [foodToEdit, setFoodToEdit] = useState<MenuItem | null>(null);
  const [isFoodEditorOpen, setIsFoodEditorOpen] = useState<boolean>(false);
  const [isAddressModalOpen, setIsAddressModalOpen] = useState(false);
  const [isHistoryModalOpen, setIsHistoryModalOpen] = useState(false);
  const [isTrackingModalOpen, setIsTrackingModalOpen] = useState(false);
  const [isFavoritesModalOpen, setIsFavoritesModalOpen] = useState(false);
  const [isAiModalOpen, setIsAiModalOpen] = useState(false);
  const [isGroupOrderModalOpen, setIsGroupOrderModalOpen] = useState(false);

  // Filters & Search
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCuisine, setSelectedCuisine] = useState('All');
  const [selectedDietary, setSelectedDietary] = useState<string[]>([]);
  const [sortBy, setSortBy] = useState<'recommended' | 'rating' | 'fastest' | 'price'>('recommended');
  const [priceFilter, setPriceFilter] = useState<string | null>(null);
  const [minRating, setMinRating] = useState<number>(0);
  const [maxDeliveryTime, setMaxDeliveryTime] = useState<number>(0);
  const [michelinSelectedOnly, setMichelinSelectedOnly] = useState<boolean>(false);
  const [promoAvailableOnly, setPromoAvailableOnly] = useState<boolean>(false);

  // Sync state to local storage
  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_RESTAURANTS_KEY, JSON.stringify(restaurants));
    } catch (e) {
      console.error(e);
    }
  }, [restaurants]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_CART_KEY, JSON.stringify(cart));
    } catch (e) {
      console.error(e);
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(LOCAL_STORAGE_ORDERS_KEY, JSON.stringify(orders));
    } catch (e) {
      console.error(e);
    }
  }, [orders]);

  const activeOrder = useMemo(() => {
    return orders.find(o => o.id === activeOrderId) || orders.find(o => o.status !== 'delivered' && o.status !== 'cancelled');
  }, [orders, activeOrderId]);

  const setUserCurrentGPS = useCallback((coords: { lat: number; lng: number; address: string }) => {
    setSelectedAddress({
      id: 'addr-gps',
      name: 'Current GPS Location',
      tag: 'Other',
      address: coords.address,
      coordinates: { lat: coords.lat, lng: coords.lng, street: coords.address },
    });
  }, []);

  const cartSubtotal = useMemo(() => {
    return (cart || []).reduce((sum, item) => sum + (typeof item?.itemTotalPrice === 'number' ? item.itemTotalPrice : 0), 0);
  }, [cart]);

  const cartCount = useMemo(() => {
    return (cart || []).reduce((sum, item) => sum + (typeof item?.quantity === 'number' ? item.quantity : 0), 0);
  }, [cart]);

  // Comprehensive financial calculation with tax, delivery fee, and validated promo logic
  const cartCalculation = useMemo(() => {
    try {
      const safeCart = Array.isArray(cart) ? cart : [];
      const subtotal = Number(
        safeCart
          .reduce((sum, item) => sum + (typeof item?.itemTotalPrice === 'number' ? item.itemTotalPrice : 0), 0)
          .toFixed(2)
      );

      const firstCartItem = safeCart.length > 0 ? safeCart[0] : null;
      const cartRestId = firstCartItem?.menuItem?.restaurantId;
      const safeRestaurants = Array.isArray(restaurants) && restaurants.length > 0 ? restaurants : RESTAURANTS;
      const restaurant =
        cartRestId && safeRestaurants
          ? safeRestaurants.find(r => r && r.id === cartRestId) || safeRestaurants[0]
          : safeRestaurants[0];

      let deliveryFee = typeof restaurant?.deliveryFee === 'number' ? restaurant.deliveryFee : 2.5;
      let discount = 0;

      if (appliedPromo && safeCart.length > 0 && restaurant) {
        try {
          const validation = validateAndCalculatePromo(appliedPromo, safeCart, subtotal, deliveryFee);
          if (validation && validation.isValid) {
            discount = validation.discountAmount || 0;
            if (validation.freeDelivery) {
              deliveryFee = 0;
            }
          }
        } catch {
          // ignore promo calculation error
        }
      }

      const tax = subtotal > 0 ? Number((subtotal * 0.05).toFixed(2)) : 0; // 5% VAT / local tax
      const serviceFee = subtotal > 0 ? 1.99 : 0;
      const total = Math.max(
        0,
        Number((subtotal + tax + deliveryFee + serviceFee + (tipAmount || 0) - discount).toFixed(2))
      );

      return {
        subtotal,
        tax,
        deliveryFee,
        serviceFee,
        discount,
        tip: tipAmount || 0,
        total,
      };
    } catch (e) {
      console.error('Safe cart calculation fallback error:', e);
      return {
        subtotal: 0,
        tax: 0,
        deliveryFee: 0,
        serviceFee: 0,
        discount: 0,
        tip: 0,
        total: 0,
      };
    }
  }, [cart, restaurants, appliedPromo, tipAmount]);

  const addToCart = useCallback(
    (menuItem: MenuItem, quantity: number, options: SelectedOptionItem[], instructions?: string) => {
      // Validate inputs: prevent negative or zero quantity, clamp to 1..50
      const safeQty = Math.max(1, Math.min(50, Math.floor(quantity)));
      const optionsPrice = options.reduce((acc, opt) => acc + opt.price, 0);
      const singleUnitPrice = menuItem.price + optionsPrice;
      const itemTotalPrice = singleUnitPrice * safeQty;

      // Unique identifier based on dish + sorted selected choices + notes
      const optionsKey = options
        .map(o => o.choiceId)
        .sort()
        .join('-');
      const cartItemId = `${menuItem.id}-${optionsKey}-${instructions || ''}`;

      setCart(prev => {
        const existingIdx = prev.findIndex(item => item.cartItemId === cartItemId);
        if (existingIdx > -1) {
          const updated = [...prev];
          const newQty = Math.min(50, updated[existingIdx].quantity + safeQty);
          updated[existingIdx] = {
            ...updated[existingIdx],
            quantity: newQty,
            itemTotalPrice: singleUnitPrice * newQty,
          };
          return updated;
        } else {
          return [
            ...prev,
            {
              cartItemId,
              menuItem,
              quantity: safeQty,
              selectedOptions: options,
              specialInstructions: instructions,
              itemTotalPrice,
            },
          ];
        }
      });

      addToast({
        id: `toast-add-${Date.now()}`,
        type: 'success',
        title: 'Added to Bag',
        message: `${safeQty}x ${menuItem.name} added.`,
        actionLabel: 'View Bag',
        onAction: () => setIsCartOpen(true),
      });
    },
    [addToast]
  );

  const updateCartQuantity = useCallback((cartItemId: string, delta: number) => {
    setCart(prev => {
      return prev
        .map(item => {
          if (item.cartItemId === cartItemId) {
            const newQty = item.quantity + delta;
            if (newQty <= 0) return null;
            const unitPrice = item.itemTotalPrice / item.quantity;
            const clampedQty = Math.min(50, newQty);
            return {
              ...item,
              quantity: clampedQty,
              itemTotalPrice: unitPrice * clampedQty,
            };
          }
          return item;
        })
        .filter(Boolean) as CartItem[];
    });
  }, []);

  const removeFromCart = useCallback((cartItemId: string) => {
    setCart(prev => prev.filter(i => i.cartItemId !== cartItemId));
  }, []);

  const clearCart = useCallback(() => {
    setCart([]);
    setAppliedPromo(null);
  }, []);

  const applyPromoCode = useCallback(
    (code: string): { success: boolean; message: string } => {
      const cleanCode = code.trim().toUpperCase();
      if (!cleanCode) {
        return { success: false, message: 'Please enter a promo code.' };
      }

      if (appliedPromo && appliedPromo.code.toUpperCase() === cleanCode) {
        return { success: false, message: `Promo code ${cleanCode} is already applied.` };
      }

      const found = PROMO_CODES.find(p => p.code.toUpperCase() === cleanCode);
      if (!found) {
        return { success: false, message: `"${cleanCode}" is not a valid promo voucher.` };
      }

      const restaurant =
        cart.length > 0 && cart[0].menuItem.restaurantId
          ? restaurants.find(r => r.id === cart[0].menuItem.restaurantId) || restaurants[0]
          : restaurants[0];

      const validation = validateAndCalculatePromo(found, cart, cartSubtotal, restaurant.deliveryFee);
      if (!validation.isValid) {
        return { success: false, message: validation.message };
      }

      setAppliedPromo(found);
      addToast({
        id: `toast-${Date.now()}`,
        type: 'success',
        title: 'Promo Applied!',
        message: validation.message,
      });
      return { success: true, message: validation.message };
    },
    [appliedPromo, cart, cartSubtotal, restaurants, addToast]
  );

  const removePromoCode = useCallback(() => {
    setAppliedPromo(null);
    addToast({
      id: `toast-${Date.now()}`,
      type: 'info',
      title: 'Promo Removed',
      message: 'Discount has been removed from your bag.',
    });
  }, [addToast]);

  const reorderPastOrder = useCallback((order: Order) => {
    if (!order.items || order.items.length === 0) return;
    setCart(order.items);
    soundFx.playAddToCart();
    addToast({
      id: `toast-${Date.now()}`,
      type: 'success',
      title: 'Reordered!',
      message: `${order.items.length} items loaded into your bag.`,
      actionLabel: 'Checkout',
      onAction: () => setIsCartOpen(true),
    });
    setIsHistoryModalOpen(false);
    setIsCartOpen(true);
  }, [addToast]);

  const toggleDietary = useCallback((diet: string) => {
    setSelectedDietary(prev => (prev.includes(diet) ? prev.filter(d => d !== diet) : [...prev, diet]));
  }, []);

  // Create Order Action
  const createOrder = useCallback(
    async (
      paymentMethod: PaymentMethodType,
      cardLast4: string = '4242',
      cardBrand: 'visa' | 'mastercard' | 'amex' = 'visa'
    ): Promise<Order> => {
      if (cart.length === 0) throw new Error('Cart is empty');

      // Determine restaurant from items
      const restaurant = cart[0].menuItem.restaurantId
        ? restaurants.find(r => r.id === cart[0].menuItem.restaurantId) || restaurants[0]
        : restaurants[0];

      // Financial calculations from synchronized cartCalculation
      const { subtotal, deliveryFee, serviceFee, discount, tip, total } = cartCalculation;

      // Generate route waypoints from restaurant to customer
      const routeWaypoints = generateRouteWaypoints(
        restaurant.coordinates,
        selectedAddress.coordinates,
        24
      );

      const randomDriver = MOCK_DRIVERS[Math.floor(Math.random() * MOCK_DRIVERS.length)];
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      const etaDate = new Date(Date.now() + 25 * 60 * 1000);
      const etaStr = etaDate.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      const initialTimeline: TimelineEvent[] = [
        {
          status: 'placed',
          title: 'Order Placed & Verified',
          description: 'Payment authorized with 256-bit SSL encryption',
          timestamp: nowStr,
          completed: true,
          active: false,
        },
        {
          status: 'confirmed',
          title: 'Kitchen Confirmed',
          description: `${restaurant.name} accepted your meal ticket`,
          timestamp: 'In 1 min',
          completed: false,
          active: true,
        },
        {
          status: 'cooking',
          title: 'Cooking & Preparation',
          description: 'Chef is crafting and packaging your hot dishes',
          timestamp: 'Est. 10 mins',
          completed: false,
          active: false,
        },
        {
          status: 'driver_assigned',
          title: 'Courier Assigned',
          description: `${randomDriver.name} is on the way to pick up`,
          timestamp: 'Est. 15 mins',
          completed: false,
          active: false,
        },
        {
          status: 'on_the_way',
          title: 'Out for Live Delivery',
          description: 'Courier en route with real-time GPS tracking',
          timestamp: etaStr,
          completed: false,
          active: false,
        },
        {
          status: 'delivered',
          title: 'Order Delivered',
          description: 'Delivered safely to your drop-off address',
          timestamp: etaStr,
          completed: false,
          active: false,
        },
      ];

      const payment: PaymentDetails = {
        method: paymentMethod,
        cardLast4: paymentMethod === 'card' ? cardLast4 : undefined,
        cardBrand: paymentMethod === 'card' ? cardBrand : undefined,
        transactionId: `TXN-${Math.random().toString(36).substring(2, 9).toUpperCase()}`,
        is3DSecureVerified: true,
        status: 'authorized',
        paidAt: new Date().toISOString(),
        qrPayload:
          paymentMethod === 'khqr'
            ? `00020101021229300010seng.khmer520459995303840540${total.toFixed(2)}5802KH5912FOODCRAFT6009PHNOMPENH6304`
            : undefined,
      };

      const orderId = `ORD-${Date.now().toString().slice(-6)}`;

      const newOrder: Order = {
        id: orderId,
        restaurant,
        items: [...cart],
        customerLocation: selectedAddress.coordinates,
        customerAddressName: selectedAddress.address,
        customerNote: deliveryNotes,
        status: 'placed',
        orderCreatedAt: new Date().toISOString(),
        estimatedDeliveryTime: etaStr,
        driver: {
          ...randomDriver,
          currentLocation: restaurant.coordinates,
        },
        routeWaypoints,
        currentWaypointIndex: 0,
        subtotal,
        deliveryFee,
        serviceFee,
        tip,
        discount,
        total,
        promoCode: appliedPromo?.code,
        payment,
        timeline: initialTimeline,
        chatMessages: [
          {
            id: 'msg-sys-1',
            sender: 'system',
            text: `Order #${orderId} placed successfully! Your payment is secure.`,
            timestamp: nowStr,
          },
        ],
        simulationSpeed: 1,
      };

      setOrders(prev => [newOrder, ...prev]);
      setActiveOrderId(newOrder.id);

      // Award loyalty points (10 pts per $1 spent)
      const earnedPoints = Math.round(total * 10);
      setLoyaltyPoints(prev => prev + earnedPoints);

      clearCart();
      setIsCheckoutOpen(false);
      setIsTrackingModalOpen(true);

      // Celebration sound and toast
      soundFx.playCelebration();
      addToast({
        id: `toast-ord-${Date.now()}`,
        type: 'success',
        title: 'Order Confirmed!',
        message: `Order #${orderId} placed! +${earnedPoints} Loyalty points awarded!`,
      });

      // Trigger celebration confetti
      try {
        confetti({
          particleCount: 80,
          spread: 70,
          origin: { y: 0.6 },
          colors: ['#f59e0b', '#10b981', '#3b82f6', '#ec4899'],
        });
      } catch (e) {
        console.error(e);
      }

      return newOrder;
    },
    [
      cart,
      restaurants,
      cartCalculation,
      selectedAddress,
      deliveryNotes,
      appliedPromo,
      clearCart,
      addToast,
    ]
  );

  const cancelOrder = useCallback((orderId: string) => {
    setOrders(prev =>
      prev.map(o => {
        if (o.id === orderId) {
          return {
            ...o,
            status: 'cancelled',
            timeline: [
              ...o.timeline,
              {
                status: 'cancelled',
                title: 'Order Cancelled',
                description: 'Order was cancelled and refund processed',
                timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
                completed: true,
                active: false,
              },
            ],
          };
        }
        return o;
      })
    );
  }, []);

  const sendChatMessage = useCallback((orderId: string, text: string) => {
    if (!text.trim()) return;
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'customer',
      text: text.trim(),
      timestamp: nowStr,
    };

    setOrders(prev =>
      prev.map(o => {
        if (o.id === orderId) {
          return {
            ...o,
            chatMessages: [...o.chatMessages, userMsg],
          };
        }
        return o;
      })
    );

    // Realistic driver automated reply after 2 seconds
    setTimeout(() => {
      const driverReplies = [
        "Got it! I will follow your instructions carefully 👍",
        "Thanks for letting me know, I am currently navigating according to GPS.",
        "Perfect! I will notify you as soon as I pull up to the building.",
        "Understood, keeping your food hot in the insulated carrier!",
      ];
      const randomReply = driverReplies[Math.floor(Math.random() * driverReplies.length)];
      const driverMsg: ChatMessage = {
        id: `msg-drv-${Date.now()}`,
        sender: 'driver',
        text: randomReply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setOrders(prev =>
        prev.map(o => {
          if (o.id === orderId) {
            return {
              ...o,
              chatMessages: [...o.chatMessages, driverMsg],
            };
          }
          return o;
        })
      );
    }, 2200);
  }, []);

  const updateMenuItem = useCallback((dishId: string, updatedFields: Partial<MenuItem>) => {
    setRestaurants(prevRestaurants =>
      prevRestaurants.map(r => ({
        ...r,
        menu: r.menu.map(d => (d.id === dishId ? { ...d, ...updatedFields } : d)),
      }))
    );

    // Also update selected dish modal if currently viewing it
    setSelectedDishModalState(prev => (prev && prev.id === dishId ? { ...prev, ...updatedFields } : prev));
  }, []);

  const addMenuItem = useCallback((restaurantId: string, newItem: MenuItem) => {
    setRestaurants(prevRestaurants =>
      prevRestaurants.map(r => {
        if (r.id === restaurantId) {
          return {
            ...r,
            menu: [newItem, ...r.menu],
          };
        }
        return r;
      })
    );
  }, []);

  const setOrderStage = useCallback((orderId: string, targetStatus: OrderStatus) => {
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    const stages: OrderStatus[] = [
      'placed',
      'confirmed',
      'cooking',
      'driver_assigned',
      'on_the_way',
      'arriving',
      'delivered',
    ];

    const targetIdx = stages.indexOf(targetStatus);

    setOrders(prev =>
      prev.map(o => {
        if (o.id !== orderId) return o;

        const updatedTimeline = o.timeline.map(t => {
          const stepIdx = stages.indexOf(t.status);
          const isCompleted = stepIdx <= targetIdx;
          const isActive = t.status === targetStatus;
          return {
            ...t,
            completed: isCompleted,
            active: isActive,
            timestamp: isCompleted && !t.completed ? nowStr : t.timestamp,
          };
        });

        let newWaypointIdx = o.currentWaypointIndex;
        if (targetStatus === 'delivered') {
          newWaypointIdx = Math.max(0, o.routeWaypoints.length - 1);
          try {
            confetti({ particleCount: 100, spread: 80, origin: { y: 0.5 } });
          } catch (e) {
            console.error(e);
          }
        } else if (targetStatus === 'placed' || targetStatus === 'confirmed' || targetStatus === 'cooking') {
          newWaypointIdx = 0;
        } else if (targetStatus === 'driver_assigned') {
          newWaypointIdx = Math.floor(o.routeWaypoints.length * 0.15);
        } else if (targetStatus === 'on_the_way') {
          newWaypointIdx = Math.max(1, Math.floor(o.routeWaypoints.length * 0.5));
        } else if (targetStatus === 'arriving') {
          newWaypointIdx = Math.max(0, o.routeWaypoints.length - 2);
        }

        const courierPos = o.routeWaypoints[newWaypointIdx] || o.restaurant.coordinates;

        return {
          ...o,
          status: targetStatus,
          currentWaypointIndex: newWaypointIdx,
          driver: o.driver
            ? {
                ...o.driver,
                currentLocation: courierPos,
                speedKmH: targetStatus === 'delivered' ? 0 : 32,
              }
            : undefined,
          timeline: updatedTimeline,
        };
      })
    );
  }, []);

  const scrubOrderWaypoint = useCallback((orderId: string, waypointIndex: number) => {
    setOrders(prev =>
      prev.map(o => {
        if (o.id !== orderId) return o;
        const total = o.routeWaypoints.length;
        const safeIdx = Math.max(0, Math.min(total - 1, waypointIndex));
        const pos = o.routeWaypoints[safeIdx] || o.restaurant.coordinates;
        const nextPos = o.routeWaypoints[Math.min(total - 1, safeIdx + 1)] || pos;
        const bearing = calculateBearingDegrees(pos, nextPos);
        const distanceRemaining = calculateDistanceKm(pos, o.customerLocation);

        let newStatus = o.status;
        if (safeIdx >= total - 1) {
          newStatus = 'delivered';
        } else if (distanceRemaining < 0.25) {
          newStatus = 'arriving';
        } else if (safeIdx > 0) {
          newStatus = 'on_the_way';
        }

        return {
          ...o,
          status: newStatus,
          currentWaypointIndex: safeIdx,
          driver: o.driver
            ? {
                ...o.driver,
                currentLocation: pos,
                headingDegrees: bearing,
                speedKmH: newStatus === 'delivered' ? 0 : 30,
              }
            : undefined,
        };
      })
    );
  }, []);

  const driveCourierManual = useCallback(
    (orderId: string, direction: 'forward' | 'backward' | 'left' | 'right' | 'boost') => {
      setOrders(prev =>
        prev.map(o => {
          if (o.id !== orderId || !o.driver) return o;
          const total = o.routeWaypoints.length;
          let newIdx = o.currentWaypointIndex;
          let newHeading = o.driver.headingDegrees;
          let newSpeed = o.driver.speedKmH;

          if (direction === 'forward') {
            newIdx = Math.min(total - 1, newIdx + 1);
            newSpeed = Math.min(55, newSpeed + 4);
          } else if (direction === 'backward') {
            newIdx = Math.max(0, newIdx - 1);
            newSpeed = Math.max(10, newSpeed - 3);
          } else if (direction === 'left') {
            newHeading = (newHeading - 30 + 360) % 360;
          } else if (direction === 'right') {
            newHeading = (newHeading + 30) % 360;
          } else if (direction === 'boost') {
            newIdx = Math.min(total - 1, newIdx + 2);
            newSpeed = 65;
          }

          const currentPos = o.routeWaypoints[newIdx] || o.restaurant.coordinates;
          const isFinished = newIdx >= total - 1;

          return {
            ...o,
            status: isFinished ? 'delivered' : 'on_the_way',
            currentWaypointIndex: newIdx,
            driver: {
              ...o.driver,
              currentLocation: currentPos,
              headingDegrees: newHeading,
              speedKmH: isFinished ? 0 : newSpeed,
            },
          };
        })
      );
    },
    []
  );

  const triggerSimulatedEvent = useCallback(
    (orderId: string, eventType: 'traffic' | 'doorbell' | 'proof_photo' | 'extra_tip') => {
      const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

      setOrders(prev =>
        prev.map(o => {
          if (o.id !== orderId) return o;

          let notificationText = '';
          if (eventType === 'traffic') {
            notificationText = '🚧 Traffic rerouting: Courier detected green-light corridor and took express avenue!';
          } else if (eventType === 'doorbell') {
            notificationText = '🔔 Doorbell Proximity: Driver is 50 meters away, pulling into drop-off bay!';
          } else if (eventType === 'proof_photo') {
            notificationText = '📸 Drop-off Verification: Courier took high-definition contactless proof photo at door.';
          } else if (eventType === 'extra_tip') {
            notificationText = '💛 Extra Tip Added: You rewarded the courier +$2.00 for exceptional speed!';
          }

          const sysMsg: ChatMessage = {
            id: `msg-sys-${Date.now()}`,
            sender: 'system',
            text: notificationText,
            timestamp: nowStr,
          };

          return {
            ...o,
            tip: eventType === 'extra_tip' ? o.tip + 2.0 : o.tip,
            total: eventType === 'extra_tip' ? o.total + 2.0 : o.total,
            chatMessages: [...o.chatMessages, sysMsg],
          };
        })
      );
    },
    []
  );

  const jumpOrderToDelivered = useCallback((orderId: string) => {
    setOrderStage(orderId, 'delivered');
  }, [setOrderStage]);

  const submitOrderReview = useCallback((orderId: string, review: OrderReview) => {
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
    setOrders(prev =>
      prev.map(o => {
        if (o.id !== orderId) return o;
        return {
          ...o,
          review,
          chatMessages: [
            ...o.chatMessages,
            {
              id: `msg-review-${Date.now()}`,
              sender: 'system',
              text: `⭐ Review Submitted: Food ${review.foodRating}/5, Courier ${review.driverRating}/5 Stars. "${review.comment || 'Excellent delivery!'}"`,
              timestamp: nowStr,
            },
          ],
        };
      })
    );
  }, []);

  const setOrderSimulationSpeed = useCallback((orderId: string, speed: number) => {
    setOrders(prev =>
      prev.map(o => (o.id === orderId ? { ...o, simulationSpeed: speed } : o))
    );
  }, []);

  return (
    <DeliveryContext.Provider
      value={{
        language,
        setLanguage,
        t,
        restaurants,
        updateMenuItem,
        addMenuItem,
        selectedAddress,
        setSelectedAddress,
        setUserCurrentGPS,
        cart,
        addToCart,
        updateCartQuantity,
        removeFromCart,
        clearCart,
        cartSubtotal,
        cartCount,
        appliedPromo,
        applyPromoCode,
        removePromoCode,
        tipAmount,
        setTipAmount,
        deliveryNotes,
        setDeliveryNotes,
        orders,
        activeOrderId,
        setActiveOrderId,
        activeOrder,
        createOrder,
        cancelOrder,
        sendChatMessage,
        setOrderSimulationSpeed,
        submitOrderReview,
        jumpOrderToDelivered,
        setOrderStage,
        scrubOrderWaypoint,
        driveCourierManual,
        triggerSimulatedEvent,
        isSimulationPaused,
        setIsSimulationPaused,
        isCartOpen,
        setIsCartOpen,
        isCheckoutOpen,
        setIsCheckoutOpen,
        selectedRestaurantModal,
        setSelectedRestaurantModal,
        selectedDishModal: selectedDishModalState,
        setSelectedDishModal,
        dishModalError,
        setDishModalError,
        fetchDishDetails,
        openDishById,
        validateDishRecord,
        foodToEdit,
        setFoodToEdit,
        isFoodEditorOpen,
        setIsFoodEditorOpen,
        isAddressModalOpen,
        setIsAddressModalOpen,
        isHistoryModalOpen,
        setIsHistoryModalOpen,
        isTrackingModalOpen,
        setIsTrackingModalOpen,
        searchQuery,
        setSearchQuery,
        selectedCuisine,
        setSelectedCuisine,
        selectedDietary,
        toggleDietary,
        sortBy,
        setSortBy,
        priceFilter,
        setPriceFilter,
        minRating,
        setMinRating,
        maxDeliveryTime,
        setMaxDeliveryTime,
        michelinSelectedOnly,
        setMichelinSelectedOnly,
        promoAvailableOnly,
        setPromoAvailableOnly,
        cartCalculation,
        reorderPastOrder,
        toasts,
        addToast,
        dismissToast,
        favorites,
        toggleFavorite,
        isFavorite,
        isFavoritesModalOpen,
        setIsFavoritesModalOpen,
        isAiModalOpen,
        setIsAiModalOpen,
        isGroupOrderModalOpen,
        setIsGroupOrderModalOpen,
        groupOrder,
        startGroupOrder,
        simulateFriendJoinAndAdd,
        loyaltyPoints,
        addLoyaltyPoints,
      }}
    >
      {children}
    </DeliveryContext.Provider>
  );
};

export const useDelivery = (): DeliveryContextType => {
  const context = useContext(DeliveryContext);
  if (!context) {
    throw new Error('useDelivery must be used within a DeliveryProvider');
  }
  return context;
};
