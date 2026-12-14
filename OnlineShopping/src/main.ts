import { Admin } from "./models/Admin.js";
import { Customer } from "./models/Customer.js";
import { Product } from "./models/Product.js";
import { Storage } from "./generics/Storage.js";
import { ShoppingUtils } from "./utils/ShoppingUtils.js";

let admin = new Admin();
let customer = new Customer();

admin.login();
admin.displayRole();

customer.login();
customer.displayRole();

let p1 = new Product(1, "Laptop", 50000);
let p2 = new Product(2, "Mobile", 20000);

let productStorage = new Storage<Product>();

productStorage.addItem(p1);
productStorage.addItem(p2);

admin.addProduct(p1);
admin.updateProduct(1, "HP Laptop", 55000);
admin.deleteProduct(2);

console.log("\nAvailable Products:");

productStorage.getAllItems().forEach((product) => {
    product.displayProduct();
});

console.log("\nPlacing Orders:");



let total = ShoppingUtils.calculateTotal(50000, 2);

let discount = ShoppingUtils.calculateDiscount(
    total,
    "SAVE10"
);

let finalAmount = total - discount;

console.log("\nBill Details:");
console.log("Total:", total);
console.log("Discount:", discount);
console.log("Final Amount:", finalAmount);

console.log("Order ID:", ShoppingUtils.generateOrderId());

let customerStorage = new Storage<Customer>();
customerStorage.addItem(customer);

console.log("\nCustomers:");
console.log(customerStorage.getAllItems());

let orderStorage = new Storage<string>();

orderStorage.addItem("Laptop Order");
orderStorage.addItem("Mobile Order");

console.log("\nOrders:");
console.log(orderStorage.getAllItems());

/*
console.log("\nProduct Price:", p1.getPrice());

p1.setPrice(60000);
console.log("Updated Price:", p1.getPrice());

p1.setPrice(-500);*/