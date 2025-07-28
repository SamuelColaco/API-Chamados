import { IndexCallUseCase } from "../../../../../UseCases/CallUseCase/IndexCallUseCase/IndexCallUseCase";

import { Request, Response } from "express"

export class IndexCallController{
    constructor(
        private indexCallUseCase: IndexCallUseCase
    ){}

    async index(req: Request, res: Response){

        const call = await this.indexCallUseCase.execute()

        res.status(200).json(call.length > 0 ?  call : "No have calls")
    }
}