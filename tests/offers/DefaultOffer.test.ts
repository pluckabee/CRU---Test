import { applyDefaultOffer } from "../../src/offers/DefaultOffer";

describe("applyDefaultOffer:", () => {
  test("should apply the default offer once", () => {
    const basketItem = {
      item: "bakedBeans",
      quantity: 1,
      price: 0.99,
      applicableOffers: [],
    };

    const offer = {
      itemId: "bakedBeans",
      type: "DefaultDiscount",
      discount: 0.1,
    };

    expect(
      applyDefaultOffer(basketItem, offer).applicableOffers,
    ).toContainEqual(offer);
  });
  test("should apply the default offer multiple times", () => {
    const basketItem = {
      item: "bakedBeans",
      quantity: 5,
      price: 0.99,
      applicableOffers: [],
    };

    const offer = {
      itemId: "bakedBeans",
      type: "DefaultDiscount",
      discount: 0.1,
    };

    const expectedOutput = {
      itemId: "bakedBeans",
      type: "DefaultDiscount",
      discount: 0.5,
    };
    expect(
      applyDefaultOffer(basketItem, offer).applicableOffers,
    ).toContainEqual(expectedOutput);
  });
});
