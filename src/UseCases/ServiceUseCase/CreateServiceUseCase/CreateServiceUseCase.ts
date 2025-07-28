import { Services } from "../../../Domain/Entities/Services";
import { IServiceRepository } from "../../../Domain/Repositories/ServiceRepository";
import { IUserRepository } from "../../../Domain/Repositories/UserRepository";
import { AppError } from "../../../Utils/AppError";
import { CreateServiceDTO } from "./CreateServiceDTO";

export class CreateServiceUseCase{
    constructor(
        private serviceRepository: IServiceRepository,
        private userRepository: IUserRepository
    ){}

    async execute({ employeeId, name, price }: CreateServiceDTO){

        const serviceExist = await this.serviceRepository.findByName(name)

        if(serviceExist){
            throw new AppError("Service already exist", 401)
        }

        const userExist = await this.userRepository.findById(employeeId)

        if(!userExist){
            throw new AppError("User don't exist", 404)
        }

        if(userExist.role !== "employee"){
            throw new AppError("User is not an employee", 403)
        }
        
        const service = new Services({ employeeId, name, price })

        await this.serviceRepository.save(service)
    }
}