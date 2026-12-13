/*import { Department } from "./models/Department.js";
import { Employee } from "./models/Employee.js";
import { Manager } from "./models/Manager.js";
let e1=new Employee({empId:"A4274",empStatus:true,empname:"ravi",empsalary:10000})
console.log(e1.getDetails());
let d1=new Department({deptId:["S72","I74","H99"],deptname:["Sales","IT","HR"]})
console.log(d1.getDetails());
let m1=new Manager({managerId:"ID678",managername:"Ram",managersalary:50000})
console.log(m1.getDetails());*/
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
import { LogClass } from './decorators/LogClass.js';
import { LogMethod } from './decorators/LogMethod.js';
import { Required } from "./decorators/Required.js";
let Employee = class Employee {
    constructor(id, name, email, salary) {
        this.id = id;
        this.name = name;
        this.email = email;
        this.salary = salary;
    }
    getDetails() {
        return `${this.id} | ${this.name} | ${this.email} | ${this.salary}`;
    }
};
__decorate([
    Required
], Employee.prototype, "id", void 0);
__decorate([
    Required
], Employee.prototype, "name", void 0);
__decorate([
    Required
], Employee.prototype, "email", void 0);
Employee = __decorate([
    LogClass
], Employee);
class EmployeeManager {
    constructor() {
        this.employees = [];
    }
    addEmployee(emp) {
        this.employees.push(emp);
    }
    updateSalary(id, salary) {
        const emp = this.employees.find(e => e.id === id);
        if (emp)
            emp.salary = salary;
    }
}
__decorate([
    LogMethod
], EmployeeManager.prototype, "addEmployee", null);
__decorate([
    LogMethod
], EmployeeManager.prototype, "updateSalary", null);
const mgr = new EmployeeManager();
const e1 = new Employee(101, "Navya", "navya@mail.com", 50000);
mgr.addEmployee(e1);
mgr.updateSalary(101, 65000);
console.log(e1.getDetails());
const e2 = new Employee(102, "", "", 40000);
//# sourceMappingURL=main.js.map