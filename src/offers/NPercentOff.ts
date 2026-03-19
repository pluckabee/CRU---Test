import { log } from "node:console";
import type { BasketItem, Logger, NPercentOffOffer } from "../types";
import { addApplicableOffer } from "./_index";

export default function applyNPercentOffOffer(
  basketItem: BasketItem,
  offer: NPercentOffOffer
): BasketItem {
  const perItemDiscount = (offer.percentOff / 100) * basketItem.item.price;
  const roundedPerItemDiscount = Math.round(perItemDiscount * 100) / 100;
  const discountAmount = roundedPerItemDiscount * basketItem.quantity;

  const applicableOffer = {
    itemId: offer.itemId,
    type: offer.type,
    discount: discountAmount,
  };

  return addApplicableOffer(basketItem, applicableOffer);
}
