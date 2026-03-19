import { createBasketItems } from './basket';
import { calculateSubtotal, calculateDiscount, calculateTotal } from './basket';
import { applyOffers } from './offers/OfferCalculator';

import type { Basket, Catalog, Item, Offer } from './types';

export function basketPricer(items: Item[], catalog: Catalog, offers: Offer[]): Basket {
    const basketItems = applyOffers(createBasketItems(items, catalog), offers);
    const subtotal = Math.round(calculateSubtotal(basketItems) * 100) / 100;
    const discount = Math.round(calculateDiscount(basketItems) * 100) / 100;
    const total = Math.round(calculateTotal(subtotal, discount) * 100) / 100;

    return {
        items: basketItems,
        subtotal,
        discount,
        total
    };
}