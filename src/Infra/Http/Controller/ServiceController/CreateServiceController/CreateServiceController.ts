import { CreateServiceUseCase } from "../../../../../UseCases/ServiceUseCase/CreateServiceUseCase/CreateServiceUseCase"
import { Request, Response } from "express"
import z from "zod"

export class CreateServiceController{
        constructor(
            private createServiceUseCase: CreateServiceUseCase
        ){}
    
        async create(req: Request, res: Response){

            const paramSchema = z.object({
                employeeId: z.string().uuid()
            })

            const { employeeId } = paramSchema.parse(req.params)

            const bodySchema = z.object({
                name: z.string().min(1, { message: "Please write a name" }),
                price: z.number().positive()
            })
    
            const { name, price} = bodySchema.parse(req.body)
    
            await this.createServiceUseCase.execute({ employeeId, name, price })
    
            res.status(201).json({ message: "Service Created"})
        }
}