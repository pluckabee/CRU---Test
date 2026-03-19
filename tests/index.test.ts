import { basketPricer } from "../src/index";
import { DiscountType } from "../src/types";

describe("test basket pricer", () => {
    const catalog = [
        { itemId: "bakedBeans", displayName: "Baked Beans", price: 0.99 },
        { itemId: "biscuits", displayName: "Biscuits", price: 1.20 },
        { itemId: "sardines", displayName: "Sardines", price: 1.89 },
    ];

    const offers = [
        { itemId: "bakedBeans", type: DiscountType.BNGNF, buyQuantity: 2, getQuantity: 1 },
        { itemId: "sardines", type: DiscountType.NPercentOff, percentOff: 25 },
    ];

    test("BasketPricer - should calculate the total, subtotal and discount for a basket", () => {
        const items = [
            { itemId: "bakedBeans" },
            { itemId: "bakedBeans" },
            { itemId: "bakedBeans" },
            { itemId: "bakedBeans" },
            { itemId: "biscuits" },
        ];

        const expectedOutput = {
            subtotal: 5.16,
            discount: 0.99,
            total: 4.17
        };

        const basket = basketPricer(items, catalog, offers);
        expect(basket.subtotal).toEqual(expectedOutput.subtotal);
        expect(basket.discount).toEqual(expectedOutput.discount);
        expect(basket.total).toEqual(expectedOutput.total);
    }); 
});