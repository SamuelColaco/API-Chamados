
import { ICallRepository } from "../../../Domain/Repositories/CallRepository";
import { AppError } from "../../../Utils/AppError";
import { UpdateCallDTO } from "./UpdateCallDTO";

export class UpdateCallUseCase{
    constructor(
        private callRepository: ICallRepository
    ){}

    async execute({ id , name, description, status }: UpdateCallDTO){

        const callExist = await this.callRepository.findById(id)

        if(!callExist){
            throw new AppError("Call don't exist", 404)
        }

        if(name){
            callExist.name = name
        }

        if(description){
            callExist.description = description
        }

        if(status){
            callExist.status = status
        }

        await this.callRepository.update(callExist)
    }
}