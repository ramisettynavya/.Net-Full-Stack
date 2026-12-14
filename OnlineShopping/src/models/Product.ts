export class Product {
    private productId: number;
    private productName: string;
    private price: number;

    constructor(id: number, name: string, price: number) {
        this.productId = id;
        this.productName = name;
        this.price = price;
    }

    getProductId(): number {
        return this.productId;
    }

    getProductName(): string {
        return this.productName;
    }

    getPrice(): number {
        return this.price;
    }

    setProductName(name: string): void {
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
    displayProduct(): void {
        console.log(this.productId, this.productName, this.price);
    }
}