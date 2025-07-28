import { ICallRepository } from "../../../Domain/Repositories/CallRepository";
import { AppError } from "../../../Utils/AppError";
import { IndexCallByIdDTO } from "./IndexCallByIdDTO";

export class IndexCallByIdUseCase{
    
    constructor(
        private callRepository: ICallRepository
    ){}

    async execute({ id }: IndexCallByIdDTO){
        
        const callExist = await this.callRepository.findById(id)

        if(!callExist){
            throw new AppError("Call don't exist", 404)
        }


        return await this.callRepository.findByCallId(id)
    }
}