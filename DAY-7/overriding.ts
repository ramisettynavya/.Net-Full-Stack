class Payments{
    amount:number=10000
    pay():void{
        console.log(`A payment of ${this.amount} is made`);
        
    }
}
class Customers extends Payments{
    customerId:number=4274
    nameee:string="raghav"
    makePayment():void{
        console.log(`${this.nameee} is making payment of ${this.amount} with id ${this.customerId}`);

    }
}
class UPI extends Payments{
    
    UpiId:string="UPI567"
    pay():void{
        console.log("payment is made through UPI mode and UPI id is",this.UpiId);
        
    }
}
class NetBanking extends Payments{
    BankName:string="SBI"
    pay(): void {
        console.log("payment is made through NetBanking and bankname is",this.BankName);
        
        
    }
}
class CreditCard extends Payments{
    CardNo:number=85476
    pay(): void {
        console.log("Payment is made through Credit Card and cardno is",this.CardNo);
        
    }
}
let u=new UPI()
let nb=new NetBanking()
let cc=new CreditCard()
u.pay()
nb.pay()
cc.pay()

class Customer{
    customerId:number=7894
    name:string="ravi"
    placeOrder():void{
        console.log(`${this.name} customer id is${this.customerId} `);
        
    }
}
class Restaurant{
    restaurantName:string="Kaidhi"
    prepareFood():void{
        console.log(`Name of the restaurant is ${this.restaurantName} `);
        
    }

}
class PizzaRestaurant{
    pizzaType:string="cheese pizzza"
    prepareFood():void{
        console.log(`Customer ordered ${this.pizzaType}`);
        
    }


}
class BiriyaniRestaurant{
    biriyaniType:string="Chicken Biriyani"
    prepareFood():void{
        console.log(`Customer ordered ${this.biriyaniType}`);
        
    }


}
class BurgerRestaurant{
    burgerType:string="Veg Burger"
    prepareFood():void{
        console.log(`Customer ordered ${this.burgerType}`);
        
    }
}

let cust=new Customer()
let pt=new PizzaRestaurant()
let bt=new BiriyaniRestaurant()
let bb=new BurgerRestaurant()
 
cust.placeOrder()
pt.prepareFood()
bt.prepareFood()
bb.prepareFood()