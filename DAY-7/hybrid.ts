// University Managment System
class Person{
    namee:string="ravi"
    agee?:number=25
    displayDetails():void{
        console.log(`Person name is ${this.namee} and age is ${this.agee} `);
        
    }
}
class Student extends Person{
    rollnum?:number=4274
    attendClass():void{
        console.log(`${this.namee}, rollno is ${this.rollnum}`);
    }
}
class Teacher extends Person{
    subject?:string="AI"
    teach():void{
        console.log(`${this.namee} likes teaching ${this.subject}`);
        
    }
}
interface Researcher{
    conductResearch():void;
}
class ResearchStudent extends Student implements Researcher{
    researchtopic?:string="DeepFakes"
   
    submitThesis():void{
        console.log(`${this.namee} has submitted thesis on ${this.researchtopic}`);
        
    }
    conductResearch(): void {
        console.log("Researcher conducts the research");
        
    }
}
let std1=new ResearchStudent()
std1.displayDetails()
std1.attendClass()
std1.conductResearch()
std1.submitThesis()


//Commerce Application
class User{
    userId?:number=4274
    namee?:string="navya"
    login():void{
        console.log("user", this.userId, "has logged in");
        
    }
    logout():void{
        console.log(`user ${this.userId} has logged out`);
        
    }
}
class Customer extends User{
    placeOrder():void{
        console.log(`${this.namee} has placed an order`);
        
    }
    viewOrders():void{
        console.log(`${this.namee} has viewed their orders`);
        
    }
}
class Seller extends User{
    addProduct():void{
        console.log(`${this.namee} with userid ${this.userId} has added a product `);
        
    }
    manageProducts():void{
        console.log(`Manage products of user ${this.userId}`);
        
    }
}
class PremiumCustomer extends Customer{
    discount?:number=10
    applyDiscount():void{
        console.log(`${this.discount} is given to the user ${this.namee}`);
        
    }
}
interface Payable{
    makePayment():void;
}
class PremiumBuyer extends PremiumCustomer implements Payable {
    makePayment(): void {
        console.log(`the user ${this.namee} has got disc ${this.discount} is making a payment `);
        
    }
    membership?:string="Premium"
    buyProduct():void{
        console.log(`by making payment the user ${this.userId} has got ${this.membership} membership`);
        
    }
}
let pb1=new PremiumBuyer()
let u1=new Customer()
u1.login()
u1.placeOrder()
u1.viewOrders()
pb1.applyDiscount()
pb1.makePayment()
pb1.buyProduct()


