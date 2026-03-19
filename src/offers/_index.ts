import type { AppliedOffer, BasketItem } from "../types";

export function addApplicableOffer(
  basketItem: BasketItem,
  offer: AppliedOffer,
): BasketItem {
  return {
    ...basketItem,
    applicableOffers: [...(basketItem.applicableOffers || []), offer],
  };
}
