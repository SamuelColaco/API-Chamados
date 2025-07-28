import { Calls } from "../../../Domain/Entities/Calls";
import { ICallRepository } from "../../../Domain/Repositories/CallRepository";
import { IServiceRepository } from "../../../Domain/Repositories/ServiceRepository";
import { IUserRepository } from "../../../Domain/Repositories/UserRepository";
import { AppError } from "../../../Utils/AppError";
import { CreateCallDTO } from "./CreateCallDTO";

export class CreateCallUseCase{
    constructor(
        private callRepository: ICallRepository,
        private userRepository: IUserRepository,
        private serviceRepository: IServiceRepository
    ){}

    async execute({ employeeId, clientId, serviceId, name, description, status }: CreateCallDTO){

        const userExist = await this.userRepository.findById(clientId)

        if(!userExist){
            throw new AppError("User don't exist", 404)
        }

        const employeeExist = await this.userRepository.findById(employeeId)

        if(!employeeExist){
            throw new AppError("Employee don't exist", 404)
        }

        const serviceExist = await this.serviceRepository.findById(serviceId)

        if(!serviceExist){
            throw new AppError("Service don't exist", 404)
        }


        const call = new Calls({ employeeId, clientId, serviceId, name, description, status })

        await this.callRepository.save(call)
    }
}