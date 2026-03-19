import { createBasketItems } from "./_index";
import { calculateSubtotal, calculateDiscount, calculateTotal } from "./_index";
import { applyOffers } from "../offers/OfferCalculator";

import type { Basket, Catalog, Item, Offer, Logger } from "../types";

/**
 * Calculates the total price for a basket of items, including any applicable offers.
 * @param items - An array of items in the basket.
 * @param catalog - The catalog containing item details.
 * @param offers - An array of offers to be applied to the basket items.
 * @param logger - Optional logger for logging errors or information.
 * @returns A Basket object containing the items, subtotal, discount, and total.
 */
export function basketPricer(
  items: Item[],
  catalog: Catalog,
  offers: Offer[],
  logger?: Logger,
): Basket {
  const basketItems = applyOffers(
    createBasketItems(items, catalog, logger),
    offers,
  );
  const subtotal = Math.round(calculateSubtotal(basketItems) * 100) / 100;
  const discount = Math.round(calculateDiscount(basketItems) * 100) / 100;
  const total = Math.round(calculateTotal(subtotal, discount) * 100) / 100;

  const basket = {
    items: basketItems,
    subtotal,
    discount,
    total,
  };

  return basket;
}
