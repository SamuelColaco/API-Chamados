import { User as DomainUser } from "../../Domain/Entities/User";
import { UserRole as DomainUserRole } from "../../Domain/Enums/UserRole";
import {  User as PrismaUser ,UseRole as PrismaUserRole } from "@prisma/client";

export class UserMapper{
    static toDomain(prismaUser: PrismaUser){

        return new DomainUser({
            name: prismaUser.name,
            email: prismaUser.email,
            passwordHash: prismaUser.passwordHash,
            role: prismaUser.role as DomainUserRole
        }, prismaUser.id)
    }

    static toDomainManyUsers(prismaUser: PrismaUser[]){

        return prismaUser.map((prismaUser) => new DomainUser({
                name: prismaUser.name,
                email: prismaUser.email,
                passwordHash: prismaUser.passwordHash,
                role: prismaUser.role as DomainUserRole
            }, prismaUser.id)
        )
    }
}
