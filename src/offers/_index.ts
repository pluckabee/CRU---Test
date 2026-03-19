import type { AppliedOffer, BasketItem } from "../types";

/**
 * Adds an applicable offer to a basket item.
 * @param basketItem - The basket item to which the offer will be applied.
 * @param offer - The offer to be applied.
 * @returns The updated basket item with the applied offer.
 */
export function addApplicableOffer(
  basketItem: BasketItem,
  offer: AppliedOffer,
): BasketItem {
  return {
    ...basketItem,
    applicableOffers: [...(basketItem.applicableOffers || []), offer],
  };
}
