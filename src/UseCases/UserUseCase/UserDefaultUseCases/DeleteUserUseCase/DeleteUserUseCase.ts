import { IUserRepository } from "../../../../Domain/Repositories/UserRepository";
import { AppError } from "../../../../Utils/AppError";
import { DeleteUserDTO } from "./DeleteUserDTO";


export class DeleteUserUseCase{
    constructor(
        private userRepository: IUserRepository
    ){}

    async execute({ id }: DeleteUserDTO){

        const userExist = await this.userRepository.findById(id)

        if(!userExist){
            throw new AppError("User don't exist", 404)
        }

        await this.userRepository.delete(userExist)
    }
}
