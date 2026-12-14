export interface Coordinates {
  lat: number;
  lng: number;
  label?: string;
  street?: string;
}

export interface CustomizationChoice {
  id: string;
  name: string;
  price: number;
  isDefault?: boolean;
}

export interface CustomizationGroup {
  id: string;
  title: string;
  type: 'single' | 'multiple';
  required?: boolean;
  maxSelections?: number;
  choices: CustomizationChoice[];
}

export interface MenuItem {
  id: string;
  restaurantId: string;
  name: string;
  description: string;
  price: number;
  originalPrice?: number;
  image: string;
  category: string;
  calories: number;
  prepTimeMinutes: number;
  dietary: ('Vegetarian' | 'Vegan' | 'Gluten-Free' | 'Halal' | 'Spicy' | 'Chef Special')[];
  isPopular?: boolean;
  flavorControl?: 'spice' | 'sugar';
  customizationGroups?: CustomizationGroup[];
}

export interface Restaurant {
  id: string;
  name: string;
  tagline: string;
  cuisine: string;
  rating: number;
  reviewCount: number;
  deliveryTimeMin: number;
  deliveryTimeMax: number;
  deliveryFee: number;
  minOrder: number;
  priceRange: '$' | '$$' | '$$$' | '$$$$';
  coverImage: string;
  logoImage: string;
  coordinates: Coordinates;
  address: string;
  hygieneScore: number;
  openingHours: string;
  tags: string[];
  categories: string[];
  menu: MenuItem[];
}

export interface SelectedOptionItem {
  groupId: string;
  groupTitle: string;
  choiceId: string;
  choiceName: string;
  price: number;
}

export interface CartItem {
  cartItemId: string;
  menuItem: MenuItem;
  quantity: number;
  selectedOptions: SelectedOptionItem[];
  specialInstructions?: string;
  itemTotalPrice: number;
}

export type OrderStatus =
  | 'placed'
  | 'confirmed'
  | 'cooking'
  | 'driver_assigned'
  | 'picked_up'
  | 'on_the_way'
  | 'arriving'
  | 'delivered'
  | 'cancelled';

export interface DriverInfo {
  id: string;
  name: string;
  photo: string;
  phone: string;
  rating: number;
  totalDeliveries: number;
  vehicleType: 'scooter' | 'bike' | 'electric_car';
  vehicleModel: string;
  vehiclePlate: string;
  currentLocation: Coordinates;
  headingDegrees: number;
  batteryLevel: number;
  speedKmH: number;
}

export type PaymentMethodType = 'card' | 'apple_pay' | 'google_pay' | 'paypal' | 'cash' | 'khqr';

export interface PaymentDetails {
  method: PaymentMethodType;
  cardLast4?: string;
  cardBrand?: 'visa' | 'mastercard' | 'amex';
  transactionId: string;
  is3DSecureVerified: boolean;
  status: 'authorized' | 'captured' | 'pending';
  paidAt: string;
  qrPayload?: string;
}

export interface TimelineEvent {
  status: OrderStatus;
  title: string;
  description: string;
  timestamp: string;
  completed: boolean;
  active: boolean;
}

export interface OrderReview {
  foodRating: number;
  driverRating: number;
  comment?: string;
  tags?: string[];
  reviewedAt: string;
}

export interface Order {
  id: string;
  restaurant: Restaurant;
  items: CartItem[];
  customerLocation: Coordinates;
  customerAddressName: string;
  customerNote?: string;
  status: OrderStatus;
  orderCreatedAt: string;
  estimatedDeliveryTime: string;
  driver?: DriverInfo;
  routeWaypoints: Coordinates[];
  currentWaypointIndex: number;
  subtotal: number;
  deliveryFee: number;
  serviceFee: number;
  tip: number;
  discount: number;
  total: number;
  promoCode?: string;
  payment: PaymentDetails;
  timeline: TimelineEvent[];
  chatMessages: ChatMessage[];
  review?: OrderReview;
  simulationSpeed: number; // 1x, 2x, 5x, 10x
}

export interface ChatMessage {
  id: string;
  sender: 'customer' | 'driver' | 'system';
  text: string;
  timestamp: string;
}

export interface AddressPreset {
  id: string;
  name: string;
  tag: 'Home' | 'Work' | 'Other';
  address: string;
  coordinates: Coordinates;
}

export interface PromoCode {
  code: string;
  discountType: 'percentage' | 'fixed' | 'free_delivery';
  discountValue: number;
  description: string;
  minOrderValue: number;
}

export interface ToastMessage {
  id: string;
  type: 'success' | 'error' | 'info';
  title: string;
  message: string;
  actionLabel?: string;
  onAction?: () => void;
}

export interface FavoriteItem {
  id: string;
  type: 'restaurant' | 'dish';
  addedAt: string;
}

export interface GroupMember {
  id: string;
  name: string;
  avatar: string;
  color: string;
}

export interface GroupOrderState {
  isActive: boolean;
  shareCode: string;
  members: GroupMember[];
}

export interface LoyaltyReward {
  id: string;
  title: string;
  pointsCost: number;
  discountValue: number;
  code: string;
  isUnlocked: boolean;
}

