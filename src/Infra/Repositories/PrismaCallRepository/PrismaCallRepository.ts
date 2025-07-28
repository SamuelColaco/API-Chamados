
import { Calls } from "../../../Domain/Entities/Calls";
import { ICallQueryRepository, ICallRepository } from "../../../Domain/Repositories/CallRepository";
import { CallResponseDTO } from "../../../Dto/CallResponseDTO/CallResponseDTO";
import { prisma } from "../../Database/prisma";
import { CallMapper } from "../../Mappers/CallMapper";

export class PrismaCallRepository implements ICallRepository , ICallQueryRepository{
    async findById(id: string): Promise<Calls | null> {
        const callExist = await prisma.call.findFirst({ where: { id }})

        if(!callExist){
            return null
        }

        return CallMapper.toDomain(callExist)
    }


    async findByCallId(id: string): Promise<CallResponseDTO | null> {
        const callExist = await prisma.call.findFirst({ where: { id }, include: {
            Employee: true,
            Client: true,
            Service: true
        }})

        if(!callExist){
            return null
        }

        return CallMapper.toResponseDTO(callExist)
    }

    async findByClient(clientId: string): Promise<CallResponseDTO[]> {
        const callExist = await prisma.call.findMany({ where: { clientId }, include: {
            Employee: true,
            Service: true,
            Client: true
        }})


        return CallMapper.toManyResponseDTO(callExist)
    }

    async findByEmployee(employeeId: string): Promise<CallResponseDTO[]> {

        const callExist = await prisma.call.findMany({ where: { employeeId }, include: {
            Employee: true,
            Client: true,
            Service: true
        }})

        return CallMapper.toManyResponseDTO(callExist)

    }

    async findByService(serviceId: string): Promise<Calls[]> {

        const callExist = await prisma.call.findMany({ where: { serviceId }})

        return CallMapper.toDomainManyCalls(callExist)

    }

    async findAll(): Promise<CallResponseDTO[]> {
        const calls = await prisma.call.findMany({
            include: {
                Client: true,
                Employee: true,
                Service: true
            }
        })

        return CallMapper.toManyResponseDTO(calls)

    }

    async delete({ id }: Calls): Promise<void> {
        await prisma.call.delete({ where: {  id  }})
    }

    async update({ id, ...all }: Calls): Promise<void> {
        await prisma.call.update({ where: { id }, data:{ ...all }})
    }

    async save({ clientId, employeeId, serviceId, name, description, status }: Calls): Promise<void> {
        await prisma.call.create({ data: { clientId, employeeId, serviceId, name, description, status }})
    }
}
