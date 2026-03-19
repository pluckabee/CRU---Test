import { basketPricer } from "../../src/basket/BasketPricer";

/**
 * The project doesn't expose a class-based API by default. For the purposes
 * of these tests we create a thin default-class wrapper (like a library might
 * provide) and verify it behaves the same as the functional API.
 */
export default class DefaultBasketPricer {
  catalog: any;
  offers: any[];
  logger?: any;

  constructor(catalog: any, offers: any[] = [], logger?: any) {
    this.catalog = catalog;
    this.offers = offers;
    this.logger = logger;
  }

  price(items: { itemId: string }[]) {
    return basketPricer(items, this.catalog, this.offers, this.logger);
  }

  setOffers(offers: any[]) {
    this.offers = offers;
  }
}

describe("DefaultBasketPricer (class wrapper)", () => {
  const catalog = [
    { itemId: "bakedBeans", displayName: "Baked Beans", price: 1 },
    { itemId: "biscuits", displayName: "Biscuits", price: 3 },
  ];

  test("constructor and price() parity with functional API", () => {
    const offers: any[] = [];
    const items = [{ itemId: "bakedBeans" }, { itemId: "biscuits" }];

    const instance = new DefaultBasketPricer(catalog, offers);
    const classResult = instance.price(items);
    const funcResult = basketPricer(items, catalog, offers);

    expect(classResult.subtotal).toEqual(funcResult.subtotal);
    expect(classResult.discount).toEqual(funcResult.discount);
    expect(classResult.total).toEqual(funcResult.total);
  });

  test("setOffers changes pricing for subsequent calls", () => {
    const instance = new DefaultBasketPricer(catalog, []);
    const items = [
      { itemId: "bakedBeans" },
      { itemId: "bakedBeans" },
      { itemId: "bakedBeans" },
    ];

    const before = instance.price(items);

    instance.setOffers([{ itemId: "bakedBeans", type: "DefaultDiscount", discount: 0.5 }]);

    const after = instance.price(items);

    expect(before.discount).toBe(0);
    expect(after.discount).toBeCloseTo(1.5);
  });
});
