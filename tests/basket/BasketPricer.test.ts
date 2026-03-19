import { basketPricer } from "../../src/basket/BasketPricer";
import { DiscountType, Offer } from "../../src/types";

describe("BasketPricer: Core: Simple ", () => {
  const catalog = [
    { itemId: "bakedBeans", displayName: "Baked Beans", price: 1 },
    { itemId: "biscuits", displayName: "Biscuits", price: 3 },
    { itemId: "sardines", displayName: "Sardines", price: 2 },
  ];

  describe("Multiple Offer types: ", () => {
    const offers = [
      {
        itemId: "bakedBeans",
        type: DiscountType.BNGNF,
        buyQuantity: 2,
        getQuantity: 1,
      },
      {
        itemId: "sardines",
        type: DiscountType.NPercentOff,
        percentOff: 25,
      },
    ];

    test.each([
      {
        items: [
          { itemId: "bakedBeans" },
          { itemId: "bakedBeans" },
          { itemId: "bakedBeans" },
          { itemId: "bakedBeans" },
          { itemId: "biscuits" },
        ],
        expectedOutput: {
          subtotal: 7,
          discount: 1,
          total: 6,
        },
      },
      {
        items: [
          { itemId: "bakedBeans" },
          { itemId: "bakedBeans" },
          { itemId: "bakedBeans" },
          { itemId: "bakedBeans" },
          { itemId: "sardines" },
          { itemId: "biscuits" },
        ],
        expectedOutput: {
          subtotal: 9,
          discount: 1.5,
          total: 7.5,
        },
      },
    ])(
      "Should calculate the total, subtotal and discount for a basket",
      ({ items, expectedOutput }) => {
        const basket = basketPricer(items, catalog, offers);
        expect(basket.subtotal).toEqual(expectedOutput.subtotal);
        expect(basket.discount).toEqual(expectedOutput.discount);
        expect(basket.total).toEqual(expectedOutput.total);
      },
    );
  });

  describe("Multiple offers on the same item: ", () => {
    const offers = [
      {
        itemId: "bakedBeans",
        type: DiscountType.BNGNF,
        buyQuantity: 2,
        getQuantity: 1,
        discount: null,
      },
      {
        itemId: "bakedBeans",
        type: "DefaultDiscount",
        discount: 0.1,
      },
    ];

    test("Should apply the best offer for the item - BOGOF", () => {
      const items = [
        { itemId: "bakedBeans" },
        { itemId: "bakedBeans" },
        { itemId: "bakedBeans" },
      ];
      const expectedOutput = {
        subtotal: 3,
        discount: 1,
        total: 2,
      };
      const basket = basketPricer(items, catalog, offers);
      expect(basket.subtotal).toEqual(expectedOutput.subtotal);
      expect(basket.discount).toEqual(expectedOutput.discount);
      expect(basket.total).toEqual(expectedOutput.total);
    });
  });

  describe("Multiple offers on the same item - DefaultDiscount: ", () => {
    const offers = [
      {
        itemId: "bakedBeans",
        type: DiscountType.BNGNF,
        buyQuantity: 2,
        getQuantity: 1,
        discount: null,
      },
      {
        itemId: "bakedBeans",
        type: "DefaultDiscount",
        discount: 0.5,
      },
    ];

    test("Should apply the best offer for the item", () => {
      const items = [
        { itemId: "bakedBeans" },
        { itemId: "bakedBeans" },
        { itemId: "bakedBeans" },
      ];
      const expectedOutput = {
        subtotal: 3,
        discount: 1.5,
        total: 1.5,
      };
      const basket = basketPricer(items, catalog, offers);
      expect(basket.subtotal).toEqual(expectedOutput.subtotal);
      expect(basket.discount).toEqual(expectedOutput.discount);
      expect(basket.total).toEqual(expectedOutput.total);
    });
  });

  describe("Offers with invalid discount values: ", () => {});
});

