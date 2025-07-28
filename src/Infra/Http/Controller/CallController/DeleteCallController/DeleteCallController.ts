import { DeleteCallUseCase } from "../../../../../UseCases/CallUseCase/DeleteCallUseCase/DeleteCallUseCase";

import { Request, Response } from "express"
import z from "zod";

export class DeleteCallController{
    constructor(
        private deleteCallUseCase: DeleteCallUseCase
    ){}

    async delete(req: Request, res: Response){
        
        const paramSchema = z.object({
            id: z.string().uuid()
        })

        const { id } = paramSchema.parse(req.params)

        
        await this.deleteCallUseCase.execute({ id })

        res.status(200).json({ message: "Delete sucess"})
    }
}