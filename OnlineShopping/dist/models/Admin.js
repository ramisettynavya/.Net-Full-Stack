import { User } from "./User.js";
export class Admin extends User {
    constructor() {
        super(...arguments);
        this.userId = "A424";
        this.name = "Navya";
        this.email = "navya@gmail.com";
    }
    displayRole() {
        console.log("Role: Admin");
    }
    addProduct(product) {
        console.log("Product added:");
        product.displayProduct();
    }
    updateProduct(id, name, price) {
        console.log(`Product ${id} updated to ${name}, Price: ${price}`);
    }
    deleteProduct(id) {
        console.log(`Product ${id} deleted successfully`);
    }
}
//# sourceMappingURL=Admin.js.map