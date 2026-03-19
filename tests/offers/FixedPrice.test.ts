import applyFixedPriceOffer from "../../src/offers/FixedPrice";
import { DiscountType } from "../../src/types";

describe("applyFixedPriceOffer: ", () => {
  test("should not overwrite existing offers", () => {
    const basketItem = {
      item: { itemId: "bakedBeans", price: 1.0 },
      quantity: 1,
      price: 1.0,
      applicableOffers: [
        {
          itemId: "bakedBeans",
          type: "NPercentOff",
          discount: 0.25,
        },
      ],
    };

    const offer = {
      itemId: "bakedBeans",
      type: "FixedPrice" as DiscountType.FixedPrice,
      discount: null,
      fixedPrice: 0.5,
    };

    const appliedOffer = applyFixedPriceOffer(basketItem, offer);

    expect(appliedOffer.applicableOffers).toHaveLength(2);
    expect(appliedOffer.applicableOffers).toContainEqual({
      itemId: "bakedBeans",
      type: "NPercentOff",
      discount: 0.25,
    });
    expect(appliedOffer.applicableOffers).toContainEqual(expect.objectContaining({
      itemId: "bakedBeans",
      type: "FixedPrice",
      discount: 0.5,
    }));
  });

  test("should add the Fixed Price offer to the basket item", () => {
    const basketItem = {
      item: {
        itemId: "bakedBeans",
        price: 1.0,
      },
      quantity: 1,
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
    expect(appliedOffer?.applicableOffers?.[0].type).toBe(
      DiscountType.FixedPrice,
    );
    expect(appliedOffer?.applicableOffers?.[0].discount).toBe(0.5);
  });

  test("should add the Fixed Price offer to the basket item - multiple", () => {
    const basketItem = {
      item: {
        itemId: "bakedBeans",
        price: 1.0,
      },
      quantity: 5,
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
    expect(appliedOffer?.applicableOffers?.[0].type).toBe(
      DiscountType.FixedPrice,
    );
    expect(appliedOffer?.applicableOffers?.[0].discount).toBe(2.5);
  });
});
