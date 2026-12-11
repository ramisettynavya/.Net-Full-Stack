//abstract class
abstract class Product{
    name:string;
    brand:string;
    price:number;
    constructor(name:string,brand:string,price:number){
        this.name=name;
        this.brand=brand;
        this.price=price;
    }
    abstract getProductDetails():any[];
    applyDicount(percentage:number):number{
        return this.price-this.price /percentage;
    }
}
class Ecommerce extends Product{
    getProductDetails(): any[] {
        return[this.name,this.brand,this.price]
    }
}
let e1= new Ecommerce("mobile","samsung",50000)
 console.log(e1.getProductDetails())
 console.log(e1.applyDicount(10));


//abstraction
interface Payment{
    totalPrice?:number;
    upi(totalPrice:number):void;
    netbanking(totalPrice:number):void;
    cardPayment(totalPrice:number):void;
}
class PaymentProcesss implements Payment{
    
    upi(totalPrice:number):void{
        console.log(totalPrice,"Payment is UPI")
    }
    netbanking(totalPrice:number): void {
        console.log(totalPrice,"Payment is NetBanking");
        
    }
    cardPayment(totalPrice:number): void {
        console.log(totalPrice,"Payment is CardPayment");
        
    }
}
let p1=new PaymentProcesss()
p1.upi(5000)
p1.cardPayment(1000)
p1.netbanking(10000)