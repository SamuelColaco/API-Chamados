
import { Request, Response } from "express"
import { IndexUserUseCase } from "../../../../../UseCases/UserUseCase/UserDefaultUseCases/IndexUserUseCase/IndexUserUseCase"


export class IndexUserController{
    constructor(
        private indexUserUseCase: IndexUserUseCase
    ){}

    async index(req: Request, res: Response){

        const user = await this.indexUserUseCase.execute()

        res.status(200).json(user.length > 0 ? user : "No have users")
    }
}