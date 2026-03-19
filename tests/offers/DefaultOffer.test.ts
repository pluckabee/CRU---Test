import applyDefaultOffer from "../../src/offers/DefaultOffer";
import { DefaultOffer } from "../../src/types";

describe("applyDefaultOffer:", () => {
  test("should not overwrite existing offers", () => {
    const basketItem = {
      item: {
        itemId: "bakedBeans",
        price: 0.99,
      },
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
      type: "DefaultDiscount",
      discount: 0.1,
    };

    const appliedOffer = applyDefaultOffer(basketItem, offer);

    expect(appliedOffer.applicableOffers).toHaveLength(2);
    expect(appliedOffer.applicableOffers).toContainEqual({
      itemId: "bakedBeans",
      type: "BNGNF",
      discount: 0.99,
    });
    expect(appliedOffer.applicableOffers).toContainEqual({
      itemId: "bakedBeans",
      type: "DefaultDiscount",
      discount: 0.1,
    });
  });

  test("should apply the default offer once", () => {
    const basketItem = {
      item: {
        itemId: "bakedBeans",
        price: 0.99,
      },
      quantity: 1,
    };

    const offer = {
      itemId: "bakedBeans",
      type: "DefaultDiscount",
      discount: 0.1,
    };

    expect(
      applyDefaultOffer(basketItem, offer).applicableOffers,
    ).toContainEqual(expect.objectContaining(offer));
  });
  test("should apply the default offer multiple times", () => {
    const basketItem = {
      item: {
        itemId: "bakedBeans",
        price: 0.99,
      },
      quantity: 5,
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
    ).toContainEqual(expect.objectContaining(expectedOutput));
  });
  test("should not apply discount if discount exceeds price", () => {
    const basketItem = {
      item: {
        itemId: "bakedBeans",
        price: 0.99,
      },
      quantity: 1,
    };

    const offer = {
      itemId: "bakedBeans",
      type: "DefaultDiscount",
      discount: 1.0,
    };

    expect(
      applyDefaultOffer(basketItem, offer).applicableOffers,
    ).toBeUndefined();
  });

  test("should not apply discount if quantity is less than buy quantity", () => {
    const basketItem = {
      item: {
        itemId: "bakedBeans",
        price: 0.99,
      },
      quantity: 1,
    };

    const offer = {
      itemId: "bakedBeans",
      type: "DefaultDiscount",
      discount: 0.1,
      buyQuantity: 2,
    };

    expect(
      applyDefaultOffer(basketItem, offer).applicableOffers,
    ).toBeUndefined(); 
    });

    test("handles missing discount value gracefully", () => {
      const basketItem = {
        item: {
          itemId: "bakedBeans",
          price: 0.99,
        },
        quantity: 1,
      };

      const offer = {
        itemId: "bakedBeans",
        type: "DefaultDiscount",
        discount: null,
      };

      const appliedOffer = applyDefaultOffer(basketItem, offer as unknown as DefaultOffer);

      expect(appliedOffer.applicableOffers).toBeUndefined();
    }); 
});
