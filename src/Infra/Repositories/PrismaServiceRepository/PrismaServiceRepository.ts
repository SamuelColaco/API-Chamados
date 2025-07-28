import { Services } from "../../../Domain/Entities/Services";
import { IServiceQueryRepository, IServiceRepository } from "../../../Domain/Repositories/ServiceRepository";
import { ServiceResponseDTO } from "../../../Dto/ServiceResponseDTO/ServiceResponseDTO";
import { prisma } from "../../Database/prisma";
import { ServiceMapper } from "../../Mappers/ServiceMapper";

export class PrismaServiceRepository implements IServiceRepository, IServiceQueryRepository{
    async findById(id: string): Promise<Services | null> {
        const employeeExist = await prisma.service.findFirst({ where: { id }})

        if(!employeeExist){
            return null
        }

        return ServiceMapper.toDomain(employeeExist)

    }

    async findByEmployeeId(employeeId: string): Promise<Services | null> {
        const employeeExist = await prisma.service.findFirst({ where: { employeeId }})

        if(!employeeExist){
            return null
        }


        return ServiceMapper.toDomain(employeeExist)
    }

    async findByName(name: string): Promise<Services | null> {
        const employeeExist = await prisma.service.findFirst({ where: { name }})

        if(!employeeExist){
            return null
        }

        return ServiceMapper.toDomain(employeeExist)
    }

    async findAll(): Promise<ServiceResponseDTO[]> {
        const service = await prisma.service.findMany({
            include: {
                Employee: true
            }
        })

        return ServiceMapper.toManyResponseDTO(service)
    }

    async delete( id : string): Promise<void> {
        await prisma.service.delete({ where: { id }})
    }

    async update(service: Partial<Services> & { id: string }): Promise<void> {
        await prisma.service.update({ where: { id: service.id }, data: {
            ...(service.employeeId && { employeeId: service.employeeId }),
            ...(service.name && { name: service.name }),
            ...(service.price && { price: service.price })
        }})
    }

    async save({ employeeId, name, price  }: Services): Promise<void> {
        await prisma.service.create({ data: { employeeId, name, price }})
    }
}