import { groupBasketItems, createBasketItems } from "../src/basket";
import { DiscountType } from "../src/types";

describe("testing basket functions", () => {
  test("groupBasketItems - should group the items in the basket", () => {
    const inputItems = [
      { itemId: "apple" },
      { itemId: "banana" },
      { itemId: "apple" },
    ];

    const expectedOutput = [
      { itemId: "apple", quantity: 2 },
      { itemId: "banana", quantity: 1 },
    ];
    expect(groupBasketItems(inputItems)).toEqual(expectedOutput);
  });

  test("createBasketItems - should create basket items with price and total", () => {
    const catalog = [
        { itemId: "apple", price: 1.0 },
        { itemId: "banana", price: 0.5 },
      ];

    const inputItems = [
      { itemId: "apple" },
      { itemId: "banana" },
      { itemId: "apple" },
    ];

    const expectedOutput = [
      { item: "apple", quantity: 2, price: 1.0, discount: 0, total: 2.0 },
      { item: "banana", quantity: 1, price: 0.5, discount: 0, total: 0.5 },
    ];

    expect(createBasketItems(inputItems, catalog)).toEqual(expectedOutput);
  });
});

