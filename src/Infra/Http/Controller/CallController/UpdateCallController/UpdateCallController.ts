import z from "zod";
import { UpdateCallUseCase } from "../../../../../UseCases/CallUseCase/UpdateCallUseCase/UpdateCallUseCase";

import { Request, Response } from "express"
import { CallStatus } from "../../../../../Domain/Enums/CallStatus";

export class UpdateCallController{
    constructor(
        private updateCallUseCase: UpdateCallUseCase
    ){}

    async update(req: Request, res: Response){

        const paramSchema = z.object({
            id: z.string().uuid()
        })

        const { id } = paramSchema.parse(req.params)


        const bodySchema = z.object({
            name: z.string().min(1, { message: "Need min 1 caracter"}).optional(),
            description: z.string().optional(),
            status: z.enum(CallStatus).optional()
        })

        const { name, description, status } = bodySchema.parse(req.body)

        await this.updateCallUseCase.execute({ id, name, description, status})

        res.status(200).json({ message: "Updated sucess"})
    }
}