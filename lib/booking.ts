import { getPreviewNights, type Booking, type FightNight } from "./stadium";

export const guestLimit = 10;
export const bookingPath = "/book-ticket/";
export const schedulePath = "/fight-schedule/";
export const checkoutPath = "/checkout/";
export const cartPath = "/cart/";

export type BookingQuery = Record<string, string | string[] | undefined>;

const fightPosters: Partial<Record<string, string>> = {
  "2026-11-06": "/media/fight-poster.webp",
  "2026-11-07": "/media/fight-poster-07-nov.webp",
};

export function posterFor(night: FightNight) {
  return fightPosters[night.id];
}

export function getBookingNights(now = new Date()) {
  return getPreviewNights(now, 90);
}

export function selectionFromQuery(query: BookingQuery, nights: FightNight[]): Booking | null {
  if (typeof query.date !== "string" || !nights.some((night) => night.id === query.date)) return null;

  const quantity = typeof query.quantity === "string" ? Number(query.quantity) : 1;
  return {
    date: query.date,
    ticket: query.ticket === "vip" ? "vip" : "standard",
    quantity: Number.isInteger(quantity) && quantity >= 1 && quantity <= guestLimit ? quantity : 1,
  };
}

export function bookingUrl(path: typeof bookingPath | typeof checkoutPath, selection: Booking) {
  return `${path}?${new URLSearchParams({
    date: selection.date, ticket: selection.ticket, quantity: String(selection.quantity),
  })}`;
}

const cartKey = "bangla-preview-cart";
const cartEvent = "bangla-cart-change";

export function readCart(): Booking | null {
  try {
    const saved: Partial<Booking> | null = JSON.parse(sessionStorage.getItem(cartKey) ?? "null");
    if (typeof saved?.date !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(saved.date)
      || (saved.ticket !== "standard" && saved.ticket !== "vip")
      || typeof saved.quantity !== "number" || !Number.isInteger(saved.quantity)
      || saved.quantity < 1 || saved.quantity > guestLimit) return null;

    return { date: saved.date, ticket: saved.ticket, quantity: saved.quantity };
  } catch {
    return null;
  }
}

export function saveCart(selection: Booking | null) {
  try {
    if (selection) sessionStorage.setItem(cartKey, JSON.stringify(selection));
    else sessionStorage.removeItem(cartKey);
    window.dispatchEvent(new Event(cartEvent));
  } catch {
    // The URL carries the selection if session storage is unavailable.
  }
}

export function subscribeToCart(update: () => void) {
  window.addEventListener(cartEvent, update);
  window.addEventListener("pageshow", update);
  return () => {
    window.removeEventListener(cartEvent, update);
    window.removeEventListener("pageshow", update);
  };
}

export function cartCount() {
  const saved = readCart();
  return saved && saved.date >= getPreviewNights(new Date(), 1)[0].id ? saved.quantity : 0;
}

export function emptyCartCount() {
  return 0;
}
