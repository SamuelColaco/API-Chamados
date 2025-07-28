
import { IUserRepository } from "../../../../Domain/Repositories/UserRepository";
import { UpdateUserDTO } from "./UpdateUserDTO";
import { AppError } from "../../../../Utils/AppError";
import { IHashGenerator } from "../../../../Domain/Interfaces/IHashGenerator";

export class UpdateUserUseCase{
    constructor(
        private userRepository: IUserRepository,
        private createBcryptHash: IHashGenerator
    ){}

    async execute({ id, name,email,password }: UpdateUserDTO){

        const userExist = await this.userRepository.findById(id)

        if(!userExist){
            throw new AppError("User don't exist", 404)
        }

        if(name){
            userExist.name = name
        }

        if(email){
            userExist.email = email
        }

        if(password){
            userExist.passwordHash = await this.createBcryptHash.hash(password)
        }

        await this.userRepository.update(userExist)
    }
}