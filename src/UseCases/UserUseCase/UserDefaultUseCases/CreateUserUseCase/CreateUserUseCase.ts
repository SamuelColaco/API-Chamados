import { User } from "../../../../Domain/Entities/User";
import { IHashGenerator } from "../../../../Domain/Interfaces/IHashGenerator";
import { IUserRepository } from "../../../../Domain/Repositories/UserRepository";
import { AppError } from "../../../../Utils/AppError";
import { CreateUserDTO } from "./CreateUserDTO";

export class CreateUserUseCase{
    constructor(
        private userRepository: IUserRepository,
        private createBcryptHash: IHashGenerator
    ){}

    async execute({ name,email, password,role }: CreateUserDTO){

        const userExist = await this.userRepository.findByEmail(email)

        if(userExist){
            throw new AppError("User already exist", 401)
        }

        const passwordHash = await this.createBcryptHash.hash(password)

        const user = new User({ name, email, passwordHash, role})

        await this.userRepository.save(user)

    }
}