import z from "zod";
import { UpdateSpecificUseCase } from "../../../../../../UseCases/UserUseCase/UserSpecificUseCase/UpdateSpecificUseCase/UpdateSpecificUseCase";

import { Request, Response } from "express";

export class UpdateUserSpecificController{
    constructor(
        private updateSpecificUseCase: UpdateSpecificUseCase
    ){}

    async updateSpecific(req: Request, res: Response){
        
        const userSchema = z.object({
            id: z.string().uuid()
        })

        const  { id }  = userSchema.parse(req.user?.id)

        const bodySchema = z.object({
            email: z.string().email(),
            name: z.string(),
            password: z.string().trim().min(6, {message: "Need min 6 caracteres"})
        })

        const { email, name, password } = bodySchema.parse(req.body)

        await this.updateSpecificUseCase.execute({ id, email, name, password })

        return res.status(200).json({ message: "User updated successfully" })
    }
}