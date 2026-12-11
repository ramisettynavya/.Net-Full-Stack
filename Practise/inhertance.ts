/*// SINGLE INHERITENCE
    class Demo{
    title: string="Demo variable";
    display():void{
        console.log("display method");
    }
}
class Test extends Demo{
    testMethod():void{
        console.log("test method");
    }
}
class Project extends Test{
    projectproperty():void{
        console.log("project properties method");
        t1.testMethod()
        t1.display();
        
    }
    
}
let t1=new Project();

t1.projectproperty();

//MULTIPLE INHERITENCE
interface PaymentModel{
    paymentProcess():void;
}
interface StatusModel{
    postStatus():void;
}
interface VoiceCallModel{
    calling():void;
    recieving():void;
}
interface LocationShareModel{
    liveLocationShare(x:number,y:number):number[];
    currrentLocation(x:number,y:number):number[];
}
class StartApplication implements PaymentModel,StatusModel,VoiceCallModel,LocationShareModel{
    paymentProcess():void{
        console.log("payment")
    }
    postStatus():void{
        console.log("post")
    }
    calling(): void {
        console.log("calling")
    }
    recieving(): void {
        console.log("recieving")
    }
    liveLocationShare(x: number, y: number): number[] {
        return [x,y]
    }
    currrentLocation(x: number, y: number): number[] {
        return [x,y]
    }
    run():void{
        this.paymentProcess();
        this.postStatus();
        this.calling();
        this.recieving();
        let live=this.liveLocationShare(10,20);
        console.log(live)
        let current=this.currrentLocation(1,2);
        console.log(current)
        console.log("multiple inheritance through interfaces")
    }
}
let s1=new StartApplication();
s1.run();

//HIERARCHIAL INHERITENCE
abstract class Person {
    name?: string;
    age?: number;
    email?: string;
    constructor(name: string, age: number, email: string) {
        this.name=name;
        this.age=age;
        this.email=email;
    }
    abstract displayDetails(): void;
}

class Student extends Person {
    constructor(name: string, age: number, email: string) {
        super(name, age, email)
    }
    displayDetails(): void {
        console.log("Name : ", this.name);
        console.log("Email : ", this.email);
        console.log("Age : ", this.age);
    }
    study():void{
        console.log(`${this.name} studied Well...`);
    }
    writeExam(){
        console.log(`${this.name} done there Exam...`);
    }
}

class Staff extends Person{

    displayDetails(): void {
        console.log("Staff:", this.name, this.email, this.age);
    }
    
    teach():void{
        console.log(`${this.name} likes teaching`);
    }
    evaluate():void{
        console.log(`${this.age} age staff are eligible`);
    }
}
class Principal extends Person{
    displayDetails(): void {
        console.log("Principal:", this.name, this.email, this.age);
    }
    manageCollege():void{
        console.log(`${this.name} student is called`)
    }
}
 let std1=new Student("sai",25,"sai@gmail.com");
 std1.displayDetails()
 std1.study()
 std1.writeExam()

 let std2=new Staff("Ravi",40,"ravi@gmail.com");
 std2.displayDetails()
 std2.teach()
 std2.evaluate()

let std3=new Principal("ramu",21,"ram@123");
 std3.displayDetails()
 std3.manageCollege()

//HYBRID INHERITENCE
interface Employee{
   id?:number;
   name?:string;
   salary?:number;
    displayDetails():void;
    calculateSalary():void;

}
interface Developer extends Employee{
    writeCode():void;
    debugCode():void;
}
interface Test extends Employee{
    manualTesting():void;
    findBugs():void;
}
interface SeniorDeveloper extends Developer{
    reviewCode():void;
    designSystem():void;

}
interface AutomationTester extends Test{
    writeTestScript():void;
    executeScript():void;
}
class ProjectLead implements SeniorDeveloper,AutomationTester{
    id:number;
   name:string;
   salary:number;
    constructor(id:number,name:string,salary:number){
        this.id=id;
        this.name=name;
        this.salary=salary;
    }
    
    assignTasks():void{};
    calculateSalary(): void {
        console.log("cal salary")
    }
    displayDetails(): void {
        console.log(`Name:${this.name},id:${this.id},salary:${this.salary}`)
    }
    debugCode(): void {
        console.log("debug code")
    }
    writeCode(): void {
        console.log("write code")
    }
    findBugs(): void {
        console.log("find bugs")
    }
    manualTesting(): void {
        console.log("manual testing")
    }
    reviewCode(): void {
        console.log("review code method")
    }
    designSystem(): void {
        console.log("design system method")
    }
    writeTestScript(): void {
        console.log("write test script method")
    }
    executeScript(): void {
        console.log("execute script method")
    }
    monitorProject():void{};
    generateReport():void{};
}
let p1=new ProjectLead(21,"navya",1500);
p1.displayDetails()*/