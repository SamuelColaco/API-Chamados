import { randomUUID } from "node:crypto"


type ServiceProps = {
    employeeId: string

    name: string

    price: number
}

export class Services{

    public readonly id: string

    public employeeId: string

    public name: string

    public price: number

    constructor({ employeeId, name, price }: ServiceProps, id?: string){

        this.id = id ?? randomUUID()

        this.employeeId = employeeId
        this.name = name
        this.price = price
    }
}