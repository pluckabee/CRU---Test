import { createBasketItems } from './basket';
import { calculateSubtotal, calculateDiscount, calculateTotal } from './basket';
import { applyOffers } from './offers/OfferCalculator';

import type { Basket, Catalog, Item, Offer } from './types';

export function basketPricer(items: Item[], catalog: Catalog, offers: Offer[]): Basket {
    const basketItems = applyOffers(createBasketItems(items, catalog), offers, catalog);
    const subtotal = calculateSubtotal(basketItems);
    const discount = calculateDiscount(basketItems);
    const total = calculateTotal(subtotal, discount);

    return {
        items: basketItems,
        subtotal,
        discount,
        total
    };
}