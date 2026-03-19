calculateDiscount - Round to 2 decimal places

index.tests.ts line 28
Test multiple item lists

Add "should not overwrite existing offers" tests to Offer tests

NPercentOff
Apply discount amount to a single item and round to the neared 2 decimal places to get whole pennies then multiply by quantity

write the OfferCalculator tests

These tests duplicate efforts elsewhere. Lets use mocks and dependency injection to just test that the correct offer applyer has been called in the switch statement