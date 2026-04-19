// Practice: Writing Unit Tests
// Instructions
// Implement and test a basic shopping cart module. The module should include the
// following methods:
// 1. addItem(cart, item, quantity): Adds an item to the cart.
// 2. removeItem(cart, item): Removes an item from the cart.
// 3. getTotalItems(cart): Returns the total number of items in the cart.
// Tasks
// 1. Define the Module:
// ○ Create a file named cart.js and define the required methods.
// ○ Export the methods using module.exports.
// 2. Write Unit Tests:
// ○ Create a tests folder and add a file named cart.test.js.
// ○ Write tests for each method in the cart.js module, covering:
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

// cart.js

const cart = [];
function addItem(cart, item, quantity) {
    if (quantity < 0) {
        throw new Error('Quantity cannot be negative');
    }   
    if (quantity === 0) {
        return;
    }   
    const existingItem = cart.find(cartItem => cartItem.item === item);
    if (existingItem) {
        existingItem.quantity += quantity;
    } else {
        cart.push({ item, quantity });
    }   
    return cart;
}

function removeItem(cart, item) {
    const index = cart.findIndex(cartItem => cartItem.item === item);
    if (index === -1) {
        throw new Error('Item not found in cart');
    }   
    cart.splice(index, 1);
    return cart;
}

function getTotalItems(cart) {
    return cart.reduce((total, cartItem) => total + cartItem.quantity, 0);
}
module.exports = {
    addItem,
    removeItem,
    getTotalItems
};  

