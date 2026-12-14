import { CartItem, PromoCode } from '../types';

export interface PromoValidationResult {
  isValid: boolean;
  message: string;
  discountAmount: number;
  freeDelivery: boolean;
}

export function isRoyalKhmerDish(item: CartItem): boolean {
  const d = item.menuItem;
  if (d.restaurantId === 'rest-khmer') return true;
  if (/amok|korko|lok lak|khmer|cambodian|curry/i.test(d.name) || /amok|korko|អាម៉ុក|កកូរ/i.test(d.name)) return true;
  if (d.dietary?.includes('Chef Special')) return true;
  return false;
}

export function validateAndCalculatePromo(
  promo: PromoCode,
  cart: CartItem[],
  cartSubtotal: number,
  standardDeliveryFee: number
): PromoValidationResult {
  const code = promo.code.toUpperCase().trim();

  // Check subtotal against minOrderValue
  if (cartSubtotal < promo.minOrderValue) {
    return {
      isValid: false,
      message: `Minimum order amount of $${promo.minOrderValue.toFixed(2)} required for ${code}. (Current: $${cartSubtotal.toFixed(2)})`,
      discountAmount: 0,
      freeDelivery: false,
    };
  }

  if (code === 'ANGKOR50') {
    // 50% off Royal Khmer dishes only
    const khmerItems = cart.filter(isRoyalKhmerDish);
    if (khmerItems.length === 0) {
      return {
        isValid: false,
        message: 'ANGKOR50 requires at least one Royal Khmer dish (e.g. Royal Fish Amok, Heritage Samlor Korko, Lok Lak) in your bag.',
        discountAmount: 0,
        freeDelivery: false,
      };
    }

    const khmerSubtotal = khmerItems.reduce((sum, item) => sum + item.itemTotalPrice, 0);
    const discount = Number((khmerSubtotal * 0.5).toFixed(2));

    return {
      isValid: true,
      message: `50% off applied on ${khmerItems.length} Royal Khmer delicacy items (-$${discount.toFixed(2)})!`,
      discountAmount: discount,
      freeDelivery: false,
    };
  }

  if (code === 'KHMERVIP') {
    const discount = Math.min(cartSubtotal, promo.discountValue);
    return {
      isValid: true,
      message: `$10.00 VIP discount applied to your feast!`,
      discountAmount: discount,
      freeDelivery: false,
    };
  }

  if (code === 'FREEDELIVERY') {
    return {
      isValid: true,
      message: `Free courier delivery applied ($${standardDeliveryFee.toFixed(2)} saved)!`,
      discountAmount: 0,
      freeDelivery: true,
    };
  }

  // Fallback for standard percentage or fixed
  if (promo.discountType === 'percentage') {
    const discount = Number(((cartSubtotal * promo.discountValue) / 100).toFixed(2));
    return {
      isValid: true,
      message: `${promo.discountValue}% discount applied (-$${discount.toFixed(2)})!`,
      discountAmount: discount,
      freeDelivery: false,
    };
  }

  if (promo.discountType === 'fixed') {
    const discount = Math.min(cartSubtotal, promo.discountValue);
    return {
      isValid: true,
      message: `$${discount.toFixed(2)} discount applied!`,
      discountAmount: discount,
      freeDelivery: false,
    };
  }

  return {
    isValid: true,
    message: promo.description,
    discountAmount: 0,
    freeDelivery: false,
  };
}
