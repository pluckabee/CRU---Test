import type {
  BasketItem,
  BNGNFOffer,
  NPercentOffOffer,
  Offer,
  Catalog,
} from "../types";
import { DiscountType } from "../types";

import { applyBNGNFOffer } from "./BNGNF";
import { applyNPercentOffOffer } from "./NPercentOff";
import { applyFixedPriceOffer } from "./FixedPrice";
import { applyDefaultOffer } from "./DefaultOffer";

export function applyOfferCalculator(
  basketItem: BasketItem,
  offer: Offer,
): BasketItem {
  switch (offer.type) {
    case DiscountType.BNGNF:
      return applyBNGNFOffer(basketItem, offer as BNGNFOffer);
    case DiscountType.NPercentOff:
      return applyNPercentOffOffer(basketItem, offer as NPercentOffOffer);
    case DiscountType.FixedPrice:
      return applyFixedPriceOffer(basketItem, offer);
    default:
      return applyDefaultOffer(basketItem, offer);
  }
}

export function applyOffers(
  items: BasketItem[],
  offers: Offer[]
): BasketItem[] {
  const basketItems = items.map((basketItem) => {
    const matchingOffers = offers.filter((o) => o.itemId === basketItem.item);
    return matchingOffers.reduce(
      (item, offer) => applyOfferCalculator(item, offer),
      basketItem,
    );
  });

  return basketItems;
}
