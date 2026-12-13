import { Mng } from "../services/EmployeeService.js";
export class Manager{
    managerDetails:Mng;
        constructor(managerDetails:Mng){
            this.managerDetails=managerDetails
        }
        getDetails():Mng{
            return this.managerDetails
        }
}