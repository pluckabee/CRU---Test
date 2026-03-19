import { applyFixedPriceOffer } from "../../src/offers/FixedPrice";
import { DiscountType } from "../../src/types";

describe("Fixed Price Offer: ", () => {
  test("should add the Fixed Price offer to the basket item", () => {
    const basketItem = {
      item: "bakedBeans",
      quantity: 1,
      price: 1.00,
      applicableOffers: [],
    };
    const offer = {
      itemId: "bakedBeans",
      type: "FixedPrice" as DiscountType.FixedPrice,
      discount: null,
      fixedPrice: 0.5,
    };

    const appliedOffer = applyFixedPriceOffer(basketItem, offer);

    expect(appliedOffer?.applicableOffers).toHaveLength(1);
    expect(appliedOffer?.applicableOffers?.[0].type).toBe(DiscountType.FixedPrice);
    expect(appliedOffer?.applicableOffers?.[0].discount).toBe(0.50);
  });

    test("should add the Fixed Price offer to the basket item - multiple", () => {
    const basketItem = {
      item: "bakedBeans",
      quantity: 5,
      price: 1.00,
      applicableOffers: [],
    };
    const offer = {
      itemId: "bakedBeans",
      type: "FixedPrice" as DiscountType.FixedPrice,
      discount: null,
      fixedPrice: 0.5,
    };

    const appliedOffer = applyFixedPriceOffer(basketItem, offer);

    expect(appliedOffer?.applicableOffers).toHaveLength(1);
    expect(appliedOffer?.applicableOffers?.[0].type).toBe(DiscountType.FixedPrice);
    expect(appliedOffer?.applicableOffers?.[0].discount).toBe(2.50);
  });

});
