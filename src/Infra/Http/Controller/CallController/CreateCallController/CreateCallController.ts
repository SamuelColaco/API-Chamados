import z from "zod";
import { CreateCallUseCase } from "../../../../../UseCases/CallUseCase/CreateCallUseCase/CreateCallUseCase";


import { Request, Response } from "express"
import { CallStatus } from "../../../../../Domain/Enums/CallStatus";

export class CreateCallController{
    constructor(
        private createCallUseCase: CreateCallUseCase
    ){}

    async create(req: Request, res: Response){

        const paramSchema = z.object({
            clientId: z.string().uuid(),
            employeeId: z.string().uuid(),
            serviceId: z.string().uuid()
        })

        const { clientId, employeeId, serviceId } = paramSchema.parse(req.params)

        const bodySchema = z.object({
            name: z.string().min(1, { message: "Write min 1 caracter"}),
            description: z.string().optional().default("No have description"),
            status: z.enum(CallStatus).default(CallStatus.PENDING)
        })

        const { name, description, status } = bodySchema.parse(req.body)

        await this.createCallUseCase.execute({ clientId, employeeId, serviceId, name, description, status })

        res.status(201).json({ message: "Call Created"})
    }
}