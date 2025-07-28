
import { CallResponseDTO } from "../../Dto/CallResponseDTO/CallResponseDTO";
import { Calls } from "../Entities/Calls";

export interface ICallRepository{
    findById(id: string): Promise<Calls | null>
    findByService(serviceId: string): Promise<Calls[]>
    delete(calls: Calls): Promise<void>
    update(calls: Calls): Promise<void>
    save(calls: Calls): Promise<void>
}

export interface ICallQueryRepository{

    findAll(): Promise<CallResponseDTO[]>
    findByCallId(id: string): Promise<CallResponseDTO | null>
    findByEmployee(employeeId: string): Promise<CallResponseDTO[]>
    findByClient(clientId: string): Promise<CallResponseDTO[]>
}