"use strict";
// University Managment System
class Person {
    namee = "ravi";
    agee = 25;
    displayDetails() {
        console.log(`Person name is ${this.namee} and age is ${this.agee} `);
    }
}
class Student extends Person {
    rollnum = 4274;
    attendClass() {
        console.log(`${this.namee}, rollno is ${this.rollnum}`);
    }
}
class Teacher extends Person {
    subject = "AI";
    teach() {
        console.log(`${this.namee} likes teaching ${this.subject}`);
    }
}
class ResearchStudent extends Student {
    researchtopic = "DeepFakes";
    submitThesis() {
        console.log(`${this.namee} has submitted thesis on ${this.researchtopic}`);
    }
    conductResearch() {
        console.log("Researcher conducts the research");
    }
}
let std1 = new ResearchStudent();
std1.displayDetails();
std1.attendClass();
std1.conductResearch();
std1.submitThesis();
//Commerce Application
class User {
    userId = 4274;
    namee = "navya";
    login() {
        console.log("user", this.userId, "has logged in");
    }
    logout() {
        console.log(`user ${this.userId} has logged out`);
    }
}
class Customer extends User {
    placeOrder() {
        console.log(`${this.namee} has placed an order`);
    }
    viewOrders() {
        console.log(`${this.namee} has viewed their orders`);
    }
}
class Seller extends User {
    addProduct() {
        console.log(`${this.namee} with userid ${this.userId} has added a product `);
    }
    manageProducts() {
        console.log(`Manage products of user ${this.userId}`);
    }
}
class PremiumCustomer extends Customer {
    discount = 10;
    applyDiscount() {
        console.log(`${this.discount} is given to the user ${this.namee}`);
    }
}
class PremiumBuyer extends PremiumCustomer {
    makePayment() {
        console.log(`the user ${this.namee} has got disc ${this.discount} is making a payment `);
    }
    membership = "Premium";
    buyProduct() {
        console.log(`by making payment the user ${this.userId} has got ${this.membership} membership`);
    }
}
let pb1 = new PremiumBuyer();
let u1 = new Customer();
u1.login();
u1.placeOrder();
u1.viewOrders();
pb1.applyDiscount();
pb1.makePayment();
pb1.buyProduct();
