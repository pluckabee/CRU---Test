import type { AppliedOffer, BasketItem, Offer } from "../types";

export function addApplicableOffer(
  basketItem: BasketItem,
  offer: AppliedOffer,
): BasketItem {
  return {
    ...basketItem,
    applicableOffers: [...(basketItem.applicableOffers || []), offer],
  };
}
