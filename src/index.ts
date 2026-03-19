import { log } from 'node:console';
import { createBasketItems } from './basket';
import { calculateSubtotal, calculateDiscount, calculateTotal } from './basket';
import { applyOffers } from './offers/OfferCalculator';

import type { Basket, Catalog, Item, Offer, Logger } from './types';

export function basketPricer(items: Item[], catalog: Catalog, offers: Offer[], logger?: Logger): Basket {
    const basketItems = applyOffers(createBasketItems(items, catalog, logger), offers);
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