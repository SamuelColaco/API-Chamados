import { UpdateServiceUseCase } from "../../../../../UseCases/ServiceUseCase/UpdateServiceUseCase/UpdateServiceUseCase"
import { Request, Response } from "express"
import z from "zod"

export class UpdateServiceController{
        constructor(
            private updateServiceUseCase: UpdateServiceUseCase
        ){}
    
        async update(req: Request, res: Response){

            const paramSchema = z.object({
                id: z.string().uuid()
            })

            const { id } = paramSchema.parse(req.params)

            const bodySchema = z.object({
                employeeId: z.string().uuid().optional(),
                name: z.string().min(1, { message: "Please write a name" }).optional(),
                price: z.number().positive().optional()
            })
    
            const { employeeId, name, price} = bodySchema.parse(req.body)
    
            await this.updateServiceUseCase.execute({ id, employeeId, name, price })
    
            res.status(200).json({ message: "Update sucess"})
        }
}