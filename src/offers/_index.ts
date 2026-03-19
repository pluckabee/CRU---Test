import type { BasketItem, Offer } from "../types";

export function addApplicableOffer(
  basketItem: BasketItem,
  offer: Offer,
): BasketItem {
  return {
    ...basketItem,
    applicableOffers: [...(basketItem.applicableOffers || []), offer],
  };
}
