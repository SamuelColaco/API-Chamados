import { User } from "../../../Domain/Entities/User";
import { IUserRepository } from "../../../Domain/Repositories/UserRepository";
import { prisma } from "../../Database/prisma";
import { UserMapper } from "../../Mappers/UserMapper";

export class PrismaUserRepository implements IUserRepository{
    async findById(id: string): Promise<User | null> {
        const userExist = await prisma.user.findFirst({ where: { id }})

        if(!userExist){
            return null
        }

        return UserMapper.toDomain(userExist)
    }

    async findByEmail(email: string): Promise<User | null> {
        const userExist = await prisma.user.findFirst({ where: { email }})

        if(!userExist){
            return null
        }

        return UserMapper.toDomain(userExist)
    }

    async findAll(): Promise<User[]> {
        const user = await prisma.user.findMany()

        return UserMapper.toDomainManyUsers(user)
    }

    async delete({ id }: User): Promise<void> {
        await prisma.user.delete({ where: { id }})
    }

    async update({ id, ...all }: User): Promise<void> {
        await prisma.user.update({ where: { id }, data: { ...all }})
    }

    async save({ name, email, passwordHash, role  }: User): Promise<void> {
        await prisma.user.create({ data: { name, email, passwordHash, role }})
    }
}