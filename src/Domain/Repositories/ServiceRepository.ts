import { ServiceResponseDTO } from "../../Dto/ServiceResponseDTO/ServiceResponseDTO";
import { Services } from "../Entities/Services";


export interface IServiceRepository{
    findById(id: string): Promise<Services | null>
    findByName(name: string): Promise<Services | null>
    findByEmployeeId(employeeId: string): Promise<Services | null>
    delete(id: string): Promise<void>
    update(services: Services ): Promise<void>
    save(services: Services): Promise<void>
}

export interface IServiceQueryRepository{
    findAll(): Promise<ServiceResponseDTO[]>

}