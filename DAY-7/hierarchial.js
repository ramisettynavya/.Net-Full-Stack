"use strict";
class BankAccount {
    accountNumber;
    balance;
    constructor(accountNumber, balance) {
        this.accountNumber = accountNumber;
        this.balance = balance;
    }
    deposit() {
        console.log(`Amount is credited to acc:${this.accountNumber}`);
    }
    withdraw() {
        console.log(`After amount withdrawn from acc:${this.accountNumber} bal is ${this.balance}`);
    }
}
class SavingsAccount extends BankAccount {
    interestRate;
    constructor(accountNumber, balance, interestRate) {
        super(accountNumber, balance);
        this.interestRate = interestRate;
    }
    calculateInterest() {
        console.log(`for the acc no:${this.accountNumber} the interest rate is ${this.interestRate}`);
    }
}
class CurrentAccount extends BankAccount {
    overdraftLimit;
    constructor(accountNumber, balance, overdraftLimit) {
        super(accountNumber, balance);
        this.overdraftLimit = overdraftLimit;
    }
    checkOverdraft() {
        console.log(`for the acc no${this.accountNumber} the limit is${this.overdraftLimit}`);
    }
}
let s1 = new SavingsAccount(12345, 50000, 10);
let c1 = new CurrentAccount(122222222, 10000, 100000);
s1.deposit();
s1.withdraw();
s1.calculateInterest();
c1.checkOverdraft();
