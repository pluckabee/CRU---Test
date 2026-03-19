import type { BasketItem, AppliedOffer, DefaultOffer, Logger } from "../types";
import { addApplicableOffer } from "./_index";

/**
 * Applies the basic default offer to a basket item.
 * @param basketItem - The basket item to which the offer will be applied.
 * @param offer - The default offer to be applied.
 * @param logger - Optional logger for logging errors or information.
 * @returns The updated basket item with the applied offer.
 */
export default function applyDefaultOffer(
  basketItem: BasketItem,
  offer: DefaultOffer,
  logger?: Logger,
): BasketItem {
const buyQuantity = offer.buyQuantity || 1;

  if (offer.discount === null) {
    logger?.log(`No discount specified for offer on item ${offer.itemId}. Skipping offer application.`);
    return basketItem;
  }
  if (offer.discount > basketItem.item.price) {
    logger?.log(`Discount for offer on item ${offer.itemId} exceeds item price. Skipping offer application.`);  
    return basketItem;
  }

  if (basketItem.quantity < buyQuantity) {
    logger?.log(`Basket item quantity for item ${offer.itemId} is less than the required buy quantity. Skipping offer application.`);
    return basketItem;
  }
  
  const discountAmount = offer.discount * basketItem.quantity;
  const applicableOffer: AppliedOffer = {
    ...offer,
    discount: discountAmount,
  };
  return addApplicableOffer(basketItem, applicableOffer);
}

