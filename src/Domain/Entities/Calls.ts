import { randomUUID } from "node:crypto"
import { CallStatus } from "../Enums/CallStatus"

type CallsProps = {
    clientId: string
    employeeId: string
    serviceId: string

    name: string

    description?: string

    status: CallStatus
}

export class Calls{
    
    public readonly id: string

    clientId: string
    employeeId: string
    serviceId: string

    name: string

    description?: string

    status: CallStatus

    constructor({ clientId, employeeId, serviceId, name, description, status }: CallsProps, id?: string){  
        this.id = id ?? randomUUID()

        this.clientId = clientId
        this.employeeId = employeeId
        this.serviceId = serviceId
        this.name = name
        this.description = description ?? "No have description"
        this.status = status ?? CallStatus.PENDING
    }
}