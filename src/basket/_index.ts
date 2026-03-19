import type { AppliedOffer, BasketItem, Catalog, Logger } from "../types";

/**
 * Groups items in the basket by their itemId and calculates the quantity for each item.
 * @param items - An array of items in the basket.
 * @returns An array of objects containing itemId and quantity for each unique item.
 */
export function groupBasketItems(
  items: { itemId: string }[],
): { itemId: string; quantity: number }[] {
  return items.reduce(
    (acc, item) => {
      const existingItem = acc.find((i) => i.itemId === item.itemId);
      if (existingItem) {
        existingItem.quantity += 1;
      } else {
        acc.push({ itemId: item.itemId, quantity: 1 });
      }
      return acc;
    },
    [] as { itemId: string; quantity: number }[],
  );
}

/**
 * Creates basket items from the given items and catalog. Validates that each item exists in the catalog and logs an error if it doesn't.
 * @param items - An array of items in the basket.
 * @param catalog - The catalog containing item details.
 * @param logger - Optional logger for logging errors.
 * @returns An array of BasketItem objects.
 */
export function createBasketItems(
  items: { itemId: string }[],
  catalog: Catalog,
): BasketItem[] {
  const groupedItems = groupBasketItems(items);
  return groupedItems.map((groupedItem) => {
    const catalogItem = catalog.find((i) => i.itemId === groupedItem.itemId);
    if (!catalogItem) {
      return null;
    }
    return {
      item: catalogItem,
      quantity: groupedItem.quantity,
    };
  }).filter((item): item is BasketItem => item !== null);
}

/**
 * Calculates the subtotal for the given basket items.
 * @param basketItems - An array of BasketItem objects.
 * @returns The subtotal amount.
 */
export function calculateSubtotal(basketItems: BasketItem[]): number {
  return basketItems.reduce((acc, basketItem) => acc + basketItem.item.price * basketItem.quantity, 0);
}

/**
 * Gets the best discount for a given basket item.
 * @param applicableOffers - The basket item to evaluate.
 * @returns The highest discount available for the basket item.
 */
export function getBestDiscount(applicableOffers: AppliedOffer[]): number {
  if (!applicableOffers || applicableOffers.length === 0) return 0;
  const best = applicableOffers.reduce((bestSoFar, current) => {
    const bestVal = typeof bestSoFar.discount === "number" ? bestSoFar.discount : 0;
    const currVal = typeof current.discount === "number" ? current.discount : 0;
    return currVal > bestVal ? current : bestSoFar;
  }, applicableOffers[0]);
  return typeof best.discount === "number" ? best.discount : 0;
}

/**
 * Calculates the total discount for the given basket items.
 * Each item's applicable offers are sorted to find the best discount, and the total discount is accumulated across all items.
 * @param basketItems - An array of BasketItem objects.
 * @returns The total discount amount.
 */
export function calculateDiscount(basketItems: BasketItem[]): number {
  return basketItems.reduce((acc, basketItem) => {
    if(!basketItem.applicableOffers || basketItem.applicableOffers.length === 0) {
      return acc;
    }
    const itemDiscount = getBestDiscount(basketItem.applicableOffers);
    return acc + itemDiscount;
  }, 0);
}

/**
 * Calculates the total amount for the given subtotal and discount.
 * @param subtotal - The subtotal amount.
 * @param discount - The total discount amount.
 * @returns The total amount after applying the discount.
 */
export function calculateTotal(subtotal: number, discount: number): number {
  return subtotal - discount;
}
