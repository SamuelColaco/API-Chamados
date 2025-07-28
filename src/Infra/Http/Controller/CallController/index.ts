import { CreateCallUseCase } from "../../../../UseCases/CallUseCase/CreateCallUseCase/CreateCallUseCase";
import { DeleteCallUseCase } from "../../../../UseCases/CallUseCase/DeleteCallUseCase/DeleteCallUseCase";
import { IndexCallByClientUseCase } from "../../../../UseCases/CallUseCase/IndexCallByClientUseCase/IndexCallByClientUseCase";
import { IndexCallByEmployeeUseCase } from "../../../../UseCases/CallUseCase/IndexCallByEmployeeUseCase/IndexCallByEmployeeUseCase";
import { IndexCallByIdUseCase } from "../../../../UseCases/CallUseCase/IndexCallByIdUseCase/IndexCallByIdUseCase";
import { IndexCallByServiceUseCase } from "../../../../UseCases/CallUseCase/IndexCallByServiceUseCase/IndexCallByServiceUseCase";
import { IndexCallUseCase } from "../../../../UseCases/CallUseCase/IndexCallUseCase/IndexCallUseCase";
import { UpdateCallUseCase } from "../../../../UseCases/CallUseCase/UpdateCallUseCase/UpdateCallUseCase";
import { PrismaCallRepository } from "../../../Repositories/PrismaCallRepository/PrismaCallRepository";
import { PrismaServiceRepository } from "../../../Repositories/PrismaServiceRepository/PrismaServiceRepository";
import { PrismaUserRepository } from "../../../Repositories/PrismaUserRepository/PrismaUserRepository";
import { CreateCallController } from "./CreateCallController/CreateCallController";
import { DeleteCallController } from "./DeleteCallController/DeleteCallController";
import { IndexCallByClientController } from "./IndexCallByClientController/IndexCallByClientController";
import { IndexCallByEmployeeController } from "./IndexCallByEmployeeController/IndexCallByEmployeeController";
import { IndexCallByIdController } from "./IndexCallByIdController/IndexCallByIndController";
import { IndexCallByServiceController } from "./IndexCallByServiceController/IndexCallByServiceController";
import { IndexCallController } from "./IndexCallController/IndexCallController";
import { UpdateCallController } from "./UpdateCallController/UpdateCallController";

const callRepository = new PrismaCallRepository()
const userRepository = new PrismaUserRepository()
const serviceRepository = new PrismaServiceRepository()


const createCallUseCase = new CreateCallUseCase(callRepository, userRepository, serviceRepository)
const indexCallUseCase = new IndexCallUseCase(callRepository)
const indexCallByEmployeeUseCase = new IndexCallByEmployeeUseCase(callRepository, userRepository)
const indexCallByServiceUseCase = new IndexCallByServiceUseCase(callRepository, serviceRepository)
const indexCallByClientUseCase = new IndexCallByClientUseCase(callRepository, userRepository)
const indexCallByIdUseCase = new IndexCallByIdUseCase(callRepository)
const updateCallUseCase = new UpdateCallUseCase(callRepository)
const deleteCallUseCase = new DeleteCallUseCase(callRepository)

export const createCallController = new CreateCallController(createCallUseCase)
export const indexCallController = new IndexCallController(indexCallUseCase)
export const indexCallByEmployeeController = new IndexCallByEmployeeController(indexCallByEmployeeUseCase)
export const indexCallByServiceController = new IndexCallByServiceController(indexCallByServiceUseCase)
export const indexCallByClientController = new IndexCallByClientController(indexCallByClientUseCase)
export const indexCallByIdController = new IndexCallByIdController(indexCallByIdUseCase)
export const updateCallController = new UpdateCallController(updateCallUseCase)
export const deleteCallController = new DeleteCallController(deleteCallUseCase)