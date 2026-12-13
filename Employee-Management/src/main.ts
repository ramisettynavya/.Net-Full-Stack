/*import { Department } from "./models/Department.js";
import { Employee } from "./models/Employee.js";
import { Manager } from "./models/Manager.js";
let e1=new Employee({empId:"A4274",empStatus:true,empname:"ravi",empsalary:10000})
console.log(e1.getDetails());
let d1=new Department({deptId:["S72","I74","H99"],deptname:["Sales","IT","HR"]})
console.log(d1.getDetails());
let m1=new Manager({managerId:"ID678",managername:"Ram",managersalary:50000})
console.log(m1.getDetails());*/

import { LogClass } from './decorators/LogClass.js';
import { LogMethod } from './decorators/LogMethod.js';
import { Required } from "./decorators/Required.js";

@LogClass
class Employee {
  @Required id!: number;
  @Required name!: string;
  @Required email!: string;
  salary: number;

  constructor(id: number, name: string, email: string, salary: number) {
    this.id = id;
    this.name = name;
    this.email = email;
    this.salary = salary;
  }

  getDetails() {
    return `${this.id} | ${this.name} | ${this.email} | ${this.salary}`;
  }
}

class EmployeeManager {
  employees: Employee[] = [];

  @LogMethod
  addEmployee(emp: Employee) {
    this.employees.push(emp);
  }

  @LogMethod
  updateSalary(id: number, salary: number) {
    const emp = this.employees.find(e => e.id === id);
    if (emp) emp.salary = salary;
  }
}

const mgr = new EmployeeManager();
const e1 = new Employee(101, "Navya", "navya@mail.com", 50000);
mgr.addEmployee(e1);
mgr.updateSalary(101, 65000);
console.log(e1.getDetails());

const e2 = new Employee(102, "", "", 40000);
