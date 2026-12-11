import {OrderType} from "../types/OrderType.js"

export class Order{
    orderDetails:OrderType;
    constructor(orderDetails:OrderType){
        this.orderDetails=orderDetails
    }
    getOrders():OrderType{
        return this.orderDetails
    }
}