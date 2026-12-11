/*class BankAccount{
    accountNumber?:number;
    balance?:number;
    constructor(accountNumber:number,balance:number){
        this.accountNumber=accountNumber;
        this.balance=balance;
    }
    deposit():void{
        console.log(`Amount is credited to acc:${this.accountNumber}`)
    }
    withdraw():void{
          console.log(`After amount withdrawn from acc:${this.accountNumber} bal is ${this.balance}`);
    }
      
}
class SavingsAccount extends BankAccount{
    interestRate?:number;
    constructor(accountNumber:number,balance:number,interestRate:number){
        super(accountNumber,balance)
        this.interestRate=interestRate;
    }
    calculateInterest():void{
        console.log(`for the acc no:${this.accountNumber} the interest rate is ${this.interestRate}`);
        

    }
}
class CurrentAccount extends BankAccount{
    overdraftLimit?:number;
     constructor(accountNumber:number,balance:number,overdraftLimit:number){
        super(accountNumber,balance)
        this.overdraftLimit=overdraftLimit;
    }
    checkOverdraft():void{
        console.log(`for the acc no${this.accountNumber} the limit is${this.overdraftLimit}`);
    }
}
let s1=new SavingsAccount(12345,50000,10)
let c1=new CurrentAccount(122222222,10000,100000)
s1.deposit()
s1.withdraw()
s1.calculateInterest()
c1.checkOverdraft()*/