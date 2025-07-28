import { CallStatus } from "../../../Domain/Enums/CallStatus"

export interface CreateCallDTO{
    employeeId: string
    clientId: string
    serviceId: string

    name: string
    description?: string
    status: CallStatus
}