export interface Ipost{
    serviceId: string;
    serviceName: string;
    provider: string;
    price: number;
}
export interface Ires<T>{
    msg:string;
    data:T
}