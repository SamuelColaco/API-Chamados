import { IHashGenerator } from "../../../../Domain/Interfaces/IHashGenerator";
import { IUserRepository } from "../../../../Domain/Repositories/UserRepository";
import { AppError } from "../../../../Utils/AppError";
import { UpdateSpecificDTO } from "./UpdateSpecificDTO";

export class UpdateSpecificUseCase {
    constructor(
        private userRepository: IUserRepository,
        private createBcryptHash: IHashGenerator
    ){}

    async execute({ id, email, name, password }: UpdateSpecificDTO){

        const userExists = await this.userRepository.findById(id)

        if(!userExists){
            throw new AppError("User not found", 404)
        }


        if(userExists.email !== email){
            throw new AppError("Email does not match the user", 400)
        }

        if(password){
            userExists.passwordHash = await this.createBcryptHash.hash(password)
        }

        if(name){
            userExists.name = name
        }

        await this.userRepository.update(userExists)

    }
}