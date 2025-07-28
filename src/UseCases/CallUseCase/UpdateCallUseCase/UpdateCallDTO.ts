
import { CallStatus } from "../../../Domain/Enums/CallStatus"

export interface UpdateCallDTO{
    id: string
    
    name?: string
    description?: string
    status?: CallStatus
}