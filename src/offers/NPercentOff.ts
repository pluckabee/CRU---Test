import type { BasketItem, BNGNFOffer, Catalog, Offer } from "../types";
import { DiscountType } from "../types";
import { addApplicableOffer } from "./_index";

export function applyNPercentOffOffer(
  basketItem: BasketItem,
  offer: Offer,
): BasketItem {
  if (offer.discount === null) {
    throw new Error(
      "Discount percentage must be provided for NPercentOff offer",
    );
  }
  const discountAmount =
    (offer.discount / 100) * basketItem.price * basketItem.quantity;

  const applicableOffer: Offer = {
    itemId: offer.itemId,
    type: offer.type,
    discount: discountAmount,
  };

  return addApplicableOffer(basketItem, applicableOffer);
}
