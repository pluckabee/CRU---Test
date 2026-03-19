import applyNPercentOff from "../../src/offers/NPercentOff";
import { DiscountType } from "../../src/types";

describe("applyNPercentOff:", () => {
  test("should not overwrite existing offers", () => {
    const basketItem = {
      item: { itemId: "bakedBeans", price: 0.99 },
      quantity: 1,
      applicableOffers: [
        {
          itemId: "bakedBeans",
          type: "BNGNF",
          discount: 0.99,
        },
      ],
    };

    const offer = {
      itemId: "bakedBeans",
      type: "NPercentOff" as DiscountType.NPercentOff,
      percentOff: 10,
    };

    const appliedOffer = applyNPercentOff(basketItem, offer);

    expect(appliedOffer.applicableOffers).toHaveLength(2);
    expect(appliedOffer.applicableOffers).toContainEqual(
        expect.objectContaining({
      itemId: "bakedBeans",
      type: "BNGNF",
      discount: 0.99,
    }));
    expect(appliedOffer.applicableOffers).toContainEqual(expect.objectContaining({
      itemId: "bakedBeans",
      type: "NPercentOff" as DiscountType.NPercentOff,
      discount: 0.1,
    }));
  });

  test("should apply the NPercentOff offer once", () => {
    const basketItem = {
      item: {
        itemId: "bakedBeans",
        price: 0.99,
      },
      quantity: 1,
    };

    const offer = {
      itemId: "bakedBeans",
      type: "NPercentOff" as DiscountType.NPercentOff,
      percentOff: 10,
    };

    const expectedOutput = {
      itemId: "bakedBeans",
      type: "NPercentOff" as DiscountType.NPercentOff,
      discount: 0.1,
    };

    expect(applyNPercentOff(basketItem, offer).applicableOffers).toContainEqual(
      expect.objectContaining(expectedOutput),
    );
  });
  test("should apply the NPercentOff offer multiple times", () => {
    const basketItem = {
      item: { itemId: "bakedBeans", price: 1.0 },
      quantity: 5,
    };

    const offer = {
      itemId: "bakedBeans",
      type: "NPercentOff" as DiscountType.NPercentOff,
      percentOff: 10,
    };

    const expectedOutput = {
      itemId: "bakedBeans",
      type: "NPercentOff" as DiscountType.NPercentOff,
      discount: 0.5,
    };
    expect(applyNPercentOff(basketItem, offer).applicableOffers).toContainEqual(
      expect.objectContaining(expectedOutput),
    );
  });
});
