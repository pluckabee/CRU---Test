import type { BasketItem, Catalog, } from './types';

export function groupBasketItems(items: { itemId: string }[]): { itemId: string, quantity: number }[] {
    return items.reduce((acc, item) => {
        const existingItem = acc.find(i => i.itemId === item.itemId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            acc.push({ itemId: item.itemId, quantity: 1 });
        }
        return acc;
    }, [] as { itemId: string, quantity: number }[]);
}

export function createBasketItems(items: { itemId: string }[], catalog: Catalog): BasketItem[] {
    const groupedItems = groupBasketItems(items);
    return groupedItems.map(groupedItem => {
        const catalogItem = catalog.find(i => i.itemId === groupedItem.itemId);
        if (!catalogItem) {
            throw new Error(`Item ${groupedItem.itemId} not found in catalog`);
        }
        return {
            item: groupedItem.itemId,
            quantity: groupedItem.quantity,
            price: catalogItem.price,
            discount: 0,
            total: catalogItem.price * groupedItem.quantity
        };
    });
}


export function calculateSubtotal(basketItems: BasketItem[]): number {
    return basketItems.reduce((acc, item) => acc + (item.price * item.quantity), 0);
}

export function calculateDiscount(basketItems: BasketItem[]): number {
    return basketItems.reduce((acc, item) => acc + item.discount, 0);
}

export function calculateTotal(subtotal: number, discount: number): number {
    return subtotal - discount;
}

