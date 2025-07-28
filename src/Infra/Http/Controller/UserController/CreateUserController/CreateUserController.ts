import z from "zod";
import { CreateUserUseCase } from "../../../../../UseCases/UserUseCase/UserDefaultUseCases/CreateUserUseCase/CreateUserUseCase";

import { Request, Response } from "express"
import { UserRole } from "../../../../../Domain/Enums/UserRole";



export class CreateUserController{
    constructor(
        private createUserUseCase: CreateUserUseCase
    ){}

    async create(req: Request, res: Response){

        const bodySchema = z.object({
            name: z.string().min(1, { message: "Please write a name" }),
            email: z.string(),
            password: z.string().min(6, { message: "Need min 6 caracteres" }),
            role: z.enum(UserRole).default(UserRole.CLIENT)
        })

        const { name, email, password, role } = bodySchema.parse(req.body)

        await this.createUserUseCase.execute({ name, email, password, role })

        res.status(201).json({ message: "User Created"})
    }
}