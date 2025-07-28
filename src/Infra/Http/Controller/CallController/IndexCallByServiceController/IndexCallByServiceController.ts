import { IndexCallByServiceUseCase } from "../../../../../UseCases/CallUseCase/IndexCallByServiceUseCase/IndexCallByServiceUseCase";

import { Request, Response } from "express"
import z from "zod";

export class IndexCallByServiceController{
    constructor(
        private indexCallByServiceUseCase: IndexCallByServiceUseCase
    ){}

    async indexByService(req: Request, res: Response){
        const paramSchema = z.object({
            serviceId: z.string().uuid()
        })

        const { serviceId } = paramSchema.parse(req.params)

        const callByService = await this.indexCallByServiceUseCase.execute({ serviceId })

        res.status(200).json(callByService.length > 0 ? callByService : "No calls found for this service")
    }
}