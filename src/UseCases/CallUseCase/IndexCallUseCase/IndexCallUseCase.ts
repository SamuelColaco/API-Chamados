import { ICallQueryRepository } from "../../../Domain/Repositories/CallRepository";

export class IndexCallUseCase{
    constructor(
        private callRepository: ICallQueryRepository
    ){}

    async execute(){
        return await this.callRepository.findAll()
    }
}