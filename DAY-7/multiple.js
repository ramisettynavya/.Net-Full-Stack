"use strict";
class SmartPhone {
    brand = "oppo";
    makeCall() {
        console.log("call has been made on mobile", this.brand);
    }
    takePhoto() {
        console.log("User has clicked a pic on mobile", this.brand);
        this.recordVideo();
    }
    recordVideo() {
        console.log("User has recorded a video on mobile", this.brand);
    }
    playMusic() {
        console.log("user has played music on mobile", this.brand);
        this.stopMusic();
    }
    stopMusic() {
        console.log("user stopped music on mobile", this.brand);
    }
}
let s2 = new SmartPhone();
s2.makeCall();
s2.playMusic();
s2.takePhoto();
class Payment {
    amount;
    transactionId;
    constructor(amount, transactionId) {
        this.amount = amount;
        this.transactionId = transactionId;
    }
    makePayment() {
        console.log(`Make a payment of Amount ${this.amount}`);
    }
    printReceipt() {
        console.log(`Print Reciept for transactid ${this.transactionId}`);
    }
    processRefund() {
        console.log(`Process reefund amoount of ${this.amount} for transactid ${this.transactionId}`);
    }
}
let n1 = new Payment(25000, "ID12345");
n1.makePayment();
n1.printReceipt();
n1.processRefund();
