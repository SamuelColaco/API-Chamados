import { IUserRepository } from "../../../../Domain/Repositories/UserRepository";

export class IndexUserUseCase{
    constructor(
        private userRepository: IUserRepository
    ){}

    async execute(){
        return await this.userRepository.findAll()
    }
}