import { CURRENCY, CURRENCY_SYMBOLS } from "@/constants";

export const formatPrice = (value: number) => {
  return `${CURRENCY_SYMBOLS[CURRENCY]}${value.toFixed(2)}`;
};

export const getDiscountedPrice = (price: number, discount = 0) => {
  return price * (1 - discount / 100);
};

// Stripe expects the amount in the smallest currency unit (cents).
export const priceToCents = (price: number) => Math.round(price * 100);
