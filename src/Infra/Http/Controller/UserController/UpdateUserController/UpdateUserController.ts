import z from "zod";
import { UpdateUserUseCase } from "../../../../../UseCases/UserUseCase/UserDefaultUseCases/UpdateUserUseCase/UpdateUserUseCase";


import { Request, Response } from "express"
import { UserRole } from "../../../../../Domain/Enums/UserRole";

export class UpdateUserController{
    constructor(
        private updateUserUseCase: UpdateUserUseCase
    ){}

    async update(req: Request, res: Response ){

        const paramSchema = z.object({
            id: z.string().uuid()
        })

        const { id } = paramSchema.parse(req.params)

        const bodySchema = z.object({
            name: z.string().min(1, { message: "Write min 1 caracter" }).optional(),
            email: z.string().optional(),
            password: z.string().min(6, { message: "Need be min 6 caracteres" }).optional()
        })

        const { name, email, password }  = bodySchema.parse(req.body)

        await this.updateUserUseCase.execute({ id, name, email, password })

        res.status(200).json({ message: "Update sucess"})
    }
}