class AccDetails{
    private accno:number;
    private cardno:number;
    constructor(accno:number,cardno:number){
        this.accno=accno;
        this.cardno=cardno;
    }
    getDetails(){
        return{
        "accno":this.accno,
        "cardno":this.cardno}

    }
}
let c1=new AccDetails(1233,3234)
console.log(c1.getDetails());



