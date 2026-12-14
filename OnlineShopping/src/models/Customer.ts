import { User } from "./User.js";

export class Customer extends User {

    userId = "B424";
    name = "Bhavya";
    email = "bhavya@gmail.com";

    displayRole(): void {
        console.log("Role: Customer");
    }

}