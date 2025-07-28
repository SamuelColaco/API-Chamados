import { Services as DomainService } from "../../Domain/Entities/Services";

import { Service as PrismaService } from "@prisma/client";
import { ServiceResponseDTO } from "../../Dto/ServiceResponseDTO/ServiceResponseDTO";

export class ServiceMapper{

    static toDomain(service: PrismaService ){

        return new DomainService({
            employeeId: service.employeeId,
            name: service.name,
            price: service.price.toNumber()
        }, service.id)
    }

    static toDomainManyServices(service: PrismaService[]){

        return service.map((services) => new DomainService({
            employeeId: services.employeeId,
            name: services.name,
            price: services.price.toNumber()
        }, services.id))
    }


        static toResponseDTO(service: PrismaService & {
            Employee: { name: string };
        }): ServiceResponseDTO {
            return new ServiceResponseDTO(
                service.id,
                service.employeeId,
                service.Employee.name,
                service.name,
                Number(service.price)
            )
        }

        static toManyResponseDTO(service: (PrismaService & {
            Employee: {name: string}
        })[]): ServiceResponseDTO[]{
            
            return service.map((service) => this.toResponseDTO(service))
        }
    
}

