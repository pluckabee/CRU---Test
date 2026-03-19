import type { BasketItem, Catalog, Item, Offer } from './types';
import { DiscountType } from './types';

export function applyOfferCalculator(basketItem: BasketItem, offer: Offer): BasketItem {
    switch (offer.type) {
        case DiscountType.BNGNF:
            // Implement BNGNF offer calculation logic here
            break;
        case DiscountType.NPercentOff:
            // Implement NPercentOff offer calculation logic here
            break;
        case DiscountType.NOff:
            // Implement NOff offer calculation logic here
            break;
        case DiscountType.FixedPrice:
            // Implement FixedPrice offer calculation logic here
            break;
        default:
            throw new Error(`Offer type ${offer.type} not supported`);
    }
    return basketItem;
}

export function applyOffers(items: BasketItem[], offers: Offer[], catalog: Catalog): BasketItem[] {
    const basketItems = items.map(basketItem => {
        const offer = offers.find(o => o.itemId === basketItem.item);
        if (offer) {
            return applyOfferCalculator(basketItem, offer);
        }
        return basketItem;
    });

    return basketItems;
}