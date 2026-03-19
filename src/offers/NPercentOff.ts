import type { BasketItem, NPercentOffOffer } from "../types";
import { DiscountType } from "../types";
import { addApplicableOffer } from "./_index";

export function applyNPercentOffOffer(
  basketItem: BasketItem,
  offer: NPercentOffOffer,
): BasketItem {

  const discountAmount =
    (offer.percentOff / 100) * basketItem.price * basketItem.quantity;

  const applicableOffer = {
    itemId: offer.itemId,
    type: offer.type,
    discount: discountAmount,
  };

  return addApplicableOffer(basketItem, applicableOffer);
}
