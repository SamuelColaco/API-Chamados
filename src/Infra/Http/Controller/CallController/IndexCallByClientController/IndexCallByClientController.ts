import { IndexCallByClientUseCase } from "../../../../../UseCases/CallUseCase/IndexCallByClientUseCase/IndexCallByClientUseCase";

import { Request, Response } from "express";
import z from "zod";

export class IndexCallByClientController{
    constructor(
        private indexCallByClientUseCase: IndexCallByClientUseCase
    ){}

    async indexByClient(req: Request, res: Response){

        const paramSchema = z.object({
            clientId: z.string().uuid()
        })

        const { clientId } = paramSchema.parse(req.params)

        const callByClient = await this.indexCallByClientUseCase.execute({ clientId })

        res.status(200).json(callByClient.length > 0 ? callByClient : "No calls found for this client")
    }
}