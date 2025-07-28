

import { ICallRepository } from "../../../Domain/Repositories/CallRepository";
import { AppError } from "../../../Utils/AppError";
import { DeleteCallDTO } from "./DeleteCallDTO";

export class DeleteCallUseCase{
    constructor(
        private callRepository: ICallRepository
    ){}

    async execute({ id }: DeleteCallDTO){

        const callExist = await this.callRepository.findById(id)

        if(!callExist){
            throw new AppError("Call don't exist", 404)
        }

        await this.callRepository.delete(callExist)
    }
}