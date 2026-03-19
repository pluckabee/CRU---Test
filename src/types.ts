//Data Models
export enum DiscountType {
    BNGNF = "BNGNF",
    NPercentOff = "NPercentOff",
    NOff = "NOff",
    FixedPrice = "FixedPrice"
}

export type Item = {
    itemId: string, // Must be unique
}

export type CatalogItem = {
    itemId: string, // Must be unique
    displayName?: string,
    price: number
}

export type Catalog = CatalogItem[];

export type Offer = {
    itemId: string,
    type: DiscountType,
}

export type BasketItem = {
    item: string,
    quantity: number,
    price: number
    discount: number
    total: number
}

export type Basket = {
    items: BasketItem[],
    total: number,
    subtotal: number,
    discount: number
}

export interface BNGNFOffer extends Offer {
    buyQuantity: number,
    getQuantity: number
}

export interface NPercentOffOffer extends Offer {
    percentOff: number
}

export interface NOffOffer extends Offer {
    amountOff: number
}

export interface FixedPriceOffer extends Offer {
    fixedPrice: number
}

export type BasketPricer = (items: BasketItem[], catalog: Catalog, offers: Offer[]) => Basket;
export type OfferApplicator = (basket: Basket, offer: Offer, catalog: Catalog) => Basket;

export type ApplyBNGNFOffer = (item: Item, offer: BNGNFOffer) => BasketItem;