//Smart Phone -Camera and Music Player
interface Camera{
    takePhoto():void;
    recordVideo():void;

}
interface MusicPlayer{
    playMusic():void;
    stopMusic():void;
}
class SmartPhone implements Camera,MusicPlayer{
    brand:string="oppo";
    makeCall():void{
        console.log("call has been made on mobile",this.brand)
    }
    takePhoto():void{
        console.log("User has clicked a pic on mobile",this.brand);
        this.recordVideo()
        
    }
    recordVideo(): void {
        console.log("User has recorded a video on mobile",this.brand);
        
        
    }
    playMusic(): void {
        console.log("user has played music on mobile",this.brand);
        this.stopMusic()
    }
    stopMusic(): void {
        console.log("user stopped music on mobile",this.brand);
        
    }
}
let s2=new SmartPhone()
s2.makeCall()
s2.playMusic()
s2.takePhoto()

//Payment- Printable and Refundable
interface Printable{
    printReceipt():void;
}
interface Refundable{
    processRefund():void;
}
class Payment implements Printable,Refundable{
    amount:number
    transactionId:string
    constructor(amount:number,transactionId:string){
        this.amount=amount;
        this.transactionId=transactionId;
    }
    makePayment():void{
        console.log(`Make a payment of Amount ${this.amount}`);
    }
    printReceipt(): void {
        console.log(`Print Reciept for transactid ${this.transactionId}`);
        
    }
    processRefund(): void {
        console.log(`Process reefund amoount of ${this.amount} for transactid ${this.transactionId}`);
    }
}
let n1=new Payment(25000,"ID12345")
n1.makePayment()
n1.printReceipt()
n1.processRefund()