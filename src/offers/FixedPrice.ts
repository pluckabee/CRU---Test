import type { BasketItem, Offer } from "../types";
import { addApplicableOffer } from "./_index";

export function applyFixedPriceOffer(
  basketItem: BasketItem,
  offer: Offer,
): BasketItem {
  if (offer.discount === null) {
    console.error(new Error("Fixed price must be provided for FixedPrice offer"));
    return basketItem;
  }
  const totalPrice = offer.discount * basketItem.quantity;
  const discountAmount = basketItem.price * basketItem.quantity - totalPrice;

  const applicableOffer: Offer = {
    itemId: offer.itemId,
    type: offer.type,
    discount: discountAmount,
  };

  return addApplicableOffer(basketItem, applicableOffer);
}