import { User } from "./User.js";
export class Customer extends User {
    constructor() {
        super(...arguments);
        this.userId = "B424";
        this.name = "Bhavya";
        this.email = "bhavya@gmail.com";
    }
    displayRole() {
        console.log("Role: Customer");
    }
}
//# sourceMappingURL=Customer.js.map