import type { BasketItem, AppliedOffer, DefaultOffer } from "../types";
import { addApplicableOffer } from "./_index";

export function applyDefaultOffer(
  basketItem: BasketItem,
  offer: DefaultOffer,
): BasketItem {
  if (offer.discount === null) {
    return basketItem;
  }
  const discountAmount = offer.discount * basketItem.quantity;
  const applicableOffer: AppliedOffer = {
    ...offer,
    discount: discountAmount,
  };
  return addApplicableOffer(basketItem, applicableOffer);
}

