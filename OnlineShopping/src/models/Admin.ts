import { User } from "./User.js";
import { Product } from "./Product.js";
import { ProductOperations } from "../interfaces/ProductOperations.js";

export class Admin extends User implements ProductOperations {

    userId = "A424";
    name = "Navya";
    email = "navya@gmail.com";

    displayRole(): void {
        console.log("Role: Admin");
    }

    addProduct(product: Product): void {
        console.log("Product added:");
        product.displayProduct();
    }

    updateProduct(id: number, name: string, price: number): void {
        console.log(`Product ${id} updated to ${name}, Price: ${price}`);
    }

    deleteProduct(id: number): void {
        console.log(`Product ${id} deleted successfully`);
    }
}