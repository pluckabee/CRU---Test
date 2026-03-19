import {
  groupBasketItems,
  createBasketItems,
  calculateSubtotal,
  calculateDiscount,
  getBestDiscount,
} from "../../src/basket/_index";
import { basketPricer } from "../../src/basket/BasketPricer";

describe("basket utilities - edge cases", () => {
  test("groupBasketItems handles empty array and grouping", () => {
    expect(groupBasketItems([])).toEqual([]);

    const items = [
      { itemId: "a" },
      { itemId: "a" },
      { itemId: "b" },
      { itemId: "a" },
      { itemId: "b" },
    ];

    const grouped = groupBasketItems(items);
    // ordering is by first-seen item
    expect(grouped).toEqual([
      { itemId: "a", quantity: 3 },
      { itemId: "b", quantity: 2 },
    ]);
  });

  test("createBasketItems filters unknown catalog items and maps quantities", () => {
    const items = [
      { itemId: "a" },
      { itemId: "x" },
      { itemId: "a" },
      { itemId: "b" },
    ];

    const catalog = [
      { itemId: "a", price: 1.0 },
      { itemId: "b", price: 2.0 },
    ];

    const basketItems = createBasketItems(items, catalog as any);
    expect(basketItems).toHaveLength(2);
    const a = basketItems.find((i) => i.item.itemId === "a");
    const b = basketItems.find((i) => i.item.itemId === "b");
    expect(a?.quantity).toBe(2);
    expect(b?.quantity).toBe(1);
  });

  test("calculateSubtotal works with empty and decimal prices", () => {
    expect(calculateSubtotal([])).toBe(0);

    const basketItems = [
      { item: { itemId: "a", price: 1.235 }, quantity: 3 },
    ];

    // 1.235 * 3 = 3.705
    expect(calculateSubtotal(basketItems as any)).toBeCloseTo(3.705);
  });

  test("getBestDiscount and calculateDiscount pick the largest discount (including negatives)", () => {
    const offers = [
      { itemId: "a", type: "X", discount: 0.5 },
      { itemId: "a", type: "Y", discount: 1.25 },
      { itemId: "a", type: "Z", discount: 0 },
    ];

    expect(getBestDiscount(offers as any)).toBeCloseTo(1.25);

    const basketItems = [
      { item: { itemId: "a", price: 10 }, quantity: 1, applicableOffers: offers },
      { item: { itemId: "b", price: 5 }, quantity: 1 },
    ];

    // only first item has offers; discount should be 1.25
    expect(calculateDiscount(basketItems as any)).toBeCloseTo(1.25);

    // if only negative discounts exist, pick the least-negative (largest)
    const negOffers = [
      { itemId: "a", type: "X", discount: -2 },
      { itemId: "a", type: "Y", discount: -1 },
    ];
    expect(getBestDiscount(negOffers as any)).toBe(-1);
  });

  test("basketPricer rounds subtotal, discount and total to 2 decimals and ignores unknown items", () => {
    const items = [
      { itemId: "a" },
      { itemId: "unknown" },
    ];

    const catalog = [
      { itemId: "a", price: 1.235 },
    ];

    const offers: any[] = [];

    const basket = basketPricer(items as any, catalog as any, offers);

    // subtotal 1.235 rounded to 2 decimals -> 1.24
    expect(basket.subtotal).toBeCloseTo(1.24);
    expect(basket.discount).toBeCloseTo(0);
    expect(basket.total).toBeCloseTo(1.24);
    // unknown item should be ignored
    expect(basket.items).toHaveLength(1);
  });
});
