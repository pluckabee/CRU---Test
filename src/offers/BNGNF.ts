import type { BasketItem, BNGNFOffer, AppliedOffer } from "../types";
import { addApplicableOffer } from "./_index";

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
    itemId: offer.itemId,
    type: offer.type,
    discount: discountAmount,
  };

  return addApplicableOffer(basketItem, applicableOffer);
}