import { IUserRepository } from "../../../../Domain/Repositories/UserRepository"
import { AppError } from "../../../../Utils/AppError"
import { DeleteSpecificDTO } from "./DeleteSpecificDTO"

export class DeleteSpecificUseCase {
    constructor(
        private userRepository: IUserRepository
    ){}

    async execute({ id, email }: DeleteSpecificDTO) {
        const userExists = await this.userRepository.findById(id)

        if(!userExists){
            throw new AppError("User not found", 404)
        }

        if(userExists.email !== email){
            throw new AppError("Email does not match the user", 400)
        }

        await this.userRepository.delete(userExists)
    }
}