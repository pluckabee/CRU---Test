import applyBNGNFOffer from "../../src/offers/BNGNF";
import { DiscountType } from "../../src/types";

describe("applyBNGNFOffer:", () => {
  test("should not overwrite existing offers", () => {
    const basketItem = {
      item: {
        itemId: "bakedBeans",
        price: 0.99,
      },
      quantity: 2,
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
      type: "BNGNF" as DiscountType.BNGNF,
      discount: null,
      buyQuantity: 1,
      getQuantity: 1,
    };

    const appliedOffer = applyBNGNFOffer(basketItem, offer);

    expect(appliedOffer.applicableOffers).toHaveLength(2);
    expect(appliedOffer.applicableOffers).toContainEqual(
      expect.objectContaining({
        itemId: "bakedBeans",
        type: "NPercentOff",
        discount: 0.25,
      }),
    );
    expect(appliedOffer.applicableOffers).toContainEqual(
      expect.objectContaining({
        itemId: "bakedBeans",
        type: "BNGNF",
        discount: 0.99,
      }),
    );
  });

  test("should add only one BNGNF offer to the basket item", () => {
    const basketItem = {
      item: {
        itemId: "bakedBeans",
        price: 0.99,
      },
      quantity: 2,
      applicableOffers: [],
    };
    const offer = {
      itemId: "bakedBeans",
      type: "BNGNF" as DiscountType.BNGNF,
      discount: null,
      buyQuantity: 1,
      getQuantity: 1,
    };
    const expectedDiscountAmount = 0.99;
    const appliedOffer = applyBNGNFOffer(basketItem, offer);
    expect(appliedOffer.applicableOffers).toHaveLength(1);
    expect(appliedOffer.applicableOffers?.[0].type).toBe(DiscountType.BNGNF);
    expect(appliedOffer.applicableOffers?.[0].discount).toBe(
      expectedDiscountAmount,
    );
  });
  test("should add multiple BNGNF offers to the basket items when applicable", () => {
    const basketItem = {
      item: {
        itemId: "bakedBeans",
        price: 0.99,
      },
      quantity: 5,
      applicableOffers: [],
    };
    const offer = {
      itemId: "bakedBeans",
      type: "BNGNF" as DiscountType.BNGNF,
      discount: null,
      buyQuantity: 1,
      getQuantity: 1,
    };

    const appliedOffer = applyBNGNFOffer(basketItem, offer);

    expect(appliedOffer?.applicableOffers).toHaveLength(1);
    expect(appliedOffer?.applicableOffers?.[0].type).toBe(DiscountType.BNGNF);
    expect(appliedOffer?.applicableOffers?.[0].discount).toBe(1.98);
  });

  test("should not add the BNGNF offer if buy quantity is not reached", () => {
    const basketItem = {
      item: {
        itemId: "bakedBeans",
        price: 0.99,
      },
      quantity: 1,
    };
    const offer = {
      itemId: "bakedBeans",
      type: "BNGNF" as DiscountType.BNGNF,
      discount: null,
      buyQuantity: 2,
      getQuantity: 1,
    };
    const appliedOffer = applyBNGNFOffer(basketItem, offer);
    expect(appliedOffer.applicableOffers).toBeUndefined();
  });

  test("should not add a discount if the quantity is not exceeded", () => {
    const basketItem = {
      item: {
        itemId: "bakedBeans",
        price: 0.99,
      },
      quantity: 1,
    };
    const offer = {
      itemId: "bakedBeans",
      type: "BNGNF" as DiscountType.BNGNF,
      discount: null,
      buyQuantity: 1,
      getQuantity: 1,
    };
    const appliedOffer = applyBNGNFOffer(basketItem, offer);
    expect(appliedOffer.applicableOffers).toHaveLength(1);
    expect(appliedOffer.applicableOffers?.[0].type).toBe(DiscountType.BNGNF);
    expect(appliedOffer.applicableOffers?.[0].discount).toBe(0);
  });
});
