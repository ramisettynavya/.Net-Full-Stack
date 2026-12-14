import { User } from "./User.js";
import { Product } from "./Product.js";
import { ProductOperations } from "../interfaces/ProductOperations.js";
export declare class Admin extends User implements ProductOperations {
    userId: string;
    name: string;
    email: string;
    displayRole(): void;
    addProduct(product: Product): void;
    updateProduct(id: number, name: string, price: number): void;
    deleteProduct(id: number): void;
}
//# sourceMappingURL=Admin.d.ts.map