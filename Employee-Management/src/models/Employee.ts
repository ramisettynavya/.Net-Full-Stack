import { Emp } from './../services/EmployeeService.js';

export class Employee{
    empDetails:Emp;
    constructor(empDetails:Emp){
        this.empDetails=empDetails
    }
    getDetails():Emp{
        return this.empDetails
    }
}