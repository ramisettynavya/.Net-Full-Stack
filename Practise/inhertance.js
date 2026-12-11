"use strict";
/*class Demo{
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

t1.projectproperty();*/
class ProjectLead {
    id;
    name;
    salary;
    constructor(id, name, salary) {
        this.id = id;
        this.name = name;
        this.salary = salary;
    }
    assignTasks() { }
    ;
    calculateSalary() {
        console.log("cal salary");
    }
    displayDetails() {
        console.log(`Name:$this.name,id:$this.id,salary:$this.salary`);
    }
    debugCode() {
        console.log("debug code");
    }
    writeCode() {
        console.log("write code");
    }
    findBugs() {
        console.log("find bugs");
    }
    manualTesting() {
        console.log("manual testing");
    }
    reviewCode() {
        console.log("review code method");
    }
    designSystem() {
        console.log("design system method");
    }
    writeTestScript() {
        console.log("write test script method");
    }
    executeScript() {
        console.log("execute script method");
    }
    monitorProject() { }
    ;
    generateReport() { }
    ;
}
let p1 = new ProjectLead(21, "navya", 1500);
p1.displayDetails();
