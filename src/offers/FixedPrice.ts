import type { BasketItem, FixedPriceOffer, Offer } from "../types";
import { addApplicableOffer } from "./_index";

export function applyFixedPriceOffer(
  basketItem: BasketItem,
  offer: FixedPriceOffer,
  logger?: { log: (message: string) => void; error: (message: string) => void }
): BasketItem {

  const totalPrice = offer.fixedPrice * basketItem.quantity;
  const discountAmount = basketItem.price * basketItem.quantity - totalPrice;

  const applicableOffer = {
    itemId: offer.itemId,
    type: offer.type,
    discount: discountAmount,
  };

  return addApplicableOffer(basketItem, applicableOffer);
}