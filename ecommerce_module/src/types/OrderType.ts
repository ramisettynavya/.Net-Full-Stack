export interface OrderType{
    orderId:string,
    orderStatus?:boolean,
    readonly orderdate:string,
    userId:string,
    deliveryaddress:string,
}