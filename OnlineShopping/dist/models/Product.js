export class Product {
    constructor(id, name, price) {
        this.productId = id;
        this.productName = name;
        this.price = price;
    }
    getProductId() {
        return this.productId;
    }
    getProductName() {
        return this.productName;
    }
    getPrice() {
        return this.price;
    }
    setProductName(name) {
        this.productName = name;
    }
    /*setPrice(price: number): void {
        if (price < 0) {
            console.log("Price cannot be negative");
        } else {
            this.price = price;
        }
    }
*/
    displayProduct() {
        console.log(this.productId, this.productName, this.price);
    }
}
//# sourceMappingURL=Product.js.map