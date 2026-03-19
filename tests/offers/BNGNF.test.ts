import { applyBNGNFOffer } from "../../src/offers/BNGNF";
import { DiscountType } from "../../src/types";

describe("BNGNF Offer: ", () => {
  test("should add the BNGNF offer to the basket item", () => {
    const basketItem = {
      item: "bakedBeans",
      quantity: 5,
      price: 0.99,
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

  test("should add only one BNGNF offer to the basket item", () => {
    const basketItem = {
      item: "bakedBeans",
      quantity: 2,
      price: 0.99,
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

  test("should not add the BNGNF offer if the quantity is insufficient", () => {
    const basketItem = {
      item: "bakedBeans",
      quantity: 1,
      price: 0.99,
    };
    const offer = {
      itemId: "bakedBeans",
      type: "BNGNF" as DiscountType.BNGNF,
      discount: null,
      buyQuantity: 2,
      getQuantity: 1,
    };
    const expectedDiscountAmount = 0;
    const appliedOffer = applyBNGNFOffer(basketItem, offer);
    expect(appliedOffer.applicableOffers).toBeUndefined();
  });

  test("should not add a discount if the quantity is insufficient", () => {
    const basketItem = {
      item: "bakedBeans",
      quantity: 1,
      price: 0.99,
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
