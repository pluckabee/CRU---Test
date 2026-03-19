calculateDiscount - Round to 2 decimal places

index.tests.ts line 28
Test multiple item lists

Add "should not overwrite existing offers" tests to Offer tests

NPercentOff
Apply discount amount to a single item and round to the neared 2 decimal places to get whole pennies then multiply by quantity

write the OfferCalculator tests

These tests duplicate efforts elsewhere. Lets use mocks and dependency injection to just test that the correct offer applyer has been called in the switch statement

Add extra tests separate from the existing tests to add more coverage and edge cases so we can find potential errors in the code.

>Would you like me to:

Add more edge cases (e.g., very large quantities, performance tests)?
Refactor getBestDiscount to be safer for direct calls (and update tests accordingly)?

Yes do both