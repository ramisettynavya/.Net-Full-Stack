import { Product } from "../models/Product.js";
export interface ProductOperations {
    addProduct(product: Product): void;
    updateProduct(id: number, name: string, price: number): void;
    deleteProduct(id: number): void;
}
//# sourceMappingURL=ProductOperations.d.ts.map