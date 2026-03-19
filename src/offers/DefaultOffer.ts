import type { BasketItem, Offer } from "../types";
import { addApplicableOffer } from "./_index";

export function applyDefaultOffer(
  basketItem: BasketItem,
  offer: Offer,
): BasketItem {
  if (offer.discount === null) {
    return basketItem;
  }
  const discountAmount = offer.discount * basketItem.quantity;
  const applicableOffer: Offer = {
    ...offer,
    discount: discountAmount,
  };
  return addApplicableOffer(basketItem, applicableOffer);
}

