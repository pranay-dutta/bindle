import { SELECTED_CURRENCY, CURRENCY_SYMBOLS } from "@/constants"

export const formatPrice = (value: number) => {
  return `${CURRENCY_SYMBOLS[SELECTED_CURRENCY]}${value.toFixed(2)}`
}

export const getDiscountedPrice = (price: number, discount = 0) => {
  // Work in whole cents to avoid floating point artifacts, then convert back.
  return Math.round(price * (100 - discount)) / 100
}

// Stripe expects the amount in the smallest currency unit (cents).
export const priceToCents = (price: number) => Math.round(price * 100)
