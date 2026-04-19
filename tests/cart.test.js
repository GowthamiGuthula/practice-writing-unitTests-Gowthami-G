//Write tests for each method in the cart.js module, covering:
// ■ Positive Tests: Valid inputs producing expected results.
// ■ Negative Tests: Invalid inputs handled gracefully.
// ■ Edge Cases: Unusual or extreme values.
// 3. Run the Tests:
// ○ Use npm test to execute the tests and verify that all pass.
// 4. Refactor:
// ○ If any tests fail, modify the implementation in cart.js to pass all tests.
// Example Scenarios for Testing:
// 1. addItem
// ○ Positive: Add a new item with a valid name and quantity.
// ○ Negative: Add an item with a negative quantity.
// ○ Edge Case: Add an item with a quantity of 0.
// 2. removeItem
// ○ Positive: Remove an existing item from the cart.
// ○ Negative: Attempt to remove an item not in the cart
// ○ Edge Case: Remove an item from an empty cart.
// 3. getTotalItems
// ○ Positive: Calculate the total number of items correctly.
// ○ Negative: Handle an empty cart.
// ○ Edge Case: Calculate with large quantities

const { addItem, removeItem, getTotalItems } = require('../cart');
    let cart;
beforeEach(() => {
        cart = [];
    });
 

describe('addItem', () => {
    test('should add a new item with valid name and quantity', () => {
        const result = addItem(cart, 'Apple', 3);
        expect(result).toEqual([{ item: 'Apple', quantity: 3 }]);
    });

    test('should throw an error when adding an item with negative quantity', () => {
        expect(() => addItem(cart, 'Banana', -2)).toThrow('Quantity cannot be negative');
    }
    );

    test('should not add an item with a quantity of 0', () => {
        const result = addItem(cart, 'Orange', 0);
        expect(result).toEqual([]);
    });     
});

    describe('removeItem', () => {
    test('should remove an existing item from the cart', () => {
        addItem(cart, 'Apple', 3);
        const result = removeItem(cart, 'Apple');
        expect(result).toEqual([]);
    });     
    test('should throw an error when attempting to remove an item not in the cart', () => {
        expect(() => removeItem(cart, 'Banana')).toThrow('Item not found in cart');
    }
    );
    test('should throw an error when attempting to remove an item from an empty cart', () => {
        expect(() => removeItem(cart, 'Orange')).toThrow('Item not found in cart');
    });     
});

describe('getTotalItems', () => {   
    test('should calculate the total number of items correctly', () => {
        addItem(cart, 'Apple', 3);
        addItem(cart, 'Banana', 2);
        const result = getTotalItems(cart);
        expect(result).toBe(5);
    }
    );
    test('should return 0 for an empty cart', () => {
        const result = getTotalItems(cart);
        expect(result).toBe(0);
    }
    );
    test('should calculate total items with large quantities', () => {
        addItem(cart, 'Apple', 1000);
        addItem(cart, 'Banana', 2000);
        const result = getTotalItems(cart);
        expect(result).toBe(3000);
    }
    );
});         