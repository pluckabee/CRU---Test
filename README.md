# install dependencies
`npm install`

# run tests
`npm run test`

# run test coverage
`npm run test:coverage`

# Basket Pricer Usage
Import `basketPricer` from `src/basket/BasketPricer.ts`

run `basketPricer` with list of basic basket items, the catalog and available offers to receive a basket with total, subtotal and discount.

Included in the basket is an items array which lists items as groups with the applicable offers listed

The basketPricer component will apply the more favourable discount if there are multiple

# Offer Calculator
The library comes with a supplied offer calculator with some base offers. If a consumer has more complex offer needs they can supply their own offer calculator

Each offer type has its own file and method in the offers folder which is pulled into the Offer calculator switch statement

BNGNF - Buy N get N Free
Can be used for your basic BOGOF offer or more complex amounts of items

NPercent Off 
Get specified percent off the item

Fixed Price
Sets the item to the new fixed price

Default
All other offers come under default which give a money off amount given a buy quantity (default 1)

This allows non complex offers to be added without having to add new offer rules to the codebase.

offer calculators are functional and can be imported separately to allow for more flexibility for the user

The separate item list allows for the items and their discounts to be listed individually 
