import { Calls as DomainCalls } from "../../Domain/Entities/Calls";
import { CallStatus as DomainCallStatus } from "../../Domain/Enums/CallStatus";
import { Call as PrismaCall } from "@prisma/client";
import { CallResponseDTO } from "../../Dto/CallResponseDTO/CallResponseDTO";

export class CallMapper{

    static toDomain(call: PrismaCall){
        return new DomainCalls({
            clientId: call.clientId,
            employeeId: call.employeeId,
            serviceId: call.serviceId,
            name: call.name,
            description: call.description,
            status: call.status as DomainCallStatus
        }, call.id)
    }

    static toDomainManyCalls(call: PrismaCall[]){
        
        return call.map((calls) => new DomainCalls({
            clientId: calls.clientId,
            employeeId: calls.employeeId,
            serviceId: calls.serviceId,
            name: calls.name,
            description: calls.description,
            status: calls.status as DomainCallStatus
        }, calls.id))
    }



    static toResponseDTO(call: PrismaCall & {
        Client: { name: string };
        Employee: { name: string };
        Service: { name: string, price: any };
    }): CallResponseDTO {
        return new CallResponseDTO(
            call.id,
            call.employeeId,
            call.Employee.name,
            call.clientId,
            call.Client.name,
            call.serviceId,
            call.Service.name,
            Number(call.Service.price),
            call.name,
            call.description,
            call.status as DomainCallStatus
        );
    }


    static toManyResponseDTO(call: (PrismaCall & {
        Client: {name: string},
        Employee: {name: string},
        Service: {name: string, price: any }
    })[]): CallResponseDTO[]{
        
        return call.map((calls) => this.toResponseDTO(calls))
    }
}