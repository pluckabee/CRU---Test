import {
  groupBasketItems,
  createBasketItems,
  calculateDiscount,
  calculateSubtotal,
  getBestDiscount,
} from "../../src/basket/_index";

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
      {
        item: {
          itemId: "apple",
          price: 1.0,
        },
        quantity: 2,
      },
      { item: { itemId: "banana", price: 0.5 }, quantity: 1 },
    ];

    expect(createBasketItems(inputItems, catalog)).toEqual(expectedOutput);
  });

  test("createBasketItems - should not include items not in the catalog", () => {
    const catalog = [{ itemId: "apple", price: 1.0 }];

    const inputItems = [
      { itemId: "apple" },
      { itemId: "banana" },
      { itemId: "apple" },
    ];

    const expectedOutput = [
      {
        item: {
          itemId: "apple",
          price: 1.0,
        },
        quantity: 2,
      },
    ];

    expect(createBasketItems(inputItems, catalog)).toEqual(expectedOutput);
  
  });

  describe("calculateDiscount - should calculate the best discount for each item", () => {
    test("should calculate the discount for each item", () => {
      const basketItems = [
        {
          item: { itemId: "apple", price: 1.0 },
          quantity: 2,
          price: 1.0,
          applicableOffers: [
            { itemId: "apple", discount: 0.5, type: "DefaultDiscount" },
          ],
        },
        {
          item: { itemId: "banana", price: 0.5 },
          quantity: 1,
          price: 0.5,
          applicableOffers: [
            { itemId: "banana", discount: 0.2, type: "DefaultDiscount" },
          ],
        },
      ];

      const expectedDiscount = 0.7;
      expect(calculateDiscount(basketItems)).toEqual(expectedDiscount);
    });

    test("should calculate the best discount for each item", () => {
      const basketItems = [
        {
          item: { itemId: "apple", price: 1.0 },
          quantity: 2,
          price: 1.0,
          applicableOffers: [
            { itemId: "apple", discount: 0.5, type: "DefaultDiscount" },
            { itemId: "apple", discount: 0.3, type: "DefaultDiscount" },
          ],
        },
        {
          item: { itemId: "banana", price: 0.5 },
          quantity: 1,
          price: 0.5,
          applicableOffers: [
            { itemId: "banana", discount: 0.1, type: "DefaultDiscount" },
            { itemId: "banana", discount: 0.2, type: "DefaultDiscount" },
          ],
        },
      ];

      const expectedDiscount = 0.7;
      expect(calculateDiscount(basketItems)).toEqual(expectedDiscount);
    });
  });

  describe("calculateSubtotal - should calculate the subtotal for the basket items", () => {
    test("should calculate the subtotal for the basket items", () => {
      const basketItems = [
        {
          item: { itemId: "apple", price: 1.0 },
          quantity: 2,
        },
        {
          item: { itemId: "banana", price: 0.5 },
          quantity: 1,
        },
      ];

      const expectedSubtotal = 2.5;
      expect(calculateSubtotal(basketItems)).toEqual(expectedSubtotal);
    });
  });

  describe("getBestDiscount - should return the best discount for a basket item", () => {
    test("should return the best discount for a basket item", () => {
      const basketItem = {
        item: { itemId: "apple", price: 1.0 },
        quantity: 2,
        price: 1.0,
        applicableOffers: [
          { itemId: "apple", discount: 0.5, type: "DefaultDiscount" },
          { itemId: "apple", discount: 0.3, type: "DefaultDiscount" },
        ],
      };

      const expectedBestDiscount = 0.5;
      expect(getBestDiscount(basketItem.applicableOffers)).toEqual(expectedBestDiscount);
    });
  });
});
