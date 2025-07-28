import { IServiceRepository } from "../../../Domain/Repositories/ServiceRepository";
import { AppError } from "../../../Utils/AppError";
import { UpdateServiceDTO } from "./UpdateServiceDTO";

export class UpdateServiceUseCase{
    constructor(
        private serviceRepository: IServiceRepository
    ){}

    async execute({ id , employeeId, name, price }: UpdateServiceDTO){

        const serviceExist = await this.serviceRepository.findById(id)

        if(!serviceExist){
            throw new AppError("Service don't exist", 404)
        }

        if(employeeId){
            serviceExist.employeeId = employeeId
        }

        if(name){
            serviceExist.name = name
        }

        if(price){
            serviceExist.price = price
        }

        await this.serviceRepository.update(serviceExist)
    }
}