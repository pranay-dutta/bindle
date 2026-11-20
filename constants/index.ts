/**
 * Application-wide constants.
 *
 * Route strings, role names, pagination limits, and other shared values live
 * here so they only need to be updated in one place.
 */

/** Page routes. */
export const ROUTES = {
  root: "/",
  home: "/home",
  login: "/login",
  register: "/register",
  cart: "/cart",
  checkout: "/checkout",
  orders: "/orders",
  addresses: "/addresses",
  newAddress: "/addresses/new",
  categories: "/categories",
  discount: "/discount",
  releases: "/releases",
  search: "/search",
  success: "/success",
  admin: {
    root: "/admin",
    balance: "/admin/balance",
    discountedProducts: "/admin/discounted-products",
    orders: "/admin/orders",
    products: "/admin/products",
    users: "/admin/users",
    userInfo: "/admin/userinfo",
  },
} as const;

/** Path helpers for dynamic routes. */
export const bookPath = (bookId: string) => `/book/${bookId}`;

export const editAddressPath = (addressId: string) =>
  `/addresses/edit/${addressId}`;

export const adminUserInfoPath = (userId: string) =>
  `${ROUTES.admin.userInfo}?userId=${userId}`;

/** Routes unauthenticated users are allowed to visit. */
export const AUTH_ROUTES = [ROUTES.login, ROUTES.register] as const;

/** Routes that require the admin role. */
export const ADMIN_ROUTES = [ROUTES.admin.root] as const;

/** Role name used by the Better Auth admin plugin. */
export const ADMIN_ROLE = "admin";

/** API endpoints. */
export const API_ROUTES = {
  auth: "/api/auth",
  cart: "/api/cart",
  cartItem: "/api/cart/item",
  checkoutSessions: "/api/checkout_sessions",
  categories: "/api/categories",
  home: "/api/home",
  releases: "/api/releases",
  books: {
    list: "/api/books/list",
    search: "/api/books/search",
  },
  admin: {
    discountedProducts: "/api/admin/discounted-products",
    nonDiscountedProducts: "/api/admin/nondiscounted-products",
    products: "/api/admin/products",
    paymentIntents: "/api/admin/transactions/payment-intents",
  },
} as const;

/** Window, in days, used to decide whether a book counts as a new release. */
export const RECENT_RELEASE_WINDOW_DAYS = 60;

/** Number of releases loaded per page. */
export const RELEASE_PAGE_SIZE = 20;

/** Locale used when formatting dates in the UI. */
export const DATE_LOCALE = "en-IN";

/** Currency used for Stripe checkout and payment displays. */
export const CURRENCY = "inr";

/** Display symbols for the currencies returned by Stripe. */
export const CURRENCY_SYMBOLS: Record<string, string> = {
  inr: "₹",
  usd: "$",
};
