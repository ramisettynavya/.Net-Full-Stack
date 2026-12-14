export var ShoppingUtils;
(function (ShoppingUtils) {
    let counter = 1000;
    function calculateTotal(price, quantity) {
        return price * quantity;
    }
    ShoppingUtils.calculateTotal = calculateTotal;
    function calculateDiscount(total, couponCode) {
        if (couponCode === "SAVE10")
            return total * 0.1;
        if (couponCode === "SAVE20")
            return total * 0.2;
        return 0;
    }
    ShoppingUtils.calculateDiscount = calculateDiscount;
    function generateOrderId() {
        counter++;
        return `ORD${counter}`;
    }
    ShoppingUtils.generateOrderId = generateOrderId;
})(ShoppingUtils || (ShoppingUtils = {}));
//# sourceMappingURL=ShoppingUtils.js.map