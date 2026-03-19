import type { BasketItem, BNGNFOffer, AppliedOffer } from "../types";
import { addApplicableOffer } from "./_index";

/**
 * Applies a "Buy N Get N Free" (BNGNF) offer to a basket item.
 * @param basketItem - The basket item to which the offer will be applied.
 * @param offer - The BNGNF offer to be applied.
 * @returns The updated basket item with the applied offer.
 */
export default function applyBNGNFOffer(
  basketItem: BasketItem,
  offer: BNGNFOffer,
): BasketItem {
  const { buyQuantity, getQuantity } = offer;
  if (basketItem.quantity < buyQuantity) {
    return basketItem;
  }
  const totalGroups = Math.floor(
    basketItem.quantity / (buyQuantity + getQuantity),
  );
  const remainingItems = basketItem.quantity % (buyQuantity + getQuantity);
  const payableItems =
    totalGroups * buyQuantity + Math.min(remainingItems, buyQuantity);
  const discountItems = basketItem.quantity - payableItems;
  const discountAmount = discountItems * basketItem.item.price;

  const applicableOffer: AppliedOffer = {
    ...offer,
    discount: discountAmount,
  };

  return addApplicableOffer(basketItem, applicableOffer);
}