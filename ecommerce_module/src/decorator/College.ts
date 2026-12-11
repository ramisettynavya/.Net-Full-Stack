function course(target:Function){
    console.log("course decorator executedd");
    console.log("class name:",target);

}
//@course
export class Subject{
    name:string;
    constructor(name:string){
        console.log(name);
        
        this.name=name
        console.log("Student obj created");
        
    }
}

function university(uni:Function){
    console.log("Uni Name")
    console.log("University has strict rules");
    
}
@university
export class College{
    name:string;
    constructor(name:string){
        this.name=name;
        console.log("clg name:",name)
    }

}


