import { addApplicableOffer } from "../../src/offers/_index";
describe("Add Applicable Offers", () => {
  test("should add applicable offers to basket items", () => {
    const basketItem = { item: { itemId: "a", price: 1.0 }, quantity: 2 };

    const offers = { itemId: "a", type: "SomeOfferType", discount: 0.5 };

    const expectedOutput = {
      item: { itemId: "a", price: 1.0 },
      quantity: 2,
      applicableOffers: [{ itemId: "a", type: "SomeOfferType", discount: 0.5 }],
    };

    expect(addApplicableOffer(basketItem, offers)).toEqual(expectedOutput);
  });

  test("should append to existing applicable offers", () => {
    const basketItem = {
      item: { itemId: "a", price: 1.0 },
      quantity: 2,
      applicableOffers: [{ itemId: "a", type: "ExistingOffer", discount: 0.2 }],
    };

    const newOffer = { itemId: "a", type: "NewOfferType", discount: 0.3 };

    const expectedOutput = {
      item: { itemId: "a", price: 1.0 },
      quantity: 2,
      applicableOffers: [
        { itemId: "a", type: "ExistingOffer", discount: 0.2 },
        { itemId: "a", type: "NewOfferType", discount: 0.3 },
      ],
    };

    expect(addApplicableOffer(basketItem, newOffer)).toEqual(expectedOutput);
  });

});
