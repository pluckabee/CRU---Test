import type { BasketItem, FixedPriceOffer, Offer } from "../types";
import { addApplicableOffer } from "./_index";

export default function applyFixedPriceOffer(
  basketItem: BasketItem,
  offer: FixedPriceOffer,
): BasketItem {

  const totalPrice = offer.fixedPrice * basketItem.quantity;
  const discountAmount = basketItem.item.price * basketItem.quantity - totalPrice;

  const applicableOffer = {
    itemId: offer.itemId,
    type: offer.type,
    discount: discountAmount,
  };

  return addApplicableOffer(basketItem, applicableOffer);
}