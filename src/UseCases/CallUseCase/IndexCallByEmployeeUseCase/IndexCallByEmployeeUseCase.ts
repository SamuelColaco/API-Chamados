import { ICallQueryRepository } from "../../../Domain/Repositories/CallRepository";
import { IUserRepository } from "../../../Domain/Repositories/UserRepository";
import { AppError } from "../../../Utils/AppError";
import { IndexCallByEmployeeDTO } from "./IndexCallByEmployeeDTO";

export class IndexCallByEmployeeUseCase{
    constructor(
        private callRepository: ICallQueryRepository,
        private userRepository: IUserRepository
    ){}

    async execute({ employeeId }: IndexCallByEmployeeDTO) {

        const userExist = await this.userRepository.findById(employeeId)

        if(!userExist){
            throw new AppError("User not found", 404)
        }

        if(userExist.role !== 'employee') {
            throw new AppError("User is not an employee", 403)
        }

       return await this.callRepository.findByEmployee(employeeId)

    }
}
        