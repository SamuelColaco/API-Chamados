import z from "zod";
import { IndexCallByIdUseCase } from "../../../../../UseCases/CallUseCase/IndexCallByIdUseCase/IndexCallByIdUseCase";

import { Request, Response } from "express"

export class IndexCallByIdController{
    constructor(
        private indexCallByIdUseCase: IndexCallByIdUseCase
    ){}

    async indexById(req: Request, res: Response){

        const paramSchema = z.object({
            id: z.string().uuid()
        })

        const { id } = paramSchema.parse(req.params)


        const call = await this.indexCallByIdUseCase.execute({ id })

        res.status(200).json(call)
    }
}