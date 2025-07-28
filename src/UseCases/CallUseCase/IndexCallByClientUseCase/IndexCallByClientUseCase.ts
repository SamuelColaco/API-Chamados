import { ICallQueryRepository } from "../../../Domain/Repositories/CallRepository";
import { IUserRepository } from "../../../Domain/Repositories/UserRepository";
import { AppError } from "../../../Utils/AppError";
import { IndexCallByClientDTO } from "./IndexCallByClientDTO";

export class IndexCallByClientUseCase {
    constructor(
        private callRepository: ICallQueryRepository,
        private userRepository: IUserRepository
    ){}

    async execute({ clientId }: IndexCallByClientDTO){

        const userExist = await this.userRepository.findById(clientId)

        if(!userExist){
            throw new AppError("User not found", 404)
        }

        if(userExist.role !== 'client') {
            throw new AppError("User is not a client", 403)
        }

        return await this.callRepository.findByClient(clientId)
    }
}