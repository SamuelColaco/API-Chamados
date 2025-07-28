import { ICallRepository } from "../../../Domain/Repositories/CallRepository";
import { IServiceRepository } from "../../../Domain/Repositories/ServiceRepository";
import { AppError } from "../../../Utils/AppError";
import { IndexCallByServiceDTO } from "./IndexCallByServiceDTO";

export class IndexCallByServiceUseCase{
    constructor(
        private callRepository: ICallRepository,
        private serviceRepository: IServiceRepository
    ){}

    async execute({ serviceId }: IndexCallByServiceDTO){

        const serviceExist = await this.serviceRepository.findById(serviceId)

        if(!serviceExist){
            throw new AppError("Service not found", 404)
        }

        return await this.callRepository.findByService(serviceId)
    }
}