describe("BasketPricer: Core Complex: ", () => {
  const catalog = [
    { itemId: "bakedBeans", displayName: "Baked Beans", price: 0.99 },
    { itemId: "biscuits", displayName: "Biscuits", price: 1.2 },
    { itemId: "sardines", displayName: "Sardines", price: 1.89 },
  ];

  describe("Multiple Offer types: ", () => {
    const offers = [
      {
        itemId: "bakedBeans",
        type: DiscountType.BNGNF,
        buyQuantity: 2,
        getQuantity: 1,
        discount: null,
      },
      {
        itemId: "sardines",
        type: DiscountType.NPercentOff,
        percentOff: 25,
        discount: null,
      },
    ];

    test.each([
      {
        items: [
          { itemId: "bakedBeans" },
          { itemId: "bakedBeans" },
          { itemId: "bakedBeans" },
          { itemId: "bakedBeans" },
          { itemId: "biscuits" },
        ],
        expectedOutput: {
          subtotal: 5.16,
          discount: 0.99,
          total: 4.17,
        },
      },
      {
        items: [
          { itemId: "bakedBeans" },
          { itemId: "bakedBeans" },
          { itemId: "bakedBeans" },
          { itemId: "bakedBeans" },
          { itemId: "sardines" },
          { itemId: "biscuits" },
        ],
        expectedOutput: {
          subtotal: 7.05,
          discount: 1.46,
          total: 5.59,
        },
      },
    ])(
      "Should calculate the total, subtotal and discount for a basket",
      ({ items, expectedOutput }) => {
        const basket = basketPricer(items, catalog, offers);
        expect(basket.subtotal).toEqual(expectedOutput.subtotal);
        expect(basket.discount).toEqual(expectedOutput.discount);
        expect(basket.total).toEqual(expectedOutput.total);
      },
    );
  });

  describe("No offers: ", () => {
    const offers = [] as Offer[];
    test("Should calculate the total, subtotal and discount for a basket with no offers", () => {
      const items = [
        { itemId: "bakedBeans" },
        { itemId: "bakedBeans" },
        { itemId: "biscuits" },
      ];
      const expectedOutput = {
        subtotal: 3.18,
        discount: 0,
        total: 3.18,
      };
      const basket = basketPricer(items, catalog, offers);
      expect(basket.subtotal).toEqual(expectedOutput.subtotal);
      expect(basket.discount).toEqual(expectedOutput.discount);
      expect(basket.total).toEqual(expectedOutput.total);
    });
  });

  describe("Multiple offers on the same item: ", () => {
    const offers = [
      {
        itemId: "bakedBeans",
        type: DiscountType.BNGNF,
        buyQuantity: 2,
        getQuantity: 1,
        discount: null,
      },
      {
        itemId: "bakedBeans",
        type: "DefaultDiscount",
        discount: 0.1,
      },
    ];

    test("Should apply the best offer for the item - BOGOF", () => {
      const items = [
        { itemId: "bakedBeans" },
        { itemId: "bakedBeans" },
        { itemId: "bakedBeans" },
      ];
      const expectedOutput = {
        subtotal: 2.97,
        discount: 0.99,
        total: 1.98,
      };
      const basket = basketPricer(items, catalog, offers);
      expect(basket.subtotal).toEqual(expectedOutput.subtotal);
      expect(basket.discount).toEqual(expectedOutput.discount);
      expect(basket.total).toEqual(expectedOutput.total);
    });
  });

  describe("Multiple offers on the same item - DefaultDiscount: ", () => {
    const offers = [
      {
        itemId: "bakedBeans",
        type: DiscountType.BNGNF,
        buyQuantity: 2,
        getQuantity: 1,
        discount: null,
      },
      {
        itemId: "bakedBeans",
        type: "DefaultDiscount",
        discount: 0.5,
      },
    ];

    test("Should apply the best offer for the item", () => {
      const items = [
        { itemId: "bakedBeans" },
        { itemId: "bakedBeans" },
        { itemId: "bakedBeans" },
      ];
      const expectedOutput = {
        subtotal: 2.97,
        discount: 1.5,
        total: 1.47,
      };
      const basket = basketPricer(items, catalog, offers);
      expect(basket.subtotal).toEqual(expectedOutput.subtotal);
      expect(basket.discount).toEqual(expectedOutput.discount);
      expect(basket.total).toEqual(expectedOutput.total);
    });
  });

  describe("Offers with invalid discount values: ", () => {});
});

describe("BasketPricer: Edge Cases", () => {
  const catalog = [
    { itemId: "bakedBeans", displayName: "Baked Beans", price: 0.99 },
    { itemId: "biscuits", displayName: "Biscuits", price: 1.2 },
    { itemId: "sardines", displayName: "Sardines", price: 1.89 },
  ];

  const offers = [
    {
      itemId: "bakedBeans",
      type: DiscountType.BNGNF,
      buyQuantity: 2,
      getQuantity: 1,
      discount: null,
    },
    {
      itemId: "sardines",
      type: DiscountType.NPercentOff,
      percentOff: 25,
      discount: null,
    },
  ];

  describe("Items in basket not in catalog: ", () => {
    const items = [
      { itemId: "bakedBeans" },
      { itemId: "unknownItem" },
      { itemId: "biscuits" },
    ];
    test("Should ignore items that are not in the catalog", () => {
      const expectedOutput = {
        subtotal: 2.19,
        discount: 0,
        total: 2.19,
      };
      const basket = basketPricer(items, catalog, offers);
      expect(basket.subtotal).toEqual(expectedOutput.subtotal);
      expect(basket.discount).toEqual(expectedOutput.discount);
      expect(basket.total).toEqual(expectedOutput.total);
    });

    test("Should ignore offers for items that are not in the catalog", () => {
      const invalidOffers = [
        ...offers,
        {
          itemId: "unknownItem",
          type: DiscountType.NPercentOff,
          percentOff: 50,
          discount: null,
        } as Offer,
      ];
      const expectedOutput = {
        subtotal: 2.19,
        discount: 0,
        total: 2.19,
      };
      const basket = basketPricer(items, catalog, invalidOffers);
      expect(basket.subtotal).toEqual(expectedOutput.subtotal);
      expect(basket.discount).toEqual(expectedOutput.discount);
      expect(basket.total).toEqual(expectedOutput.total);
    });
  });
});
