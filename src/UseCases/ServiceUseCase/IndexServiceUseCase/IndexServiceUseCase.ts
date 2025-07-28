import { IServiceQueryRepository } from "../../../Domain/Repositories/ServiceRepository";

export class IndexServiceUseCase{
    constructor(
        private serviceRepository: IServiceQueryRepository
    ){}

    async execute(){
        return  await this.serviceRepository.findAll()
    }
}