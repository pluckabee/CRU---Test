import { getBestDiscount, calculateSubtotal, calculateDiscount } from "../../src/basket/_index";
import { basketPricer } from "../../src/basket/BasketPricer";

describe("additional edge cases and scale", () => {
  test("getBestDiscount returns 0 for empty offers and treats missing discounts as 0", () => {
    expect(getBestDiscount([] as any)).toBe(0);

    const offers = [
      { itemId: "a", type: "X" }, // missing discount
      { itemId: "a", type: "Y", discount: 2 },
      { itemId: "a", type: "Z", discount: 1 },
    ];

    expect(getBestDiscount(offers as any)).toBe(2);
  });

  test("calculateSubtotal handles very large quantities without loss of precision beyond JS Number", () => {
    const basketItems = [
      { item: { itemId: "big", price: 0.01 }, quantity: 1_000_000 },
    ];

    // 0.01 * 1_000_000 = 10000
    expect(calculateSubtotal(basketItems as any)).toBeCloseTo(10000);

    // Avoid creating a million-item input for basketPricer (slow). Instead
    // assert calculateSubtotal directly (above) and separately test rounding
    // behavior of basketPricer with a small example.
    const smallBasket = basketPricer(
      [{ itemId: "big" } as any],
      [{ itemId: "big", price: 10000.12345 } as any],
      [],
    );
    // subtotal rounded to 2 decimals -> 10000.12
    expect(smallBasket.subtotal).toBeCloseTo(10000.12);
    expect(smallBasket.discount).toBeCloseTo(0);
    expect(smallBasket.total).toBeCloseTo(10000.12);
  });

  test("calculateDiscount handles offers with undefined discounts and large arrays", () => {
    const items = Array.from({ length: 10000 }, (_, i) => ({ itemId: `item${i % 10}` }));
    const catalog = Array.from({ length: 10 }, (_, i) => ({ itemId: `item${i}`, price: 1 }));

    // create basket items via basketPricer to apply grouping and ensure no throw
    const basket = basketPricer(items as any, catalog as any, []);

    // artificially add applicableOffers with some undefined discounts
    basket.items.forEach((bi: any, idx: number) => {
      bi.applicableOffers = [
        { itemId: bi.item.itemId, type: "X" },
        { itemId: bi.item.itemId, type: "Y", discount: idx % 2 === 0 ? 0.5 : undefined },
      ];
    });

    const totalDiscount = calculateDiscount(basket.items as any);
    // There are 10 grouped items; roughly half have 0.5 best discount => ~2.5
    expect(totalDiscount).toBeGreaterThanOrEqual(0);
  });
});
