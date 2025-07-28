import { DeleteServiceUseCase } from "../../../../../UseCases/ServiceUseCase/DeleteServiceUseCase/DeleteServiceUseCase"
import { Request, Response } from "express"
import z from "zod"

export class DeleteServiceController{
        constructor(
            private deleteServiceUseCase: DeleteServiceUseCase
        ){}    

        async delete(req: Request, res: Response){

            const paramSchema = z.object({
                id: z.string().uuid()
            })

            const { id } = paramSchema.parse(req.params)
    
            await this.deleteServiceUseCase.execute({ id })
    
            res.status(200).json({ message: "Delete sucess"})
        }
}