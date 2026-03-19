import { createBasketItems } from "./_index";
import { calculateSubtotal, calculateDiscount, calculateTotal } from "./_index";
import OfferCalculator from "../offers/OfferCalculator";

import type { Basket, Catalog, Item, Offer, Logger } from "../types";

/**
 * Functional API
 */
export function basketPricer(
  items: Item[],
  catalog: Catalog,
  offers: Offer[],
  offerCalculator: OfferCalculator = new OfferCalculator(),
  logger?: Logger,
): Basket {
  const basketItems = offerCalculator.applyOffers(createBasketItems(items, catalog), offers);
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

/**
 * Class-based API. Default export is this class so consumers can import a class
 * if they prefer object-oriented usage.
 */
export class BasketPricer {
  catalog: Catalog;
  offers: Offer[];
  offerCalculator: OfferCalculator;
  logger?: Logger;

  constructor(catalog: Catalog, offers: Offer[] = [], logger?: Logger) {
    this.catalog = catalog;
    this.offers = offers;
    this.offerCalculator = new OfferCalculator();
    this.logger = logger;
  }

  price(items: Item[]): Basket {
    return basketPricer(items, this.catalog, this.offers, this.offerCalculator, this.logger);
  }

  setOffers(offers: Offer[]) {
    this.offers = offers;
  }

  setCatalog(catalog: Catalog) {
    this.catalog = catalog;
  }

  setLogger(logger?: Logger) {
    this.logger = logger;
  }
}

export default BasketPricer;
