export interface Logger { 
    log: (message: string) => void;
    error: (message: string) => void;
}

export enum DiscountType {
    BNGNF = "BNGNF",
    NPercentOff = "NPercentOff",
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
    type: DiscountType | string,
}

export type BasketItem = {
    item: string,
    quantity: number,
    price: number,
    applicableOffers?: AppliedOffer[],
}

export type Basket = {
    items: BasketItem[],
    total: number,
    subtotal: number,
    discount: number
}

export interface AppliedOffer extends Offer {
    discount: number
}

export interface DefaultOffer extends Offer {
    discount: number
}

export interface BNGNFOffer extends Offer {
    buyQuantity: number,
    getQuantity: number
}

export interface NPercentOffOffer extends Offer {
    percentOff: number
}

export interface FixedPriceOffer extends Offer {
    fixedPrice: number
}

export type BasketPricer = (items: BasketItem[], catalog: Catalog, offers: Offer[]) => Basket;
export type OfferApplicator = (basket: Basket, offer: Offer, catalog: Catalog) => Basket;

export type ApplyBNGNFOffer = (item: Item, offer: BNGNFOffer) => BasketItem;