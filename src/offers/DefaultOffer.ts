import type { BasketItem, AppliedOffer, DefaultOffer, Logger } from "../types";
import { addApplicableOffer } from "./_index";

export default function applyDefaultOffer(
  basketItem: BasketItem,
  offer: DefaultOffer,
  logger?: Logger,
): BasketItem {
  if (offer.discount === null) {
    logger?.log(`No discount specified for offer on item ${offer.itemId}. Skipping offer application.`);
    return basketItem;
  }
  if (offer.discount > basketItem.item.price) {
    logger?.log(`Discount for offer on item ${offer.itemId} exceeds item price. Skipping offer application.`);  
    return basketItem;
  }
  const discountAmount = offer.discount * basketItem.quantity;
  const applicableOffer: AppliedOffer = {
    ...offer,
    discount: discountAmount,
  };
  return addApplicableOffer(basketItem, applicableOffer);
}

