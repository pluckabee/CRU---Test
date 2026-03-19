/*
  These tests assert that the OfferCalculator dispatches to the correct
  offer applicator based on offer.type. We mock each applicator and verify
  it was called with the expected arguments. This keeps behavior-focused
  tests small and avoids duplicating offer logic already covered in unit tests
  for each applicator.
*/

jest.mock("../../src/offers/BNGNF", () => ({
  __esModule: true,
  default: jest.fn((item: any) => ({ ...item, __appliedBy: "BNGNF" })),
}));
jest.mock("../../src/offers/NPercentOff", () => ({
  __esModule: true,
  default: jest.fn((item: any) => ({ ...item, __appliedBy: "NPercentOff" })),
}));
jest.mock("../../src/offers/FixedPrice", () => ({
  __esModule: true,
  default: jest.fn((item: any) => ({ ...item, __appliedBy: "FixedPrice" })),
}));
jest.mock("../../src/offers/DefaultOffer", () => ({
  __esModule: true,
  default: jest.fn((item: any) => ({ ...item, __appliedBy: "DefaultOffer" })),
}));

import { applyOfferCalculator, applyOffers } from "../../src/offers/OfferCalculator";
import { DiscountType } from "../../src/types";

// Import the mocked functions so we can assert on calls
const applyBNGNF = require("../../src/offers/BNGNF").default as jest.Mock;
const applyNPercentOff = require("../../src/offers/NPercentOff").default as jest.Mock;
const applyFixedPrice = require("../../src/offers/FixedPrice").default as jest.Mock;
const applyDefault = require("../../src/offers/DefaultOffer").default as jest.Mock;

beforeEach(() => {
  jest.clearAllMocks();
});

describe("OfferCalculator dispatch", () => {
  test("calls BNGNF applicator when offer.type is BNGNF", () => {
    const basketItem = { item: { itemId: "a", price: 1.0 }, quantity: 2 };
    const offer = { itemId: "a", type: DiscountType.BNGNF, buyQuantity: 1, getQuantity: 1 };

    const result = applyOfferCalculator(basketItem, offer as any);

    expect(applyBNGNF).toHaveBeenCalledTimes(1);
    expect(applyBNGNF).toHaveBeenCalledWith(basketItem, offer);
    // ensure other applicators not called
    expect(applyNPercentOff).not.toHaveBeenCalled();
    expect(applyFixedPrice).not.toHaveBeenCalled();
    expect(applyDefault).not.toHaveBeenCalled();
  expect((result as any).__appliedBy).toBe("BNGNF");
  });

  test("calls NPercentOff applicator when offer.type is NPercentOff", () => {
    const basketItem = { item: { itemId: "b", price: 2.0 }, quantity: 3 };
    const offer = { itemId: "b", type: DiscountType.NPercentOff, percentOff: 10 };

    const result = applyOfferCalculator(basketItem, offer as any);

    expect(applyNPercentOff).toHaveBeenCalledTimes(1);
    expect(applyNPercentOff).toHaveBeenCalledWith(basketItem, offer);
    expect(applyBNGNF).not.toHaveBeenCalled();
    expect(applyFixedPrice).not.toHaveBeenCalled();
    expect(applyDefault).not.toHaveBeenCalled();
  expect((result as any).__appliedBy).toBe("NPercentOff");
  });

  test("calls FixedPrice applicator when offer.type is FixedPrice", () => {
    const basketItem = { item: { itemId: "c", price: 3.0 }, quantity: 1 };
    const offer = { itemId: "c", type: DiscountType.FixedPrice, fixedPrice: 1.5 };

    const result = applyOfferCalculator(basketItem, offer as any);

    expect(applyFixedPrice).toHaveBeenCalledTimes(1);
    expect(applyFixedPrice).toHaveBeenCalledWith(basketItem, offer);
    expect(applyBNGNF).not.toHaveBeenCalled();
    expect(applyNPercentOff).not.toHaveBeenCalled();
    expect(applyDefault).not.toHaveBeenCalled();
  expect((result as any).__appliedBy).toBe("FixedPrice");
  });

  test("falls back to default applicator for unknown offer types", () => {
    const basketItem = { item: { itemId: "d", price: 4.0 }, quantity: 2 };
    const offer = { itemId: "d", type: "SomeOtherType", discount: 0.5 };

    const result = applyOfferCalculator(basketItem, offer as any);

    expect(applyDefault).toHaveBeenCalledTimes(1);
    expect(applyDefault).toHaveBeenCalledWith(basketItem, offer);
    expect(applyBNGNF).not.toHaveBeenCalled();
    expect(applyNPercentOff).not.toHaveBeenCalled();
    expect(applyFixedPrice).not.toHaveBeenCalled();
  expect((result as any).__appliedBy).toBe("DefaultOffer");
  });

  test("applyOffers dispatches correct applicators for multiple items", () => {
    const items = [
      { item: { itemId: "a", price: 1.0 }, quantity: 1 },
      { item: { itemId: "b", price: 2.0 }, quantity: 2 },
    ];

    const offers = [
      { itemId: "a", type: DiscountType.BNGNF, buyQuantity: 1, getQuantity: 1 },
      { itemId: "b", type: DiscountType.NPercentOff, percentOff: 50 },
    ];

    const result = applyOffers(items as any, offers as any);

    // Each applicator should have been called once with matching item and offer
    expect(applyBNGNF).toHaveBeenCalledTimes(1);
    expect(applyBNGNF).toHaveBeenCalledWith(items[0], offers[0]);

    expect(applyNPercentOff).toHaveBeenCalledTimes(1);
    expect(applyNPercentOff).toHaveBeenCalledWith(items[1], offers[1]);

    // Ensure resulting items were returned from mock applicators
  expect((result[0] as any).__appliedBy).toBe("BNGNF");
  expect((result[1] as any).__appliedBy).toBe("NPercentOff");
  });
});

