"use strict";
class Payments {
    amount = 10000;
    pay() {
        console.log(`A payment of ${this.amount} is made`);
    }
}
class Customers extends Payments {
    customerId = 4274;
    nameee = "raghav";
    makePayment() {
        console.log(`${this.nameee} is making payment of ${this.amount} with id ${this.customerId}`);
    }
}
class UPI extends Payments {
    UpiId = "UPI567";
    pay() {
        console.log("payment is made through UPI mode and UPI id is", this.UpiId);
    }
}
class NetBanking extends Payments {
    BankName = "SBI";
    pay() {
        console.log("payment is made through NetBanking and bankname is", this.BankName);
    }
}
class CreditCard extends Payments {
    CardNo = 85476;
    pay() {
        console.log("Payment is made through Credit Card and cardno is", this.CardNo);
    }
}
let u = new UPI();
let nb = new NetBanking();
let cc = new CreditCard();
u.pay();
nb.pay();
cc.pay();
class Customer {
    customerId = 7894;
    name = "ravi";
    placeOrder() {
        console.log(`${this.name} customer id is${this.customerId} `);
    }
}
class Restaurant {
    restaurantName = "Kaidhi";
    prepareFood() {
        console.log(`Name of the restaurant is ${this.restaurantName} `);
    }
}
class PizzaRestaurant {
    pizzaType = "cheese pizzza";
    prepareFood() {
        console.log(`Customer ordered ${this.pizzaType}`);
    }
}
class BiriyaniRestaurant {
    biriyaniType = "Chicken Biriyani";
    prepareFood() {
        console.log(`Customer ordered ${this.biriyaniType}`);
    }
}
class BurgerRestaurant {
    burgerType = "Veg Burger";
    prepareFood() {
        console.log(`Customer ordered ${this.burgerType}`);
    }
}
let cust = new Customer();
let pt = new PizzaRestaurant();
let bt = new BiriyaniRestaurant();
let bb = new BurgerRestaurant();
cust.placeOrder();
pt.prepareFood();
bt.prepareFood();
bb.prepareFood();
