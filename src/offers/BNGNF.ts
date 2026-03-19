import type { BasketItem, BNGNFOffer, Catalog, Offer } from "../types";
import { DiscountType } from "../types";
import { addApplicableOffer } from "./_index";

export function applyBNGNFOffer(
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
  const discountAmount = discountItems * basketItem.price;

  const applicableOffer: Offer = {
    itemId: offer.itemId,
    type: offer.type,
    discount: discountAmount,
  };

  return addApplicableOffer(basketItem, applicableOffer);
}